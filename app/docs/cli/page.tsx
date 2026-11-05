import { pageMeta } from "@/lib/seo";
import { CodeBlock } from "@/components/CodeBlock";
import cli from "@/data/cli.json";

export const metadata = pageMeta(
  "CLI Reference – connect, show & Server Commands",
  "Reference for the keyrouter CLI: connect providers, manage routing, run the local gateway.",
  "/docs/cli/",
);

const GROUPS = cli.groups as { title: string; commands: { cmd: string; desc: string }[] }[];

export default function CliPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">CLI reference</h1>
      <p className="mt-4 text-lg text-slate-400">
        The global <code className="font-mono text-accent-300">keyrouter</code> command is your entry point.
      </p>

      {GROUPS.map((g) => (
        <section key={g.title} className="mt-10">
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <span className="material-symbols-outlined text-[20px] leading-none text-accent-300">terminal</span>
            {g.title}
          </h2>
          <div className="mt-4 space-y-4">
            {g.commands.map((c) => (
              <CodeBlock key={c.cmd} code={c.cmd} lang="bash" title={c.desc} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
