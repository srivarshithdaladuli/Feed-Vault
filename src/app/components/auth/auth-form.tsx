"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/app/lib/supabase/client";
import { ArrowRight, BrainCircuit, Loader2 } from "lucide-react";

type AuthFormProps = {
  mode: "signin" | "signup";
};

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const supabase = createClient();

  const isSignup = mode === "signup";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (isSignup && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      if (isSignup) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim().toLowerCase(),
          password,
          options: {
            data: {
              full_name: name.trim(),
            },
            emailRedirectTo: `${window.location.origin}/auth/callback?next=/dashboard`,
          },
        });

        if (error) throw error;

        if (data.session) {
          router.replace("/dashboard");
          router.refresh();
        } else {
          setMessage(
            "Account created! Please check your email to confirm your address before signing in."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim().toLowerCase(),
          password,
        });

        if (error) throw error;

        router.replace("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080A0F] px-5 py-12 text-white">

      <div className="w-full max-w-md">

        <Link href="/" className="mb-10 flex items-center justify-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
            <BrainCircuit className="text-blue-300" size={24} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            Feed<span className="text-blue-400">Vault</span>
          </span>
        </Link>

        <div className="rounded-2xl border border-white/[0.08] bg-[#10141D] p-7 sm:p-9">

          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold tracking-tight">
              {isSignup ? "Create your account" : "Welcome back"}
            </h1>

            <p className="mt-3 text-sm leading-6 text-gray-400">
              {isSignup
                ? "Join the FeedVault knowledge network."
                : "Sign in to continue your FeedVault journey."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {isSignup && (
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Full name
                </label>

                <input
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-white/10 bg-[#080A0F] px-4 py-3.5 text-sm outline-none transition focus:border-blue-400"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Email address
              </label>

              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg border border-white/10 bg-[#080A0F] px-4 py-3.5 text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                Password
              </label>

              <input
                required
                type="password"
                minLength={8}
                maxLength={72}
                autoComplete={isSignup ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                className="w-full rounded-lg border border-white/10 bg-[#080A0F] px-4 py-3.5 text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            {isSignup && (
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Confirm password
                </label>

                <input
                  required
                  type="password"
                  minLength={8}
                  maxLength={72}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Enter password again"
                  className="w-full rounded-lg border border-white/10 bg-[#080A0F] px-4 py-3.5 text-sm outline-none transition focus:border-blue-400"
                />
              </div>
            )}

            {!isSignup && (
              <div className="flex justify-end">
                <Link
                  href="/forgot-password"
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Forgot password?
                </Link>
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300">
                {error}
              </div>
            )}

            {message && (
              <div role="status" className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-3 text-sm leading-6 text-emerald-300">
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-500 py-4 text-sm font-semibold text-white transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Please wait...
                </>
              ) : (
                <>
                  {isSignup ? "Create account" : "Sign in"}
                  <ArrowRight size={16} />
                </>
              )}
            </button>

          </form>

          <div className="mt-7 border-t border-white/[0.08] pt-6 text-center text-sm text-gray-400">
            {isSignup ? "Already have an account?" : "New to FeedVault?"}

            {" "}

            <Link
              href={isSignup ? "/signin" : "/signup"}
              className="font-semibold text-blue-400 hover:text-blue-300"
            >
              {isSignup ? "Sign in" : "Create account"}
            </Link>
          </div>
        </div>

        <p className="mt-7 text-center text-xs text-gray-600">
          Feed intelligence. Fuel survival.
        </p>

      </div>
    </main>
  );
}
