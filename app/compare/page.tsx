import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Check, X } from "lucide-react";
import { Container } from "@/components/ui";
import { GridBackdrop } from "@/components/GridBackdrop";
import { Reveal } from "@/components/Reveal";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const ROWS = [
  {
    trait: "Setup",
    manual: "One key, endpoint and config per provider per tool.",
    keyrouter: "One install, one endpoint, one key for everything.",
  },
  {
    trait: "Fallback",
    manual: "Manual, slow, error-prone, when you remember to do it.",
    keyrouter: "Automatic across 3 tiers. Zero downtime.",
  },
  {
    trait: "Token waste",
    manual: "Full tool output sent to the model every turn.",
    keyrouter: "RTK Token Saver compresses tool output (20–40% less input).",
  },
  {
    trait: "Quota visibility",
    manual: "Log into each provider to check what's left.",
    keyrouter: "One dashboard shows remaining quota for every subscription.",
  },
  {
    trait: "Rate limits",
    manual: "A single key hits limits and your work stops.",
    keyrouter: "Multi-account spreading + fallback keep you moving.",
  },
  {
    trait: "Keys & data",
    manual: "Stored all over your machine and daily workflows.",
    keyrouter: "Self-hosted, in one local SQLite DB under your control.",
  },
  {
    trait: "Cost",
    manual: "Pay for subscriptions you often don't fully use.",
    keyrouter: "Free, MIT licensed. Use what you pay for, spend less per request.",
  },
];

export const metadata = pageMeta(
  "KeyRouter vs LiteLLM, new-api & Manual API Keys",
  "KeyRouter vs direct provider APIs and other AI gateways: multi-account pooling, automatic fallback, token savings.",
  "/compare/",
);

export default function ComparePage() {
  return (
    <>
      <Nav />
      <main className="relative isolate pt-32 md:pt-36">
        <GridBackdrop />
        <Container className="pb-16">
          {/* Hero */}
          <div className="mx-auto max-w-3xl text-center">
            <Reveal dir="up" delay={200}>
              <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl md:leading-[1.08]">
                KeyRouter vs. wiring
                <br />
                <span className="text-accent-300">providers by hand.</span>
              </h1>
            </Reveal>
            <Reveal dir="up" delay={300}>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-slate-400">
                One self-hosted layer replaces the keys, endpoints and quota juggling you
                handle by hand today. Here is how it compares.
              </p>
            </Reveal>
            <Reveal dir="up" delay={400}>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/docs/installation"
                  className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
                >
                  Install KeyRouter
                  <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                </Link>
                <Link
                  href="/docs"
                  className="inline-flex items-center gap-2 rounded-full border border-line/60 bg-ink-950/60 px-5 py-2.5 text-sm font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
                >
                  Read the docs
                </Link>
              </div>
            </Reveal>

            <Reveal dir="up" delay={500}>
              <div className="mx-auto mt-12 flex max-w-xl items-center gap-4">
                <span aria-hidden="true" className="h-px flex-1 bg-line/60" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  manual vs. keyrouter
                </span>
                <span aria-hidden="true" className="h-px flex-1 bg-line/60" />
              </div>
            </Reveal>
          </div>

          {/* Side by side */}
          <section aria-labelledby="side-by-side" className="mt-14 border-t border-line/50 pt-14">
            <Reveal dir="up">
              <h2
                id="side-by-side"
                className="font-mono text-[11px] uppercase tracking-wider text-slate-500"
              >
                Side by side
              </h2>
            </Reveal>

            <Reveal dir="up" delay={100}>
              <div className="mt-6 overflow-x-auto scroll-thin">
                <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-y border-line/60">
                      <th scope="col" className="w-[20%] px-0 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Trait
                      </th>
                      <th scope="col" className="w-[40%] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Manual setup
                      </th>
                      <th scope="col" className="w-[40%] px-6 py-4 text-xs font-semibold uppercase tracking-wider text-accent-300">
                        KeyRouter
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map((row) => (
                      <tr key={row.trait} className="border-b border-line/50 align-top">
                        <th
                          scope="row"
                          className="px-0 py-5 text-left font-medium text-white"
                        >
                          {row.trait}
                        </th>
                        <td className="px-6 py-5 text-slate-500">
                          <span className="flex gap-2.5">
                            <X
                              size={15}
                              strokeWidth={2}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-slate-600"
                            />
                            <span>{row.manual}</span>
                          </span>
                        </td>
                        <td className="px-6 py-5 text-slate-200">
                          <span className="flex gap-2.5">
                            <Check
                              size={15}
                              strokeWidth={2.5}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-accent-300"
                            />
                            <span>{row.keyrouter}</span>
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Reveal>
          </section>

          {/* Why not managed */}
          <section className="mt-14 border-t border-line/50 pt-14">
            <Reveal dir="up">
              <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
                <h2 className="text-2xl font-semibold text-white">Why not a managed gateway?</h2>
                <p className="text-sm leading-relaxed text-slate-400">
                  Managed gateways add a monthly fee, a middleman for your keys, and a cloud
                  dependency. KeyRouter is self-hosted, free and MIT licensed. Your keys and
                  traffic never leave your infrastructure.
                </p>
              </div>
            </Reveal>
          </section>

          {/* CTA */}
          <section className="mt-14 border-t border-line/50 pt-14">
            <Reveal dir="up">
              <div className="mx-auto max-w-2xl text-center">
                <span aria-hidden="true" className="mx-auto block h-px w-10 bg-accent-500/70" />
                <h2 className="mt-6 text-2xl font-semibold text-white md:text-3xl">
                  Ready to simplify your stack?
                </h2>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-slate-400">
                  Install KeyRouter once, then point every tool at the same endpoint.
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <Link
                    href="/docs/installation"
                    className="inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
                  >
                    Install KeyRouter
                    <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/features"
                    className="inline-flex items-center gap-2 rounded-full border border-line/60 bg-ink-950/60 px-5 py-2.5 text-sm font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
                  >
                    Explore features
                  </Link>
                </div>
              </div>
            </Reveal>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
