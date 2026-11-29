
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

import { createClient } from "@/app/lib/supabase/server";
import { createAdminClient } from "@/app/lib/supabase/admin";
import { chunkText } from "@/app/lib/ai/chunk-text";

export async function POST(request: NextRequest) {
  try {
    // 1. Authenticate the user.
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Authentication required." },
        { status: 401 }
      );
    }

    // 2. Create the server-side admin client.
    const admin = createAdminClient();

    // 3. Verify administrator permissions.
    const { data: profile, error: profileError } = await admin
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .maybeSingle();

    if (profileError) {
      throw new Error("Could not verify administrator permissions.");
    }

    if (profile?.role !== "admin") {
      return NextResponse.json(
        { success: false, error: "Administrator access required." },
        { status: 403 }
      );
    }

    // 4. Validate the request.
    const body = await request.json();
    const contributionId = body?.contributionId;

    if (
      typeof contributionId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        contributionId
      )
    ) {
      return NextResponse.json(
        { success: false, error: "A valid contribution ID is required." },
        { status: 400 }
      );
    }

    // 5. Retrieve the contribution.
    const { data: contribution, error: contributionError } = await admin
      .from("contributions")
      .select("id, user_id, contribution_type, status, payment_status")
      .eq("id", contributionId)
      .maybeSingle();

    if (contributionError) {
      throw new Error("Could not retrieve the contribution.");
    }

    if (!contribution) {
      return NextResponse.json(
        { success: false, error: "Contribution not found." },
        { status: 404 }
      );
    }

    // 6. Verify approval and payment status.
    if (contribution.status !== "approved") {
      return NextResponse.json(
        { success: false, error: "Contribution must be approved first." },
        { status: 409 }
      );
    }

    if (contribution.payment_status !== "confirmed") {
      return NextResponse.json(
        { success: false, error: "Bitcoin payment is not confirmed." },
        { status: 409 }
      );
    }

    // 7. Verify the matching Bitcoin payment record.
    const { data: payment, error: paymentError } = await admin
      .from("bitcoin_payments")
      .select("id, transaction_id, confirmed_at, network, amount_sats")
      .eq("contribution_id", contributionId)
      .eq("user_id", contribution.user_id)
      .eq("status", "confirmed")
      .eq("network", "testnet")
      .not("transaction_id", "is", null)
      .not("confirmed_at", "is", null)
      .order("confirmed_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (paymentError) {
      throw new Error("Could not verify the Bitcoin payment record.");
    }

    if (
      !payment ||
      !payment.transaction_id?.trim() ||
      !payment.confirmed_at ||
      Number(payment.amount_sats) <= 0
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "A confirmed Bitcoin testnet payment record is required.",
        },
        { status: 409 }
      );
    }

    // 8. This version supports document contributions only.
    if (contribution.contribution_type !== "document") {
      return NextResponse.json(
        {
          success: false,
          error: "Currently, only document contributions can be indexed.",
        },
        { status: 400 }
      );
    }

    // 9. Retrieve extracted document text.
    const { data: document, error: documentError } = await admin
      .from("knowledge_documents")
      .select("id, extracted_text, processing_status")
      .eq("contribution_id", contributionId)
      .eq("user_id", contribution.user_id)
      .maybeSingle();

    if (documentError) {
      throw new Error("Could not retrieve the extracted document.");
    }

    if (
      !document ||
      document.processing_status !== "completed" ||
      !document.extracted_text?.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          error: "The document must be extracted successfully first.",
        },
        { status: 409 }
      );
    }

    // 10. Split the extracted text into chunks.
    const chunks = chunkText(document.extracted_text);

    if (chunks.length === 0) {
      return NextResponse.json(
        { success: false, error: "No usable text was found." },
        { status: 400 }
      );
    }

    // 11. Initialize OpenAI.
    const openaiKey = process.env.OPENAI_API_KEY;

    if (!openaiKey) {
      throw new Error("OpenAI API key is missing.");
    }

    const openai = new OpenAI({
      apiKey: openaiKey,
    });

    // 12. Generate embeddings in batches.
    const embeddings: number[][] = [];
    const embeddingBatchSize = 50;

    for (
      let i = 0;
      i < chunks.length;
      i += embeddingBatchSize
    ) {
      const batch = chunks.slice(i, i + embeddingBatchSize);

      const response = await openai.embeddings.create({
        model: "text-embedding-3-small",
        input: batch.map((chunk) => chunk.content),
        dimensions: 1536,
        encoding_format: "float",
      });

      const orderedEmbeddings = [...response.data].sort(
        (a, b) => a.index - b.index
      );

      if (orderedEmbeddings.length !== batch.length) {
        throw new Error("OpenAI returned an incomplete embedding batch.");
      }

      for (const item of orderedEmbeddings) {
        embeddings.push(item.embedding);
      }
    }

    if (embeddings.length !== chunks.length) {
      throw new Error("Embedding generation was incomplete.");
    }

    // 13. Prepare database records.
    const records = chunks.map((chunk, index) => ({
      contribution_id: contributionId,
      knowledge_document_id: document.id,
      user_id: contribution.user_id,
      chunk_index: chunk.chunk_index,
      content: chunk.content,
      embedding: embeddings[index],
      token_count: chunk.token_count,
      embedding_model: "text-embedding-3-small",
    }));

    // 14. Save chunks in batches.
    const databaseBatchSize = 100;

    for (
      let i = 0;
      i < records.length;
      i += databaseBatchSize
    ) {
      const batch = records.slice(i, i + databaseBatchSize);

      const { error: upsertError } = await admin
        .from("knowledge_chunks")
        .upsert(batch, {
          onConflict: "knowledge_document_id,chunk_index",
        });

      if (upsertError) {
        console.error("Chunk database error:", upsertError);
        throw new Error("Could not save knowledge chunks.");
      }
    }

    // 15. Remove obsolete chunks.
    const { error: cleanupError } = await admin
      .from("knowledge_chunks")
      .delete()
      .eq("knowledge_document_id", document.id)
      .gte("chunk_index", chunks.length);

    if (cleanupError) {
      throw new Error(
        "Chunks were saved, but obsolete chunks could not be removed."
      );
    }

    // 16. Return the indexing result.
    return NextResponse.json({
      success: true,
      message: "Document indexed successfully.",
      contributionId,
      documentId: document.id,
      paymentId: payment.id,
      transactionId: payment.transaction_id,
      chunkCount: chunks.length,
      totalCharacters: document.extracted_text.length,
      embeddingStatus: "completed",
      embeddingModel: "text-embedding-3-small",
    });
  } catch (error) {
    console.error("Knowledge indexing error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected indexing error occurred.",
      },
      { status: 500 }
    );
  }
}
