import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  ArrowRightLeft,
  ChartLine,
  Gauge,
  Image as ImageIcon,
  KeyRound,
  Minimize2,
  Network,
  RefreshCw,
  Rocket,
  Route,
  Server,
  Shapes,
  ShieldCheck,
  TextCursorInput,
  Users,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui";
import { FloatingProviders } from "@/components/FloatingProviders";
import { GridBackdrop } from "@/components/GridBackdrop";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

type Feature = {
  id: string;
  title: string;
  icon: LucideIcon;
  problem: string;
  solution: string;
  short?: string;
};

const HIGHLIGHTS: Feature[] = [
  {
    id: "fallback",
    title: "Smart 3-tier fallback",
    icon: ArrowLeftRight,
    problem:
      "A single provider means a single point of failure: quota exhausted, rate limited, or down, and you are blocked.",
    solution:
      "KeyRouter routes subscription, then cheap, then free. When tier 1 runs out, requests move to tier 2, then tier 3. No downtime, no manual switching.",
    short: "Subscription, cheap, then free. Requests move on automatically when a tier runs out.",
  },
  {
    id: "rtk",
    title: "RTK Token Saver",
    icon: Minimize2,
    problem:
      "Every git diff, grep match and ls listing is sent verbatim to the model each turn. That is a large chunk of your input tokens going to noise.",
    solution:
      "RTK compresses tool output before it reaches the LLM, collapsing paths, trimming output and keeping only the parts that matter.",
    short: "Tool output is compressed before it reaches the model, saving 20–40% input tokens.",
  },
];

const GROUPS: {
  id: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  features: Feature[];
}[] = [
  {
    id: "routing",
    title: "Routing & reliability",
    blurb: "Keep requests moving when a provider runs out of quota, hits a rate limit, or goes down.",
    icon: Route,
    features: [
      {
        id: "translation",
        title: "Format translation",
        icon: ArrowRightLeft,
        problem:
          "Each provider speaks a slightly different API. Tools are built for OpenAI or Claude, and mismatches cause failures.",
        solution:
          "One endpoint that converts between OpenAI, Claude, Gemini, Cursor, Kiro and Vertex formats. Any compatible tool works out of the box.",
        short: "One endpoint speaks OpenAI, Claude, Gemini, Cursor, Kiro and Vertex, so any tool works.",
      },
      {
        id: "multi-account",
        title: "Multi-account",
        icon: Users,
        problem: "One account per provider means hitting rate limits on a single key.",
        solution:
          "Add several accounts for the same provider. KeyRouter spreads requests across them, balancing load and adding redundancy.",
        short: "Add several accounts per provider and spread requests across them.",
      },
      {
        id: "combos",
        title: "Custom combos",
        icon: Shapes,
        problem: "A fixed fallback order does not fit every workload.",
        solution:
          "Build unlimited model combinations with your own routing strategy per combo.",
        short: "Build unlimited model combinations, each with its own routing strategy.",
      },
      {
        id: "remote",
        title: "Remote access & MCP",
        icon: Network,
        problem: "A local router is only useful on one machine.",
        solution:
          "Expose KeyRouter over a tunnel for remote access, and plug into MCP servers. Video, search, web-fetch and embeddings ride the same endpoint.",
        short: "Reach the router over a tunnel and plug in MCP, video, search and embeddings.",
      },
    ],
  },
  {
    id: "cost",
    title: "Cost & tokens",
    blurb: "Spend the quota you already pay for, and send fewer useless tokens with every request.",
    icon: Wallet,
    features: [
      {
        id: "quota",
        title: "Quota tracking",
        icon: Gauge,
        problem:
          "Subscription quota resets on a schedule, so any capacity you do not use is simply lost.",
        solution:
          "See how much of every subscription is left and when it resets, so you can spend it before it expires.",
        short: "See the quota left on every subscription and when it resets.",
      },
      {
        id: "pxpipe",
        title: "PXPIPE image compression",
        icon: ImageIcon,
        problem: "Screenshots and images in requests eat tokens fast.",
        solution:
          "PXPIPE compresses image payloads before they reach the model, alongside RTK's text tool-output savings.",
        short: "Images are compressed before they reach the model, cutting token cost.",
      },
    ],
  },
  {
    id: "control",
    title: "Control & access",
    blurb: "Share one endpoint without handing over every provider, model, or budget.",
    icon: ShieldCheck,
    features: [
      {
        id: "limits",
        title: "Per-key limits",
        icon: KeyRound,
        problem: "Sharing one router with a team means one key controls everything and everyone.",
        solution:
          "Issue per-key token budgets and request rates. Over-limit calls get a clean HTTP 429. Safe to share access.",
        short: "Set token budgets and rate limits per key. Over-limit calls get a clean 429.",
      },
      {
        id: "model-access",
        title: "Per-key model access",
        icon: ShieldCheck,
        problem: "Sharing one endpoint can expose every provider and model.",
        solution:
          "Restrict each API key to specific combos and models, so you can share the router without sharing everything.",
        short: "Restrict each key to specific combos and models.",
      },
      {
        id: "injection",
        title: "Prompt injection",
        icon: TextCursorInput,
        problem: "Different tools need different system personas.",
        solution:
          "Inject system prompts globally, per key, or per model, at the router level.",
        short: "Inject system prompts globally, per key, or per model.",
      },
    ],
  },
  {
    id: "operations",
    title: "Operations",
    blurb: "See what happened, keep keys healthy, and run it wherever you like.",
    icon: Activity,
    features: [
      {
        id: "logging",
        title: "Request log & analytics",
        icon: ChartLine,
        problem: "When a request fails, you need to know why.",
        solution:
          "Live per-request console log, plus token, cost and trend analytics to find optimizations.",
        short: "Live request log plus token, cost and trend analytics.",
      },
      {
        id: "proxy",
        title: "Proxy pools",
        icon: Server,
        problem: "A large key fleet needs constant health management.",
        solution:
          "Server-side health checks, rotation, and cleanup of dead pools keep the fleet healthy.",
        short: "Health checks, rotation and cleanup keep large key pools healthy.",
      },
      {
        id: "refresh",
        title: "Auto token refresh",
        icon: RefreshCw,
        problem: "OAuth tokens expire and force you to re-login mid-work.",
        solution: "KeyRouter renews OAuth tokens in the background. You stay signed in.",
        short: "OAuth tokens renew in the background, so you stay signed in.",
      },
      {
        id: "deploy",
        title: "Deploy anywhere",
        icon: Rocket,
        problem: "Teams have different hosting preferences.",
        solution: "Run on localhost, a VPS, Docker, or Kubernetes. One codebase fits all.",
        short: "Run on localhost, a VPS, Docker, or Kubernetes.",
      },
    ],
  },
];

const SECTION_NAV = [
  { id: "highlights", label: "Highlights" },
  { id: "routing", label: "Routing" },
  { id: "cost", label: "Cost & tokens" },
  { id: "control", label: "Control" },
  { id: "operations", label: "Operations" },
];

const STATS = [
  { value: "40+", label: "Providers" },
  { value: "3-tier", label: "Automatic fallback" },
  { value: "20–40%", label: "Fewer input tokens" },
  { value: "100%", label: "Self-hosted" },
];

function FeatureCard({ feature }: { feature: Feature }) {
  return (
    <div id={feature.id} className="scroll-mt-32">
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-accent-500/70" />
        <feature.icon
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
          className="text-accent-300"
        />
        <h3 className="text-base font-semibold text-white">{feature.title}</h3>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        {feature.short ?? feature.solution}
      </p>
    </div>
  );
}

export const metadata = pageMeta(
  "Features – Token Saver, Smart Fallback & Multi-account Routing",
  "KeyRouter features: token saving, 3-tier fallback, format translation, multi-account, quota tracking, per-key model access.",
  "/features/",
);

export default function FeaturesPage() {
  return (
    <>
      <Nav />
      <main className="relative isolate pt-32 md:pt-36">
        <GridBackdrop />
        <Container className="pb-16">
          <div className="relative">
            <FloatingProviders />
            {/* Hero */}
            <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 -z-10 h-64 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-accent-500/[0.05] blur-3xl"
            />
            <Reveal dir="up" delay={200}>
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl md:leading-[1.08]">
                One router. Every model.
                <br />
                <span className="text-accent-300">No wasted tokens.</span>
              </h1>
            </Reveal>
            <Reveal dir="up" delay={300}>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
                KeyRouter handles the tedious parts of working with many AI providers: routing,
                fallback, quotas, keys and tokens. You just keep coding.
              </p>
            </Reveal>
            <Reveal dir="up" delay={400}>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/docs/quick-start"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
                >
                  Get started
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
                <Link
                  href="/compare"
                  className="inline-flex items-center gap-2 rounded-full border border-line/60 bg-ink-950/60 px-5 py-2.5 text-sm font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
                >
                  Compare setups
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Stats */}
          <Reveal dir="up" delay={500} className="relative z-10">
            <dl className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-y-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <dd className="kr-display text-3xl font-semibold leading-none tracking-tight text-white">
                    {s.value}
                  </dd>
                  <dt className="mt-2 text-[11px] uppercase tracking-wider text-slate-500">
                    {s.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
          </div>

          {/* Sticky section nav */}
          <div className="kr-section-nav sticky z-30 mt-12 flex justify-center">
            <nav
              aria-label="Feature sections"
              className="scroll-thin flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-line/70 bg-ink-950/85 p-1.5 backdrop-blur-md"
            >
              {SECTION_NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium text-slate-400 transition-colors hover:bg-ink-800 hover:text-accent-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Highlights */}
          <section id="highlights" className="mt-14 scroll-mt-32 border-t border-line/50 pt-14">
            <Reveal dir="up">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                The essentials
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-white md:text-3xl">
                Why people install it
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
              {HIGHLIGHTS.map((feature, i) => (
                <Reveal key={feature.id} dir="up" delay={100 + i * 90}>
                  <div id={feature.id} className="scroll-mt-32">
                    <div className="flex items-center gap-3">
                      <span aria-hidden="true" className="h-px w-6 bg-accent-500/70" />
                      <feature.icon
                        size={18}
                        strokeWidth={1.75}
                        aria-hidden="true"
                        className="text-accent-300"
                      />
                      <h3 className="text-base font-semibold text-white">{feature.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{feature.short}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          {/* Groups */}
          {GROUPS.map((group, gi) => (
            <section
              key={group.id}
              id={group.id}
              className="mt-14 scroll-mt-32 border-t border-line/50 pt-14"
            >
              <Reveal dir="up">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                      0{gi + 1}
                    </span>
                    <group.icon
                      size={16}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-accent-300"
                    />
                    <h2 className="text-2xl font-semibold text-white">{group.title}</h2>
                  </div>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-400">
                    {group.blurb}
                  </p>
                </div>
              </Reveal>

              <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
                {group.features.map((feature, fi) => (
                  <Reveal
                    key={feature.id}
                    dir={fi % 2 === 0 ? "left" : "right"}
                    delay={120 + (fi % 3) * 80}
                  >
                    <FeatureCard feature={feature} />
                  </Reveal>
                ))}
              </div>
            </section>
          ))}

          {/* CTA */}
          <Reveal dir="up" className="mt-14 border-t border-line/50 pt-14">
            <div className="mx-auto max-w-2xl text-center">
              <span aria-hidden="true" className="mx-auto block h-px w-10 bg-accent-500/70" />
              <h2 className="mt-6 text-2xl font-semibold text-white md:text-3xl">
                Stop paying for plumbing.
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
                One endpoint for every provider. Fallback, quotas and token savings handled for you.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/docs/installation"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
                >
                  Install KeyRouter
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
                <a
                  href="https://github.com/keyzakyy-dev/keyrouter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line/60 bg-ink-950/60 px-5 py-2.5 text-sm font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
                >
                  View source
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </main>
      <Footer />
    </>
  );
}
