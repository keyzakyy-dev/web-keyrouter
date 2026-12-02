import Link from "next/link";
import {
  ArrowUpRight,
  Container as ContainerIcon,
  Package,
  Tag,
  Terminal,
} from "lucide-react";
import { Logo } from "./Logo";
import { CopyButton } from "./CopyButton";
import { KEYROUTER_VERSION } from "@/lib/version";

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/features" },
      { label: "Compare", href: "/compare" },
      { label: "Providers", href: "/#providers" },
      { label: "Changelog", href: "/changelog" },
      { label: "About", href: "/about" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Quick start", href: "/docs/quick-start" },
      { label: "Installation", href: "/docs/installation" },
      { label: "Connect a provider", href: "/docs/connect-provider" },
      { label: "Team mode", href: "/docs/team-mode" },
      { label: "CLI reference", href: "/docs/cli" },
      { label: "Environment variables", href: "/docs/environment-variables" },
    ],
  },
];

const RESOURCES = [
  {
    label: "GitHub",
    href: "https://github.com/keyzakyy-dev/keyrouter",
    icon: <GithubIcon width={14} height={14} className="shrink-0 opacity-70" />,
  },
  {
    label: "Releases",
    href: "https://github.com/keyzakyy-dev/keyrouter/releases",
    icon: <Tag size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-70" />,
  },
  {
    label: "Docker Hub",
    href: "https://hub.docker.com/r/keyzakyy/keyrouter",
    icon: <ContainerIcon size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-70" />,
  },
  {
    label: "npm package",
    href: "https://www.npmjs.com/package/keyrouter",
    icon: <Package size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 opacity-70" />,
  },
];

const INSTALL_CMD = "npx keyrouter";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-line/60 bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_18%,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_82%,transparent)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/2 h-72 w-2/3 -translate-x-1/2 rounded-full bg-accent-500/[0.05] blur-3xl"
      />

      <div className="relative mx-auto max-w-[80rem] px-5">
        <div className="grid gap-12 py-14 lg:grid-cols-12 lg:gap-10 lg:py-16">
          {/* Brand */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Logo showVersion={false} boxSize={11} />
              <span className="kr-display text-xl font-semibold tracking-tight text-white">
                KeyRouter
              </span>
              <span className="rounded-full border border-line/70 bg-ink-950/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                {KEYROUTER_VERSION}
              </span>
            </div>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-slate-400">
              One endpoint for every AI you already pay for. Subscription first, then cheap,
              then free, with the wasted tokens squeezed out.
            </p>

            <div className="mt-6 flex max-w-sm items-center gap-2 rounded-xl border border-line/70 bg-ink-950/60 py-1.5 pl-3.5 pr-1.5 backdrop-blur-md">
              <Terminal size={14} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-slate-500" />
              <code className="flex-1 truncate font-mono text-[13px] text-slate-300">
                {INSTALL_CMD}
              </code>
              <CopyButton text={INSTALL_CMD} label="Copy install command" />
            </div>

            <a
              href="https://github.com/keyzakyy-dev/keyrouter"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-line/60 bg-ink-950/60 px-4 py-2 text-sm font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
            >
              <GithubIcon width={15} height={15} className="shrink-0" />
              Star on GitHub
              <ArrowUpRight size={14} strokeWidth={2} aria-hidden="true" className="opacity-70" />
            </a>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {col.title}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="rounded text-sm text-slate-400 transition-colors hover:text-accent-300"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}

            <nav aria-label="Resources">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Resources
              </h2>
              <ul className="mt-4 space-y-2.5">
                {RESOURCES.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded text-sm text-slate-400 transition-colors hover:text-accent-300"
                    >
                      {l.icon}
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-line/60 py-7">
          <p className="max-w-3xl text-xs leading-relaxed text-slate-500">
            KeyRouter is a derivative of{" "}
            <a
              href="https://github.com/decolua/9router"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded underline decoration-line underline-offset-2 transition-colors hover:text-accent-300"
            >
              9Router
            </a>{" "}
            (decolua), with ideas from{" "}
            <a
              href="https://github.com/giienew/9router-pro"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded underline decoration-line underline-offset-2 transition-colors hover:text-accent-300"
            >
              9Router Pro
            </a>{" "}
            (Gienetic), MIT licensed. Token-saving ideas build on{" "}
            <a
              href="https://github.com/rtk-ai/rtk"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded underline decoration-line underline-offset-2 transition-colors hover:text-accent-300"
            >
              RTK
            </a>{" "}
            and{" "}
            <a
              href="https://github.com/router-for-me/CLIProxyAPI"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded underline decoration-line underline-offset-2 transition-colors hover:text-accent-300"
            >
              CLIProxyAPI
            </a>
            .
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line/60 bg-ink-950/60 px-2.5 py-1 text-[11px] text-slate-400 backdrop-blur-md">
                <span className="size-1.5 rounded-full bg-accent-500" />
                Self-hosted
              </span>
              <Link
                href="/legal"
                className="rounded-full border border-line/60 bg-ink-950/60 px-2.5 py-1 text-[11px] text-slate-400 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
              >
                MIT licensed
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} KeyRouter. Built for people who hate wasted tokens.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
