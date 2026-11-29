
import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

import { createClient } from "@/app/lib/supabase/server";

const MAX_QUERY_LENGTH = 2000;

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

    // 2. Parse and validate the search query.
    const body = await request.json();
    const query = body?.query;

    if (typeof query !== "string" || !query.trim()) {
      return NextResponse.json(
        { success: false, error: "Please enter a search query." },
        { status: 400 }
      );
    }

    if (query.trim().length > MAX_QUERY_LENGTH) {
      return NextResponse.json(
        { success: false, error: "Search query is too long." },
        { status: 400 }
      );
    }

    // 3. Initialize OpenAI.
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error("OpenAI API key is missing.");
    }

    const openai = new OpenAI({ apiKey });

    // 4. Convert the query into an embedding.
    const embeddingResponse = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: query.trim(),
      dimensions: 1536,
      encoding_format: "float",
    });

    const queryEmbedding = embeddingResponse.data[0]?.embedding;

    if (!queryEmbedding || queryEmbedding.length !== 1536) {
      throw new Error("Could not generate a valid search embedding.");
    }

    // 5. Search the Supabase vector database.
    const { data: results, error: searchError } = await supabase.rpc(
      "match_knowledge_chunks",
      {
        query_embedding: JSON.stringify(queryEmbedding),
        match_threshold: 0.7,
        match_count: 10,
      }
    );

    if (searchError) {
      console.error("Semantic search error:", searchError);

      throw new Error("Knowledge search failed.");
    }

    // 6. Return the matching knowledge.
    return NextResponse.json({
      success: true,
      query: query.trim(),
      resultCount: results?.length ?? 0,
     results: (results ?? []).map(
  (item: {
    id: string;
    contribution_id: string;
    content: string;
    similarity: number;
  }) => ({
    id: item.id,
    contributionId: item.contribution_id,
    content: item.content,
    similarity: Number(item.similarity),
  })
),
    });
  } catch (error) {
    console.error("Knowledge search API error:", error);

    return NextResponse.json(
      {
        success: false,
        error:
          error instanceof Error
            ? error.message
            : "An unexpected search error occurred.",
      },
      { status: 500 }
    );
  }
}
