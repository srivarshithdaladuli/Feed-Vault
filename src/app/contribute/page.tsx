
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  BrainCircuit,
  FileText,
  Globe,
  Lightbulb,
  Loader2,
  Send,
  ShieldCheck,
  Upload,
} from "lucide-react";

import { createClient } from "@/app/lib/supabase/client";
import DocumentUpload from "@/app/components/document-upload";

type ContributionType = "text" | "research" | "url" | "document";

export default function ContributePage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");
  const [sourceUrl, setSourceUrl] = useState("");
  const [documentPath, setDocumentPath] = useState<string | null>(null);
  const [uploadKey, setUploadKey] = useState(0);

  const [type, setType] = useState<ContributionType>("text");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (title.trim().length < 3) {
      setError("Title must contain at least 3 characters.");
      return;
    }

    if (description.length > 1000 || content.length > 50000) {
      setError("Your submission exceeds the allowed length.");
      return;
    }

    if (type === "url") {
      try {
        const url = new URL(sourceUrl.trim());

        if (!["http:", "https:"].includes(url.protocol)) {
          throw new Error("Invalid protocol");
        }
      } catch {
        setError("Please enter a valid HTTP or HTTPS website URL.");
        return;
      }
    }

    if (type === "document" && !documentPath) {
      setError("Please upload your document before submitting.");
      return;
    }

    if (
      (type === "text" || type === "research") &&
      content.trim().length < 20
    ) {
      setError("Please provide at least 20 characters of knowledge.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        router.replace("/signin");
        return;
      }

      const { data, error: insertError } = await supabase
        .from("contributions")
        .insert({
          user_id: user.id,
          title: title.trim(),
          description: description.trim() || null,
          contribution_type: type,
          content:
            type === "text" || type === "research"
              ? content.trim()
              : null,
          source_url: type === "url" ? sourceUrl.trim() : null,
          document_path: type === "document" ? documentPath : null,
        })
        .select("id")
        .single();

      if (insertError) {
        throw insertError;
      }

      setSuccess(`Your submission was received. Reference: ${data.id}`);

      setTitle("");
      setDescription("");
      setContent("");
      setSourceUrl("");
      setDocumentPath(null);
      setType("text");
      setUploadKey((current) => current + 1);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit your contribution."
      );
    } finally {
      setLoading(false);
    }
  }

  const contributionOptions = [
    {
      value: "text",
      label: "Knowledge",
      detail: "Share your ideas",
      icon: FileText,
    },
    {
      value: "research",
      label: "Research",
      detail: "Submit research",
      icon: Lightbulb,
    },
    {
      value: "url",
      label: "Website URL",
      detail: "Share a resource",
      icon: Globe,
    },
    {
      value: "document",
      label: "Document",
      detail: "Upload a file",
      icon: Upload,
    },
  ] as const;

  return (
    <main className="min-h-screen bg-[#080A0F] text-white">
      <header className="border-b border-white/[0.08]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
              <BrainCircuit size={23} />
            </div>

            <span className="text-xl font-bold">
              Feed<span className="text-blue-400">Vault</span>
            </span>
          </Link>

          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-white"
          >
            <ArrowLeft size={16} />
            Dashboard
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-xs font-bold tracking-[3px] text-blue-400">
            <Lightbulb size={16} />
            KNOWLEDGE CONTRIBUTION
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
            Feed the intelligence.
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400">
            Share valuable knowledge, research and ideas.
            Every submission enters the review process before
            it can become part of the FeedVault knowledge base.
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-[#10141D] p-6 sm:p-9">
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <label className="mb-4 block text-sm font-semibold">
                What would you like to contribute?
              </label>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {contributionOptions.map((item) => {
                  const Icon = item.icon;
                  const selected = type === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => {
                        setType(item.value);
                        setError("");
                      }}
                      className={`rounded-xl border p-5 text-left transition ${
                        selected
                          ? "border-blue-400 bg-blue-500/10"
                          : "border-white/10 bg-[#080A0F] hover:border-white/30"
                      }`}
                    >
                      <Icon
                        size={23}
                        className={
                          selected ? "text-blue-400" : "text-gray-400"
                        }
                      />

                      <p className="mt-4 text-sm font-semibold">
                        {item.label}
                      </p>

                      <p className="mt-1 text-xs text-gray-500">
                        {item.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Contribution title
              </label>

              <input
                required
                minLength={3}
                maxLength={150}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your knowledge a meaningful title"
                className="w-full rounded-lg border border-white/10 bg-[#080A0F] px-4 py-4 text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">
                Short description
              </label>

              <textarea
                maxLength={1000}
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain what this contribution contains..."
                className="w-full resize-y rounded-lg border border-white/10 bg-[#080A0F] px-4 py-4 text-sm outline-none transition focus:border-blue-400"
              />

              <p className="mt-2 text-right text-xs text-gray-600">
                {description.length}/1000
              </p>
            </div>

            {type === "url" ? (
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Website URL
                </label>

                <input
                  required
                  type="url"
                  value={sourceUrl}
                  onChange={(e) => setSourceUrl(e.target.value)}
                  placeholder="https://example.com/article"
                  className="w-full rounded-lg border border-white/10 bg-[#080A0F] px-4 py-4 text-sm outline-none transition focus:border-blue-400"
                />

                <p className="mt-2 text-xs text-gray-500">
                  Website content extraction will be added in a later stage.
                </p>
              </div>
            ) : type === "document" ? (
              <div className="space-y-3">
                <DocumentUpload
                  key={uploadKey}
                  onUploaded={setDocumentPath}
                />

                {documentPath && (
                  <p className="text-xs text-emerald-400">
                    Document is ready to submit.
                  </p>
                )}
              </div>
            ) : (
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Knowledge content
                </label>

                <textarea
                  required
                  minLength={20}
                  maxLength={50000}
                  rows={10}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write or paste your knowledge, research, ideas or explanations here..."
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#080A0F] px-4 py-4 text-sm leading-7 outline-none transition focus:border-blue-400"
                />

                <p className="mt-2 text-right text-xs text-gray-600">
                  {content.length}/50000 characters
                </p>
              </div>
            )}

            <div className="flex gap-3 rounded-xl border border-blue-400/15 bg-blue-400/[0.05] p-4">
              <ShieldCheck
                className="mt-0.5 shrink-0 text-blue-400"
                size={20}
              />

              <div>
                <p className="text-sm font-semibold">
                  Knowledge verification
                </p>

                <p className="mt-1 text-xs leading-6 text-gray-400">
                  Your submission will be stored as pending review.
                  It will not enter the AI knowledge base until it
                  has been reviewed and the required Bitcoin payment
                  has been verified.
                </p>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm leading-6 text-emerald-300"
              >
                {success}

                <p className="mt-2">
                  Your contribution has been saved. Bitcoin checkout
                  will be connected in the next development stage.
                </p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-blue-500 py-4 text-sm font-semibold transition hover:bg-blue-400 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit knowledge
                  <Send size={17} />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-7 text-center text-xs text-gray-600">
          Feed intelligence. Fuel survival.
        </p>
      </div>
    </main>
  );
}
