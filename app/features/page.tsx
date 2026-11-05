import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { Container, Card } from "@/components/ui";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const SPAN_CLASS: Record<number, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
};

const FEATURES: {
  id: string;
  title: string;
  icon: string;
  span: number;
  problem: string;
  solution: string;
}[] = [
  {
    id: "translation",
    title: "Format translation",
    icon: "sync_alt",
    span: 2,
    problem:
      "Each provider speaks a slightly different API. Tools are built for OpenAI or Claude, and mismatches cause failures.",
    solution:
      "One endpoint that converts between OpenAI, Claude, Gemini, Cursor, Kiro and Vertex formats. Any compatible tool works out of the box.",
  },
  {
    id: "multi-account",
    title: "Multi-account",
    icon: "group",
    span: 2,
    problem:
      "One account per provider means hitting rate limits on a single key.",
    solution:
      "Add several accounts for the same provider. KeyRouter spreads requests across them, balancing load and adding redundancy.",
  },
  {
    id: "limits",
    title: "Per-key limits",
    icon: "key",
    span: 2,
    problem: "Sharing one router with a team means one key controls everything and everyone.",
    solution:
      "Issue per-key token budgets and request rates. Over-limit calls get a clean HTTP 429. Safe to share access.",
  },
  {
    id: "injection",
    title: "Prompt injection",
    icon: "input",
    span: 2,
    problem: "Different tools need different system personas.",
    solution: "Inject system prompts globally, per key, or per model, at the router level.",
  },
  {
    id: "fallback",
    title: "Smart 3-tier fallback",
    icon: "swap_horiz",
    span: 4,
    problem:
      "A single provider means a single point of failure: quota exhausted, rate limited, or down, and you're blocked.",
    solution:
      "KeyRouter routes subscription → cheap → free in order. When tier 1 runs out, requests move to tier 2, then tier 3. No downtime, no manual switching.",
  },
  {
    id: "rtk",
    title: "RTK Token Saver",
    icon: "compress",
    span: 2,
    problem:
      "Every git diff, grep match and ls listing is sent verbatim to the model each turn. That's a large chunk of your input tokens going to noise.",
    solution:
      "RTK compresses tool output before it reaches the LLM, collapsing paths, trimming output and keeping only the parts that matter. Claims a 20–40% reduction in input tokens per request, depending on workload.",
  },
  {
    id: "refresh",
    title: "Auto token refresh",
    icon: "autorenew",
    span: 1,
    problem: "OAuth tokens expire and force you to re-login mid-work.",
    solution: "KeyRouter renews OAuth tokens in the background. You stay signed in.",
  },
  {
    id: "combos",
    title: "Custom combos",
    icon: "category",
    span: 1,
    problem: "A fixed fallback order doesn't fit every workload.",
    solution: "Build unlimited model combinations with your own routing strategy per combo.",
  },
  {
    id: "logging",
    title: "Request log & analytics",
    icon: "monitoring",
    span: 1,
    problem: "When a request fails, you need to know why.",
    solution: "Live per-request console log, plus token, cost and trend analytics to find optimizations.",
  },
  {
    id: "proxy",
    title: "Proxy pools",
    icon: "dns",
    span: 1,
    problem: "A large key fleet needs constant health management.",
    solution: "Server-side health checks, rotation, and cleanup of dead pools keep the fleet healthy.",
  },
  {
    id: "pxpipe",
    title: "PXPIPE image compression",
    icon: "image",
    span: 1,
    problem: "Screenshots and images in requests eat tokens fast.",
    solution: "PXPIPE compresses image payloads before they reach the model, alongside RTK's text tool-output savings.",
  },
  {
    id: "model-access",
    title: "Per-key model access",
    icon: "admin_panel_settings",
    span: 1,
    problem: "Sharing one endpoint can expose every provider and model.",
    solution: "Restrict each API key to specific combos and models, so you can share the router without sharing everything.",
  },
  {
    id: "remote",
    title: "Remote access & MCP",
    icon: "hub",
    span: 2,
    problem: "A local router is only useful on one machine.",
    solution: "Expose KeyRouter over a tunnel for remote access, and plug into MCP servers. Video, search, web-fetch and embeddings modalities ride the same endpoint.",
  },
  {
    id: "deploy",
    title: "Deploy anywhere",
    icon: "rocket_launch",
    span: 1,
    problem: "Teams have different hosting preferences.",
    solution: "Run on localhost, a VPS, Docker, or Kubernetes. One codebase fits all.",
  },
];

export const metadata = pageMeta(
  "Features – Token Saver, Smart Fallback & Multi-account Routing",
  "KeyRouter features: token saving, 3-tier fallback, format translation, multi-account, quota tracking, per-key model access.",
  "/features/",
);

export default function FeaturesPage() {
  return (
    <>
      <Nav />
      <main className="pt-24">
        <Container className="pb-16">
          {/* header */}
          <div className="mx-auto max-w-2xl text-center">
            <Reveal dir="zoom" delay={200}>
              <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl">
                Everything a router should do
              </h1>
            </Reveal>
            <Reveal dir="up" delay={320}>
              <p className="mt-4 text-lg text-slate-400">
                KeyRouter handles the tedious parts of working with many AI providers, so you can
                just keep coding.
              </p>
            </Reveal>
          </div>

          {/* anchor nav */}
          <nav className="mt-10 flex flex-wrap justify-center gap-2">
            {FEATURES.map((f, i) => (
              <Reveal key={f.id} dir="zoom" delay={400 + i * 60} className="inline-block">
                <Link
                  href={`#${f.id}`}
                  className="inline-flex rounded-full border border-line/60 bg-ink-900/60 px-3 py-1.5 text-xs font-medium text-slate-400 backdrop-blur-md transition-colors hover:text-accent-300"
                >
                  {f.title}
                </Link>
              </Reveal>
            ))}
          </nav>

          {/* bento grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal
                key={f.id}
                dir={i % 2 === 0 ? "left" : "right"}
                delay={200 + (i % 3) * 100}
                className={`${SPAN_CLASS[f.span] ?? SPAN_CLASS[1]}`}
              >
              <section id={f.id} className="group scroll-mt-28 h-full">
                <Card className="flex h-full flex-col border-0 p-5">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="material-symbols-outlined kr-icon group-hover:animate-[kr-shake_0.45s_ease-in-out] size-9 shrink-0 rounded-lg bg-ink-800/60 text-[20px] text-accent-300"
                    >
                      {f.icon}
                    </span>
                    <h2 className="text-lg font-semibold text-white">{f.title}</h2>
                  </div>
                  <div className="mt-4 space-y-4">
                    <p className="text-sm leading-relaxed text-slate-400">
                      <span className="font-semibold text-slate-500">Problem.</span> {f.problem}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-300">
                      <span className="font-semibold text-accent-300">Fix.</span> {f.solution}
                    </p>
                  </div>
                </Card>
              </section>
              </Reveal>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
