import Link from "next/link";
import { Logo } from "./Logo";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/#providers", label: "Providers" },
      { href: "/compare", label: "Compare" },
    ],
  },
  {
    title: "Documentation",
    links: [
      { href: "/docs/quick-start", label: "Quick start" },
      { href: "/docs/installation", label: "Installation" },
      { href: "/docs/connect-provider", label: "Connect a provider" },
      { href: "/docs/security", label: "Security" },
    ],
  },
  {
    title: "Project",
    links: [
      { href: "/about", label: "About" },
      { href: "/legal", label: "Legal" },
      { href: "https://github.com/keyzakyy-dev/keyrouter", label: "GitHub" },
    ],
  },
];

const BADGES = [
  { dot: "bg-green-400", label: "self-hosted" },
  { dot: "bg-accent-400", label: "MIT licensed" },
  { dot: "bg-slate-500", label: "no cloud lock-in" },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line bg-ink-900/40">
      <div className="mx-auto max-w-[80rem] px-5 py-14">
        <div className="grid gap-12 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <Logo showVersion={false} showBox={false} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              One endpoint. Every AI you already pay for. Zero wasted tokens.
            </p>
            <a
              href="https://github.com/keyzakyy-dev/keyrouter"
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-ink-950/60 px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-accent-500/40 hover:text-accent-300"
            >
              <span className="material-symbols-outlined text-[16px] leading-none">code</span>
              View source on GitHub
              <span className="material-symbols-outlined text-[14px] leading-none text-slate-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent-300">
                arrow_outward
              </span>
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {BADGES.map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-950/60 px-2.5 py-1 text-[11px] font-medium text-slate-400"
                >
                  <span className={`size-1.5 rounded-full ${b.dot}`} />
                  {b.label}
                </span>
              ))}
            </div>
          </div>
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {c.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-accent-300"
                    >
                      {l.label}
                      <span className="material-symbols-outlined text-[13px] leading-none text-slate-600 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100">
                        arrow_forward
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <p className="max-w-2xl text-xs leading-relaxed text-slate-500">
              Derivative of{" "}
              <a
                href="https://github.com/decolua/9router"
                className="text-slate-400 underline decoration-line underline-offset-2 transition-colors hover:text-accent-300"
              >
                9Router
              </a>{" "}
              (decolua), MIT licensed. Token-saving ideas build on{" "}
              <a href="https://github.com/rtk-ai/rtk" className="text-slate-400 underline underline-offset-2 transition-colors hover:text-accent-300">RTK</a>{" "}
              and{" "}
              <a href="https://github.com/router-for-me/CLIProxyAPI" className="text-slate-400 underline underline-offset-2 transition-colors hover:text-accent-300">CLIProxyAPI</a>.
            </p>
            <p className="shrink-0 text-xs text-slate-600">
              © {new Date().getFullYear()} KeyRouter
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
