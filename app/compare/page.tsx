import { pageMeta } from "@/lib/seo";
import { Container, Card } from "@/components/ui";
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
  "KeyRouter vs direct provider APIs and other AI gateways — multi-account pooling, automatic fallback, token savings.",
  "/compare/",
);

export default function ComparePage() {
  return (
    <>
      <Nav />
      <main className="pt-24">
        <Container className="py-16">
          <Reveal dir="zoom" delay={280}>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
              KeyRouter vs. wiring providers by hand
            </h1>
          </Reveal>
          <Reveal dir="up" delay={400}>
            <p className="mt-4 max-w-2xl text-lg text-slate-400">
              If you use coding tools across several AI providers, you're managing keys,
              endpoints and quotas manually. KeyRouter replaces that with one self-hosted
              layer.
            </p>
          </Reveal>

          <Reveal dir="up" delay={520}>
          <Card className="mt-12 overflow-x-auto scroll-thin">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-line bg-ink-900/40">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Trait</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Manual API keys</th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-accent-300">KeyRouter</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ROWS.map((r) => (
                  <tr key={r.trait} className="group transition-colors duration-150 hover:bg-ink-900/40">
                    <td className="whitespace-nowrap px-6 py-5 font-semibold text-white">{r.trait}</td>
                    <td className="px-6 py-5 text-slate-400 transition-colors group-hover:text-slate-300">{r.manual}</td>
                    <td className="border-l border-line/60 bg-accent-500/[0.04] px-6 py-5 text-slate-200">{r.keyrouter}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
          </Reveal>

          <Reveal dir="up" delay={640}>
          <div className="mt-12 rounded-2xl border border-line/60 bg-ink-900/60 p-8 backdrop-blur-md">
            <h2 className="text-lg font-semibold text-white">Why not a managed gateway?</h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-slate-400">
              Managed gateways add a monthly fee, a middleman for your keys, and a cloud
              dependency. KeyRouter is self-hosted, free and MIT licensed, your keys and
              traffic never leave your infrastructure.
            </p>
          </div>
          </Reveal>
        </Container>
      </main>
      <Footer />
    </>
  );
}
