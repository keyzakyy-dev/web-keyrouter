import Link from "next/link";
import { Card } from "@/components/ui";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = {
  title: "Documentation",
  description:
    "KeyRouter documentation: getting started, installation, provider setup, CLI reference, security, and links to the full repo docs.",
  alternates: { canonical: "https://router.keyzakyy.com/docs/" },
};

const GROUPS = [
  {
    title: "Getting started",
    icon: "rocket_launch",
    links: [
      { href: "/docs/quick-start", label: "Quick start", desc: "From zero to a routed request in under five minutes.", icon: "bolt" },
      { href: "/docs/installation", label: "Installation", desc: "npm CLI, Docker, or from source.", icon: "download" },
      { href: "/docs/connect-provider", label: "Connect a provider", desc: "Add a provider and point your tool at KeyRouter.", icon: "link" },
    ],
  },
  {
    title: "Guides",
    icon: "menu_book",
    links: [
      { href: "/docs/team-mode", label: "Team mode (connect)", desc: "Wire up your whole team's tools in one command.", icon: "groups" },
      { href: "/docs/security", label: "Security", desc: "Password, secrets, and exposure guidelines.", icon: "shield" },
    ],
  },
  {
    title: "Reference",
    icon: "terminal",
    links: [
      { href: "/docs/cli", label: "CLI reference", desc: "Every keyrouter command and flag.", icon: "terminal" },
      { href: "/docs/environment-variables", label: "Environment variables", desc: "The full configuration surface.", icon: "data_object" },
      { href: "/docs/faq", label: "FAQ", desc: "Common questions and answers.", icon: "help" },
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
              <span className="material-symbols-outlined text-[20px] leading-none text-accent-300">{g.icon}</span>
              {g.title}
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {g.links.map((s) => (
                <Link key={s.href} href={s.href}>
                  <Card className="h-full p-5 transition-colors hover:border-accent-500/40">
                    <div className="flex items-center gap-2.5">
                      <span className="material-symbols-outlined text-[18px] leading-none text-accent-300">{s.icon}</span>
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
          <span className="material-symbols-outlined text-[20px] leading-none text-accent-300">library_books</span>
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
                  <span className="material-symbols-outlined text-[16px] leading-none text-slate-500">open_in_new</span>
                </span>
                <span className="mt-1 block text-sm text-slate-400">{d.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-14">
        <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
          <span className="material-symbols-outlined text-[20px] leading-none text-accent-300">terminal</span>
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
