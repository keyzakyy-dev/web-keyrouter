import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowRightLeft,
  Gauge,
  KeyRound,
  Minimize2,
  RefreshCw,
  Users,
} from "lucide-react";
import { HeroSection } from "@/components/ui/hero-section";
import { Reveal } from "@/components/Reveal";
import { BentoSlider } from "@/components/ui/bento-slider";
import { Container, Card, Eyebrow } from "@/components/ui";
import { InstallBox } from "@/components/InstallBox";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SocialProof } from "@/components/SocialProof";
import { BrandMarquee } from "@/components/BrandMarquee";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KeyRouter – Self-Hosted AI Router: One Endpoint for Every AI Provider",
  description:
    "Self-hosted AI router that unifies 40+ providers and 100+ models behind one OpenAI/Claude-compatible endpoint. Automatic fallback, token savings, no cloud lock-in.",
  alternates: { canonical: "https://router.keyzakyy.com/" },
};

const FEATURES = [
  {
    title: "RTK Token Saver",
    icon: Minimize2,
    desc: "Compresses git diff, grep and ls output before it reaches the model, cutting input tokens by 20–40% per request.",
    href: "/features#rtk",
  },
  {
    title: "Smart 3-tier fallback",
    icon: ArrowLeftRight,
    desc: "Moves subscription → cheap → free automatically. No downtime when a quota or budget runs out.",
    href: "/features#fallback",
  },
  {
    title: "Format translation",
    icon: ArrowRightLeft,
    desc: "One endpoint speaking OpenAI, Claude, Gemini, Cursor, Kiro and Vertex. Point any tool at it and go.",
    href: "/features#translation",
  },
  {
    title: "Multi-account",
    icon: Users,
    desc: "Spread requests across several accounts per provider for more headroom and redundancy.",
    href: "/features#multi-account",
  },
  {
    title: "Quota tracking",
    icon: Gauge,
    desc: "See exactly how much of each subscription is left, so you use it before it resets.",
    href: "/features#quota",
  },
  {
    title: "Per-key limits",
    icon: KeyRound,
    desc: "Token budgets and request rates per API key, answered with HTTP 429. Share access safely.",
    href: "/features#limits",
  },
  {
    title: "Auto token refresh",
    icon: RefreshCw,
    desc: "OAuth tokens renew in the background, so you stay signed in, with no mid-work re-login.",
    href: "/features#refresh",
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
        <HeroSection />
        <Container className="py-10 md:py-14">
          <SocialProof />
        </Container>

        {/* Feature grid */}
        <section id="features" className="pt-6 pb-16">
          <Container>
            <Reveal dir="up">
              <div className="flex justify-center">
                <div className="max-w-xl text-center">
                  <Reveal dir="zoom" delay={250}>
                    <h2 className="text-2xl font-[425] text-white md:text-3xl">
                      All routing, self-hosted
                    </h2>
                  </Reveal>

                </div>
              </div>
            </Reveal>
            <BentoSlider>
              {FEATURES.map((f, i) => {
                const big = i % 3 === 0 && i < 6;
                const dir = i % 2 === 0 ? "left" : "right";
                return (
                  <Reveal key={f.title} dir={dir} delay={200 + (i % 2) * 120 + i * 40} className={`w-[80%] shrink-0 snap-center sm:w-auto sm:shrink ${big ? "sm:col-span-2" : "sm:h-full"}`}>
                    <Link href={f.href} className="group block h-full">
                      <Card
                        className={`relative h-full overflow-hidden border-0 ${
                          big ? "p-7 sm:flex sm:items-center sm:gap-6" : "p-6"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`grid shrink-0 place-items-center rounded-xl bg-ink-800/60 text-accent-300 group-hover:animate-[kr-shake_0.45s_ease-in-out] ${
                            big ? "size-14" : "size-10"
                          }`}
                        >
                          <f.icon size={big ? 30 : 22} strokeWidth={1.75} />
                        </span>
                        <div className="mt-4 sm:mt-0">
                          <h3 className="text-base font-semibold text-white">{f.title}</h3>
                          <p className={`mt-2 leading-relaxed text-slate-400 ${big ? "text-[15px]" : "text-sm"}`}>
                            {f.desc}
                          </p>
                        </div>
                      </Card>
                    </Link>
                  </Reveal>
                );
              })}
            </BentoSlider>
          </Container>
        </section>

        {/* CLI / IDE integrations */}
        <section className="bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_18%,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_82%,transparent)] pt-12 pb-20">
          <Container>
            <Reveal dir="zoom" delay={250}>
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
                <Reveal key={g.key} dir="up" delay={350 + i * 150}>
                <div key={g.key}>
                  <h3 className="font-display text-[15px] font-semibold text-white">{g.label}</h3>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {CLI_TOOLS.filter((t) => t.type === g.key).map((t) => (
                      <div
                        key={t.name}
                        className="group flex items-center gap-2.5 rounded-full border border-line/70 bg-ink-950/50 py-2 pl-2 pr-4 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-900/70"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={t.img} alt="" width={22} height={22} loading="lazy" className="size-[22px] shrink-0 rounded object-contain transition-transform duration-200 group-hover:scale-110" />
                        <span className="text-sm font-medium text-slate-400 transition-colors group-hover:text-accent-500">{t.name}</span>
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
        <section id="providers" className="scroll-mt-24 bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_18%,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_82%,transparent)] pt-12 pb-20">
          <Container>
            <Reveal dir="zoom" delay={250}>
              <div className="mx-auto max-w-2xl text-center">
                <h2 className="mt-4 text-2xl font-[425] text-white md:text-3xl">
                  Providers we support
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
