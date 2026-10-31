import Link from "next/link";
import { Card } from "@/components/ui";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = {
  title: "Documentation",
  description:
    "KeyRouter documentation: quick start, installation, provider setup, CLI reference, security, FAQ.",
  alternates: { canonical: "https://router.keyzakyy.com/docs/" },
};

const SECTIONS = [
  {
    href: "/docs/quick-start",
    title: "Quick start",
    desc: "From zero to a routed request in under five minutes.",
    icon: "bolt",
  },
  {
    href: "/docs/installation",
    title: "Installation",
    desc: "npm CLI, Docker, or from source.",
    icon: "download",
  },
  {
    href: "/docs/connect-provider",
    title: "Connect a provider",
    desc: "Add a free provider and point your tool at KeyRouter.",
    icon: "link",
  },
  {
    href: "/docs/team-mode",
    title: "Team mode (connect)",
    desc: "Wire up your whole team's tools in one command.",
    icon: "groups",
  },
  {
    href: "/docs/security",
    title: "Security",
    desc: "Password, secrets, and exposure guidelines.",
    icon: "shield",
  },
  {
    href: "/docs/cli",
    title: "CLI reference",
    desc: "Every keyrouter command and flag.",
    icon: "terminal",
  },
  {
    href: "/docs/environment-variables",
    title: "Environment variables",
    desc: "The full configuration surface.",
    icon: "data_object",
  },
  {
    href: "/docs/faq",
    title: "FAQ",
    desc: "Common questions and answers.",
    icon: "help",
  },
];

export default function DocsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Documentation</h1>
      <p className="mt-4 text-lg text-slate-400">
        Everything you need to install, configure, and secure your KeyRouter instance.
      </p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => (
          <Link key={s.href} href={s.href}>
            <Card className="h-full p-5 transition-colors hover:border-accent-500/40">
              <div className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] leading-none text-accent-300">{s.icon}</span>
                <h2 className="text-base font-semibold text-white">{s.title}</h2>
              </div>
              <p className="mt-1.5 text-sm text-slate-400">{s.desc}</p>
            </Card>
          </Link>
        ))}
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
