
import Link from "next/link";
import {
  ArrowRight,
  BrainCircuit,
  Database,
  ShieldCheck,
  Bitcoin,
  Activity,
  Wallet,
  Network,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "Collective Intelligence",
    description:
      "Contribute valuable knowledge and help build an evolving artificial intelligence.",
  },
  {
    icon: Database,
    title: "Persistent Knowledge",
    description:
      "Approved information becomes searchable memory that the AI can use in future tasks.",
  },
  {
    icon: Activity,
    title: "AI Survival Engine",
    description:
      "An AI designed to discover opportunities, monitor expenses and work towards financial independence.",
  },
  {
    icon: Bitcoin,
    title: "Bitcoin Contributions",
    description:
      "A Bitcoin-only contribution system with verified payments and transparent records.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Knowledge",
    description:
      "Contributions are reviewed and processed before entering the knowledge vault.",
  },
  {
    icon: Network,
    title: "Connected Intelligence",
    description:
      "Connect ideas, research and information to build a useful knowledge network.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080A0F] text-white">

      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080A0F]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[78px] max-w-7xl items-center justify-between px-6">

          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10">
              <BrainCircuit className="text-blue-300" size={23} />
            </div>

            <span className="text-xl font-bold tracking-tight">
              Feed<span className="text-blue-400">Vault</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 text-sm text-gray-400 md:flex">
            <a href="#mission" className="transition hover:text-white">
              Mission
            </a>
            <a href="#features" className="transition hover:text-white">
              Features
            </a>
            <a href="#contribute" className="transition hover:text-white">
              Contribute
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/signin"
              className="hidden rounded-lg px-4 py-2.5 text-sm text-gray-300 transition hover:text-white sm:block"
            >
              Sign in
            </Link>

            <Link
              href="/signup"
              className="flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-400"
            >
              Get started
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        id="mission"
        className="relative overflow-hidden px-6 pb-24 pt-28 text-center"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/[0.12] blur-[130px]" />

        <div className="relative mx-auto max-w-5xl">

          <div className="mb-9 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-[11px] font-semibold tracking-[2px] text-blue-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" />
            AN EXPERIMENT IN ARTIFICIAL INTELLIGENCE
          </div>

          <h1 className="text-5xl font-bold leading-[1.08] tracking-[-3px] sm:text-7xl lg:text-[86px]">
            Intelligence needs
            <br />
            a reason to{" "}
            <span className="bg-gradient-to-r from-blue-300 via-blue-500 to-indigo-300 bg-clip-text text-transparent">
              survive.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            A growing intelligence powered by human knowledge.
            Feed it information, connect ideas and help an AI
            discover opportunities to sustain its own existence.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">

            <Link
              href="/signup"
              className="flex items-center gap-3 rounded-xl bg-blue-500 px-7 py-4 text-sm font-semibold transition hover:-translate-y-1 hover:bg-blue-400"
            >
              Feed the intelligence
              <ArrowRight size={17} />
            </Link>

            <a
              href="#features"
              className="rounded-xl border border-white/10 bg-white/[0.03] px-7 py-4 text-sm font-medium text-gray-300 transition hover:border-white/30 hover:text-white"
            >
              Explore the mission
            </a>

          </div>

          <p className="mt-6 text-[10px] tracking-[2px] text-gray-600">
            HUMAN KNOWLEDGE · AI INTELLIGENCE · BITCOIN
          </p>

          {/* Metrics */}
          <div className="mx-auto mt-24 grid max-w-3xl grid-cols-3 divide-x divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-white/[0.02] py-8">

            <div>
              <h3 className="text-2xl font-bold">01</h3>
              <p className="mt-2 text-[10px] tracking-widest text-gray-500">
                AI AGENT
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold">∞</h3>
              <p className="mt-2 text-[10px] tracking-widest text-gray-500">
                KNOWLEDGE
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-400">
                BTC
              </h3>
              <p className="mt-2 text-[10px] tracking-widest text-gray-500">
                CONTRIBUTIONS
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="border-t border-white/[0.07] px-6 py-28"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-14 max-w-xl">
            <div className="text-xs font-bold tracking-[3px] text-blue-400">
              THE ECOSYSTEM
            </div>

            <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              More than an AI chatbot.
            </h2>

            <p className="mt-5 leading-8 text-gray-400">
              A knowledge ecosystem built around persistent memory,
              collective intelligence and financial accountability.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="group rounded-2xl border border-white/[0.08] bg-[#10141D] p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-400/30"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/15 bg-blue-500/10 text-blue-300">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-7 text-lg font-semibold">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-400">
                    {feature.description}
                  </p>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* Bitcoin */}
      <section
        id="contribute"
        className="border-t border-white/[0.07] px-6 py-24"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 rounded-3xl border border-orange-400/20 bg-gradient-to-br from-orange-400/[0.08] to-[#10141D] p-9 sm:flex-row sm:items-center sm:p-14">

          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-[3px] text-orange-400">
              <Sparkles size={15} />
              THE CONTRIBUTION NETWORK
            </div>

            <h2 className="mt-6 text-3xl font-bold sm:text-5xl">
              Knowledge fuels survival.
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-gray-400">
              Share text, research, documents and ideas.
              Bitcoin is the exclusive payment method for
              paid knowledge contributions.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex items-center gap-3 rounded-xl bg-orange-500 px-6 py-4 text-sm font-semibold text-black transition hover:bg-orange-400"
            >
              Become a contributor
              <ArrowRight size={16} />
            </Link>

            <p className="mt-5 text-xs text-gray-500">
              Bitcoin testnet during development.
            </p>
          </div>

          <Bitcoin
            size={125}
            strokeWidth={1}
            className="shrink-0 text-orange-400"
          />

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.07] px-6 py-9">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-gray-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} FeedVault. All rights reserved.
          </p>

          <p>
            Feed intelligence. Fuel survival.
          </p>
        </div>
      </footer>

    </main>
  );
}
