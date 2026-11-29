
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import {
  BrainCircuit,
  Database,
  Wallet,
  Activity,
  LogOut,
  ArrowUpRight,
  Plus,
} from "lucide-react";

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/signin");
  }

  const claims = data.claims;
  const userId = claims.sub;

  if (typeof userId !== "string") {
    redirect("/signin");
  }

  const email =
    typeof claims.email === "string"
      ? claims.email
      : "FeedVault contributor";

  // Fetch actual contribution statistics.
  const { data: contributions, error: contributionError } =
    await supabase
      .from("contributions")
      .select("id, status, payment_status")
      .eq("user_id", userId);

  const records = contributionError ? [] : contributions ?? [];

  const submitted = records.length;

  const approved = records.filter(
    (item) => item.status === "approved"
  ).length;

  const paid = records.filter(
    (item) => item.payment_status === "confirmed"
  ).length;

  const stats = [
    {
      title: "Knowledge submitted",
      value: submitted,
      icon: Database,
    },
    {
      title: "Approved contributions",
      value: approved,
      icon: Activity,
    },
    {
      title: "Bitcoin contributions",
      value: paid,
      icon: Wallet,
    },
    {
      title: "AI knowledge entries",
      value: 0,
      icon: BrainCircuit,
    },
  ];

  return (
    <main className="min-h-screen bg-[#080A0F] text-white">

      <header className="border-b border-white/[0.08]">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
              <BrainCircuit size={22} />
            </div>

            <span className="text-xl font-bold">
              Feed<span className="text-blue-400">Vault</span>
            </span>
          </Link>

          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5"
            >
              <LogOut size={16} />
              Sign out
            </button>
          </form>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-6 py-12">

        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

          <div>
            <p className="text-sm text-blue-400">
              CONTRIBUTOR WORKSPACE
            </p>

            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
              Welcome to FeedVault.
            </h1>

            <p className="mt-3 text-gray-400">
              Signed in as {email}
            </p>
          </div>

          <Link
            href="/contribute"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 text-sm font-semibold hover:bg-blue-400"
          >
            <Plus size={17} />
            New contribution
          </Link>

        </div>

        {/* Statistics */}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.08] bg-[#10141D] p-6"
              >
                <Icon className="text-blue-400" size={22} />

                <p className="mt-6 text-3xl font-bold">
                  {item.value}
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  {item.title}
                </p>
              </div>
            );
          })}

        </div>

        {/* Knowledge journey */}

        <section className="mt-10 rounded-2xl border border-white/[0.08] bg-[#10141D] p-8">

          <div className="flex items-center gap-3">
            <BrainCircuit className="text-blue-400" size={24} />

            <h2 className="text-xl font-semibold">
              Your knowledge journey
            </h2>
          </div>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-gray-400">
            Every valuable contribution helps expand the
            FeedVault knowledge ecosystem. Submit research,
            ideas and information to get started.
          </p>

          <Link
            href="/contribute"
            className="mt-7 inline-flex items-center gap-2 rounded-lg border border-blue-400/20 bg-blue-400/5 px-5 py-3 text-sm text-blue-300 transition hover:bg-blue-400/10"
          >
            Submit knowledge
            <ArrowUpRight size={16} />
          </Link>

        </section>

        {/* Recent contributions */}

        <section className="mt-10">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              Your contributions
            </h2>

            <span className="text-xs text-gray-500">
              {submitted} total
            </span>
          </div>

          {records.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/10 bg-[#10141D] p-10 text-center">

              <Database
                size={35}
                className="mx-auto text-gray-600"
              />

              <p className="mt-4 font-medium">
                No contributions yet
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Your submitted knowledge will appear here.
              </p>

            </div>
          ) : (
            <div className="space-y-3">
              {records.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#10141D] p-5"
                >
                  <div>
                    <p className="text-sm font-medium">
                      Contribution #{item.id.slice(0, 8)}
                    </p>

                    <p className="mt-2 text-xs text-gray-500">
                      Payment: {item.payment_status}
                    </p>
                  </div>

                  <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-300">
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          )}

        </section>

      </div>
    </main>
  );
}
