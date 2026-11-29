import { NextRequest, NextResponse } from "next/server";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";
import { createClient } from "@/app/lib/supabase/server";



const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_RESPONSE_LENGTH = 200_000;

type DocumentExtension = "pdf" | "docx" | "txt";

function getExtension(path: string): DocumentExtension | null {
  const extension = path.split(".").pop()?.toLowerCase();

  if (
    extension === "pdf" ||
    extension === "docx" ||
    extension === "txt"
  ) {
    return extension;
  }

  return null;
}

function getMimeType(extension: DocumentExtension): string {
  const mimeTypes: Record<DocumentExtension, string> = {
    pdf: "application/pdf",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    txt: "text/plain",
  };

  return mimeTypes[extension];
}

function getFilename(path: string): string {
  return path.split("/").pop() || "document";
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();

  let documentId: string | null = null;
  let userId: string | null = null;

  try {
    // 1. Authenticate contributor
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "You must be logged in to process documents." },
        { status: 401 }
      );
    }

    userId = user.id;

    // 2. Validate request
    let body: { contributionId?: string };

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON request." },
        { status: 400 }
      );
    }

    const contributionId = body.contributionId;

    if (
      typeof contributionId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        contributionId
      )
    ) {
      return NextResponse.json(
        { error: "A valid contribution ID is required." },
        { status: 400 }
      );
    }

    // 3. Find the contributor's document contribution
    const { data: contribution, error: contributionError } =
      await supabase
        .from("contributions")
        .select("id, user_id, contribution_type, document_path")
        .eq("id", contributionId)
        .eq("user_id", user.id)
        .maybeSingle();

    if (contributionError) {
      throw contributionError;
    }

    if (!contribution) {
      return NextResponse.json(
        { error: "Contribution not found." },
        { status: 404 }
      );
    }

    if (contribution.contribution_type !== "document") {
      return NextResponse.json(
        { error: "This contribution is not a document." },
        { status: 400 }
      );
    }

    const storagePath = contribution.document_path;

    if (
      !storagePath ||
      !storagePath.startsWith(`${user.id}/`) ||
      storagePath.includes("..") ||
      storagePath.includes("\\")
    ) {
      return NextResponse.json(
        { error: "Invalid document storage path." },
        { status: 400 }
      );
    }

    // 4. Validate file extension
    const extension = getExtension(storagePath);

    if (!extension) {
      return NextResponse.json(
        { error: "Only PDF, DOCX and TXT files are supported." },
        { status: 400 }
      );
    }

    const originalFilename = getFilename(storagePath);
    const mimeType = getMimeType(extension);

    // 5. Find or create the knowledge document record
    const { data: existingDocument, error: existingError } =
      await supabase
        .from("knowledge_documents")
        .select("id")
        .eq("contribution_id", contributionId)
        .eq("user_id", user.id)
        .maybeSingle();

    if (existingError) {
      throw existingError;
    }

    if (existingDocument) {
      documentId = existingDocument.id;

      const { error: updateError } = await supabase
        .from("knowledge_documents")
        .update({
          original_filename: originalFilename,
          storage_path: storagePath,
          mime_type: mimeType,
          processing_status: "processing",
          processing_error: null,
          processed_at: null,
        })
        .eq("id", documentId)
        .eq("user_id", user.id);

      if (updateError) {
        throw updateError;
      }
    } else {
      const { data: newDocument, error: insertError } =
        await supabase
          .from("knowledge_documents")
          .insert({
            contribution_id: contributionId,
            user_id: user.id,
            original_filename: originalFilename,
            storage_path: storagePath,
            mime_type: mimeType,
            processing_status: "processing",
          })
          .select("id")
          .single();

      if (insertError) {
        throw insertError;
      }

      documentId = newDocument.id;
    }

    // 6. Download the private file
    const { data: file, error: downloadError } =
      await supabase.storage
        .from("knowledge-documents")
        .download(storagePath);

    if (downloadError || !file) {
      throw new Error("Unable to download the document from storage.");
    }

    if (file.size === 0) {
      throw new Error("The uploaded document is empty.");
    }

    if (file.size > MAX_FILE_SIZE) {
      throw new Error("Document exceeds the 20 MB size limit.");
    }

    const buffer = Buffer.from(await file.arrayBuffer());

    // 7. Check basic file signatures
    if (
      extension === "pdf" &&
      buffer.subarray(0, 5).toString("ascii") !== "%PDF-"
    ) {
      throw new Error("The uploaded file is not a valid PDF.");
    }

    if (
      extension === "docx" &&
      buffer.subarray(0, 2).toString("ascii") !== "PK"
    ) {
      throw new Error("The uploaded file is not a valid DOCX archive.");
    }

    // 8. Extract document text
    let extractedText = "";

    if (extension === "pdf") {
      const parser = new PDFParse({ data: buffer });

      try {
        const result = await parser.getText();
        extractedText = result.text;
      } finally {
        await parser.destroy();
      }
    } else if (extension === "docx") {
      const result = await mammoth.extractRawText({ buffer });
      extractedText = result.value;
    } else {
      extractedText = new TextDecoder("utf-8", {
        fatal: true,
      }).decode(buffer);
    }

    extractedText = extractedText.trim();

    if (!extractedText) {
      throw new Error(
        "No readable text was found in this document. Scanned PDFs may require OCR."
      );
    }

    // 9. Save extracted text permanently
    const { error: saveError } = await supabase
      .from("knowledge_documents")
      .update({
        extracted_text: extractedText,
        file_size_bytes: file.size,
        processing_status: "completed",
        processing_error: null,
        processed_at: new Date().toISOString(),
      })
      .eq("id", documentId)
      .eq("user_id", user.id);

    if (saveError) {
      throw saveError;
    }

    // 10. Return extraction result
    return NextResponse.json({
      success: true,
      message: "Document extracted and saved successfully.",
      contributionId,
      documentId,
      fileType: extension,
      originalFilename,
      fileSizeBytes: file.size,
      characterCount: extractedText.length,
      truncated: extractedText.length > MAX_RESPONSE_LENGTH,
      text: extractedText.slice(0, MAX_RESPONSE_LENGTH),
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "An unexpected document processing error occurred.";

    // Mark the document as failed if its record was created
    if (documentId && userId) {
      await supabase
        .from("knowledge_documents")
        .update({
          processing_status: "failed",
          processing_error: message.slice(0, 1000),
          processed_at: null,
        })
        .eq("id", documentId)
        .eq("user_id", userId);
    }

    console.error("Document extraction error:", error);

    return NextResponse.json(
      {
        success: false,
        error: message,
      },
      { status: 500 }
    );
  }
}