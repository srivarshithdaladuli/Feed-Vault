
"use client";

import { useState } from "react";
import { createClient } from "@/app/lib/supabase/client";

type DocumentUploadProps = {
  onUploaded: (path: string | null) => void;
};

const MAX_FILE_SIZE = 20 * 1024 * 1024;

const ALLOWED_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  txt: "text/plain",
};

export default function DocumentUpload({
  onUploaded,
}: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleUpload(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");
    setFileName("");
    onUploaded(null);

    const extension = file.name.split(".").pop()?.toLowerCase();

    if (!extension || !(extension in ALLOWED_TYPES)) {
      setError("Only PDF, DOC, DOCX and TXT files are allowed.");
      event.target.value = "";
      return;
    }

    if (file.type !== ALLOWED_TYPES[extension]) {
      setError("The file type does not match its extension.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("File size cannot exceed 20 MB.");
      event.target.value = "";
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        throw new Error("Please sign in before uploading a document.");
      }

      const filePath = `${user.id}/${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("knowledge-documents")
        .upload(filePath, file, {
          cacheControl: "3600",
          contentType: ALLOWED_TYPES[extension],
          upsert: false,
        });

      if (uploadError) {
        throw uploadError;
      }

      setFileName(file.name);
      setSuccess("Document uploaded successfully.");
      onUploaded(filePath);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Document upload failed.";

      setError(message);
      onUploaded(null);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-200">
        Upload research document
      </label>

      <div className="rounded-xl border border-dashed border-gray-600 bg-gray-900/50 p-6">
        <input
          type="file"
          accept=".pdf,.doc,.docx,.txt"
          disabled={uploading}
          onChange={handleUpload}
          className="block w-full text-sm text-gray-300
          file:mr-4 file:rounded-lg file:border-0
          file:bg-white file:px-4 file:py-2
          file:font-medium file:text-black
          hover:file:bg-gray-200 disabled:opacity-50"
        />

        <p className="mt-3 text-xs text-gray-400">
          PDF, DOC, DOCX or TXT. Maximum file size: 20 MB.
        </p>
      </div>

      {uploading && (
        <p className="text-sm text-blue-400">
          Uploading your document...
        </p>
      )}

      {success && (
        <p className="text-sm text-green-400">
          {success} {fileName}
        </p>
      )}

      {error && (
        <p className="text-sm text-red-400">{error}</p>
      )}
    </div>
  );
}
