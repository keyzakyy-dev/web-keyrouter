import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { Container, Card } from "@/components/ui";
import { InstallBox } from "@/components/InstallBox";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SocialProof } from "@/components/SocialProof";
import { BrandMarquee } from "@/components/BrandMarquee";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KeyRouter - One endpoint. All your AI.",
  description:
    "Self-hosted AI router that unifies 40+ providers and 100+ models behind one OpenAI/Claude-compatible endpoint. Automatic fallback, token savings, no cloud lock-in.",
  alternates: { canonical: "https://router.keyzakyy.com/" },
};

const FEATURES = [
  {
    title: "RTK Token Saver",
    icon: "compress",
    desc: "Compresses git diff, grep and ls output before it reaches the model, cutting input tokens by 20–40% per request.",
    href: "/features#rtk",
  },
  {
    title: "Smart 3-tier fallback",
    icon: "swap_horiz",
    desc: "Moves subscription → cheap → free automatically. No downtime when a quota or budget runs out.",
    href: "/features#fallback",
  },
  {
    title: "Format translation",
    icon: "sync_alt",
    desc: "One endpoint speaking OpenAI, Claude, Gemini, Cursor, Kiro and Vertex. Point any tool at it and go.",
    href: "/features#translation",
  },
  {
    title: "Multi-account",
    icon: "group",
    desc: "Spread requests across several accounts per provider for more headroom and redundancy.",
    href: "/features#multi-account",
  },
  {
    title: "Quota tracking",
    icon: "data_usage",
    desc: "See exactly how much of each subscription is left, so you use it before it resets.",
    href: "/features#quota",
  },
  {
    title: "Per-key limits",
    icon: "key",
    desc: "Token budgets and request rates per API key, answered with HTTP 429. Share access safely.",
    href: "/features#limits",
  },
];

const CLI_TOOLS = [
  { name: "Claude Code", img: "/providers/anthropic.png", type: "CLI" },
  { name: "OpenAI Codex CLI", img: "/providers/codex.png", type: "CLI" },
  { name: "Gemini CLI", img: "/providers/gemini-cli.png", type: "CLI" },
  { name: "OpenCode", img: "/providers/opencode.png", type: "CLI" },
  { name: "GitHub Copilot", img: "/providers/copilot.png", type: "CLI" },
  { name: "Amp CLI", img: "/providers/amp.png", type: "CLI" },
  { name: "Qwen Code", img: "/providers/qwen.png", type: "CLI" },
  { name: "Devin CLI", img: "/providers/devin-cli.png", type: "CLI" },
  { name: "jcode", img: "/providers/jcode.png", type: "CLI" },
  { name: "Pi", img: "/providers/pi.svg", type: "CLI" },
  { name: "Oh My Pi", img: "/providers/omp.png", type: "CLI" },
  { name: "Crush", img: "/providers/crush.png", type: "CLI" },
  { name: "ForgeCode", img: "/providers/forge.png", type: "CLI" },
  { name: "Smelt", img: "/providers/smelt.svg", type: "CLI" },
  { name: "CodeWhale", img: "/providers/codewhale.svg", type: "CLI" },
  { name: "Factory Droid", img: "/providers/droid.png", type: "CLI" },
  { name: "Hermes Agent", img: "/providers/hermes.png", type: "CLI" },
  { name: "Open Claw", img: "/providers/openclaw.png", type: "CLI" },
  { name: "Cursor", img: "/providers/cursor.png", type: "IDE" },
  { name: "Cline", img: "/providers/cline.png", type: "IDE" },
  { name: "Continue", img: "/providers/continue.png", type: "IDE" },
  { name: "Roo Code", img: "/providers/roo.png", type: "IDE" },
  { name: "Kilo Code", img: "/providers/kilocode.png", type: "IDE" },
  { name: "Claude Desktop", img: "/providers/claude.png", type: "Desktop" },
  { name: "Claude Cowork", img: "/providers/claude.png", type: "Desktop" },
  { name: "Kiro", img: "/providers/kiro.png", type: "Desktop" },
  { name: "Antigravity", img: "/providers/antigravity.png", type: "Desktop" },
];


export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "KeyRouter",
            url: "https://router.keyzakyy.com/",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Self-hosted (Linux/macOS/Windows, Docker)",
            description:
              "Self-hosted AI router unifying 40+ providers and 100+ models behind one OpenAI/Claude-compatible endpoint.",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        }}
      />
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">

          <Container className="relative pb-6 pt-0 md:pb-10 md:pt-16">
            <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
              <div className="order-last lg:order-first">
                <Reveal dir="up">
                  <h1 className="kr-headline-idle mt-6 text-4xl font-[425] leading-[1.1] tracking-tight text-white md:text-5xl">
                    One endpoint. All your AI.
                  </h1>
                </Reveal>
                <Reveal dir="up" delay={90}>
                  <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-400">
                    One local gateway for all your AI providers. Routes every request to the
                    best model, falls back automatically, and cuts your token bill.
                  </p>
                </Reveal>
                <Reveal dir="up" delay={180}>
                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      href="/docs/quick-start"
                      className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-accent-400 to-accent-500 px-3.5 py-2 text-[13px] font-semibold text-ink-950 shadow-lg shadow-accent-500/25 transition-all duration-200 hover:from-accent-300 hover:to-accent-400 hover:shadow-accent-500/40 active:scale-[0.98]"
                    >
                      <span className="kr-rocket-shake material-symbols-outlined text-[16px] leading-none">rocket_launch</span>
                      <span className="kr-display tracking-wide">Start in minutes</span>
                      <span className="material-symbols-outlined text-[14px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">arrow_forward</span>
                    </Link>
                  </div>
                </Reveal>
                <Reveal dir="up" delay={270}>
                <div className="mt-6 flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-800/60 px-3 py-1.5">
                    <span className="material-symbols-outlined text-[14px] leading-none text-accent-300">new_releases</span>
                    <span className="font-mono font-semibold text-accent-300">v0.5.112</span>
                    <span className="text-slate-500">· latest</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-800/60 px-3 py-1.5 text-slate-300">
                    <span className="material-symbols-outlined text-[14px] leading-none text-accent-300">dns</span>
                    self-hosted
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-800/60 px-3 py-1.5 text-slate-300">
                    <span className="material-symbols-outlined text-[14px] leading-none text-accent-300">verified_user</span>
                    MIT licensed
                  </span>
                </div>
                </Reveal>
                <Reveal dir="zoom" delay={360}>
                  <div className="mt-8">
                    <InstallBox />
                  </div>
                </Reveal>
              </div>
              <Reveal dir="zoom" delay={150} className="order-first mt-2 lg:order-last">
                <HeroVisual />
              </Reveal>
            </div>
            <div className="mt-12">
              <SocialProof />
            </div>
          </Container>
        </section>

        {/* Feature grid */}
        <section className="pt-6 pb-16">
          <Container>
            <Reveal dir="up">
              <div className="text-center">
                <h2 className="mt-4 text-2xl font-[425] text-white md:text-3xl">
                  All your routing, self-hosted
                </h2>
                <Link href="/features" className="mt-4 inline-block text-sm font-medium text-accent-300 hover:text-accent-400">
                  All features →
                </Link>
              </div>
            </Reveal>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((f, i) => (
                <Reveal key={f.title} dir="up" delay={(i % 3) * 90} className="h-full">
                  <Link href={f.href}>
                    <Card className="h-full p-6 transition-colors hover:border-accent-500/40">
                      <span
                        aria-hidden="true"
                        className="material-symbols-outlined kr-icon size-10 shrink-0 rounded-xl border border-line bg-ink-800/60 text-[22px] text-accent-300"
                      >
                        {f.icon}
                      </span>
                      <h3 className="mt-4 text-base font-semibold text-white">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
                    </Card>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* CLI / IDE integrations */}
        <section className="border-t border-line bg-ink-900/40 pt-12 pb-20">
          <Container>
            <Reveal dir="up">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mt-4 text-2xl font-[425] text-white md:text-3xl">
                  CLI & IDE integrations
                </h2>
              </div>
            </Reveal>

            <div className="mt-10 space-y-8">
              {[
                { key: "CLI", label: "Command-line" },
                { key: "IDE", label: "Editors" },
                { key: "Desktop", label: "Desktop apps" },
              ].map((g, i) => (
                <Reveal key={g.key} dir="up" delay={i * 100}>
                <div key={g.key}>
                  <h3 className="font-display text-[15px] font-semibold text-white">{g.label}</h3>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {CLI_TOOLS.filter((t) => t.type === g.key).map((t) => (
                      <div
                        key={t.name}
                        className="flex items-center gap-2.5 rounded-xl border border-line bg-ink-900/60 py-2 pl-2 pr-3.5 transition-colors hover:border-accent-500/40"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.img} alt="" width={22} height={22} className="size-[22px] shrink-0 rounded object-contain" />
                        <span className="text-sm font-medium text-slate-200">{t.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                </Reveal>
              ))}
            </div>

          </Container>
        </section>

        {/* Provider marquee */}
        <section id="providers" className="scroll-mt-24 border-y border-line bg-ink-900/40 pt-12 pb-20">
          <Container>
            <Reveal dir="up">
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mt-4 text-2xl font-[425] text-white md:text-3xl">
                  Works with the providers you use
                </h2>
              </div>
            </Reveal>
          </Container>
          <div className="mt-10">
            <BrandMarquee />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
