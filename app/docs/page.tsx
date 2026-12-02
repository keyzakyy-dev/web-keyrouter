import { pageMeta } from "@/lib/seo";
import Link from "next/link";
import {
  CircleHelp,
  Database,
  Download,
  ExternalLink,
  Library,
  Link2,
  Rocket,
  Shield,
  Terminal,
  Users,
  Zap,
} from "lucide-react";
import { Card } from "@/components/ui";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = pageMeta(
  "Documentation – Install, Configure & Deploy",
  "KeyRouter documentation: getting started, installation, provider setup, CLI reference, security, and links to the full repo docs.",
  "/docs/",
);

const GROUPS = [
  {
    title: "Getting started",
    icon: Rocket,
    links: [
      { href: "/docs/quick-start", label: "Quick start", desc: "From zero to a routed request in under five minutes.", icon: Zap },
      { href: "/docs/installation", label: "Installation", desc: "npm CLI, Docker, or from source.", icon: Download },
      { href: "/docs/connect-provider", label: "Connect a provider", desc: "Add a provider and point your tool at KeyRouter.", icon: Link2 },
    ],
  },
  {
    title: "Guides",
    icon: Library,
    links: [
      { href: "/docs/team-mode", label: "Team mode (connect)", desc: "Wire up your whole team's tools in one command.", icon: Users },
      { href: "/docs/security", label: "Security", desc: "Password, secrets, and exposure guidelines.", icon: Shield },
    ],
  },
  {
    title: "Reference",
    icon: Terminal,
    links: [
      { href: "/docs/cli", label: "CLI reference", desc: "Every keyrouter command and flag.", icon: Terminal },
      { href: "/docs/environment-variables", label: "Environment variables", desc: "The full configuration surface.", icon: Database },
      { href: "/docs/faq", label: "FAQ", desc: "Common questions and answers.", icon: CircleHelp },
    ],
  },
];

const REPO_DOCS = [
  {
    href: "https://github.com/keyzakyy-dev/keyrouter/tree/master/gitbook/content/en/features",
    label: "Features",
    desc: "Combos, quota tracking, and smart routing.",
  },
  {
    href: "https://github.com/keyzakyy-dev/keyrouter/tree/master/gitbook/content/en/providers",
    label: "Providers",
    desc: "Subscription, cheap, and free provider guides.",
  },
  {
    href: "https://github.com/keyzakyy-dev/keyrouter/tree/master/gitbook/content/en/integration",
    label: "Tool integration",
    desc: "Claude Code, Codex, Cline, Cursor, Roo, Continue and more.",
  },
  {
    href: "https://github.com/keyzakyy-dev/keyrouter/tree/master/gitbook/content/en/deployment",
    label: "Deployment",
    desc: "Localhost and cloud deployment guides.",
  },
  {
    href: "https://github.com/keyzakyy-dev/keyrouter/blob/master/gitbook/content/en/troubleshooting.md",
    label: "Troubleshooting",
    desc: "Common issues and fixes.",
  },
  {
    href: "https://github.com/keyzakyy-dev/keyrouter/blob/master/gitbook/content/en/faq.md",
    label: "Full FAQ",
    desc: "The complete FAQ from the repo.",
  },
];

export default function DocsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Documentation</h1>
      <p className="mt-4 text-lg text-slate-400">
        Everything you need to install, configure, and secure your KeyRouter instance.
      </p>

      <div className="mt-10 space-y-12">
        {GROUPS.map((g) => (
          <section key={g.title}>
            <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
              <g.icon size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
              {g.title}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {g.links.map((s) => (
                <Link key={s.href} href={s.href}>
                  <Card className="h-full p-5 transition-colors hover:border-accent-500/40">
                    <div className="flex items-center gap-2.5">
                      <s.icon size={18} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
                      <h3 className="text-base font-semibold text-white">{s.label}</h3>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-400">{s.desc}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-14">
        <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
          <Library size={20} strokeWidth={1.75} aria-hidden="true" className="text-accent-300" />
          More from the repo
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          Topics not yet published as standalone pages on this site live in the repository's
          docs. They are kept current with the source.
        </p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {REPO_DOCS.map((d) => (
            <li key={d.href}>
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-line bg-ink-900/60 p-4 transition-colors hover:border-accent-500/40"
              >
                <span className="flex items-center gap-2 text-sm font-semibold text-white">
                  {d.label}
                  <ExternalLink size={16} strokeWidth={1.75} aria-hidden="true" className="text-slate-500" />
                </span>
                <span className="mt-1 block text-sm text-slate-400">{d.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
          <Terminal size={20} strokeWidth={1.75} aria-hidden="true" className="text-accent-300" />
          First commands
        </h2>
        <div className="mt-4 space-y-4">
          <CodeBlock
            code={`npx keyrouter`}
            lang="bash"
            title="Start the dashboard"
          />
          <CodeBlock
            code={`npx keyrouter connect http://<server>:20131 --tools claude,codex`}
            lang="bash"
            title="Connect team tools"
          />
        </div>
      </div>
    </div>
  );
}
