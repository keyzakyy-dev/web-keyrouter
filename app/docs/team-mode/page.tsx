import { pageMeta } from "@/lib/seo";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = pageMeta(
  "Team Mode – Share One KeyRouter With Your Team",
  "Share KeyRouter with your team: organization rules, quotas and per-key limits.",
  "/docs/team-mode/",
);

export default function TeamModePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Team mode</h1>
      <p className="mt-4 text-lg text-slate-400">
        Point every tool on your team at a shared KeyRouter server in one command.
      </p>

      <p className="mt-6 leading-relaxed text-slate-400">
        Already have KeyRouter on a team server? Use the <code className="font-mono text-accent-300">connect</code>{" "}
        command to configure your local CLI tools to talk to it without starting a local server.
      </p>
      <p className="mt-4 leading-relaxed text-slate-400">
        For shared use, narrow each API key to the combos and models you want the holder to reach,
        and expose the server over a reverse proxy, Tailscale, or KeyRouter's remote access tunnel.
        Keys and logs stay in your own data directory.
      </p>

      <div className="mt-6 space-y-3">
        <CodeBlock
          code={`npx keyrouter connect http://<server>:20131`}
          lang="bash"
          title="Pick tools interactively"
        />
        <CodeBlock
          code={`npx keyrouter connect http://<server>:20131 --tools claude,codex`}
          lang="bash"
          title="Choose tools in advance"
        />
      </div>

      <p className="mt-6 leading-relaxed text-slate-400">
        This logs in with the dashboard password, creates an API key named{" "}
        <code className="font-mono text-slate-300">cli-&lt;hostname&gt;</code>, and writes each tool's
        config while backing up the original once as <code className="font-mono text-slate-300">*.bak-keyrouter</code>.
      </p>

      <div className="mt-6">
        <CodeBlock
          code={`npx keyrouter connect --reset --tools claude,codex`}
          lang="bash"
          title="Undo (remove configs)"
        />
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-white">Supported tools</h2>
        <p className="mt-2 leading-relaxed text-slate-400">
          <code className="font-mono text-slate-300">claude</code>,{" "}
          <code className="font-mono text-slate-300">codex</code>,{" "}
          <code className="font-mono text-slate-300">opencode</code>,{" "}
          <code className="font-mono text-slate-300">droid</code>,{" "}
          <code className="font-mono text-slate-300">crush</code>,{" "}
          <code className="font-mono text-slate-300">kilo</code>,{" "}
          <code className="font-mono text-slate-300">cline</code>,{" "}
          <code className="font-mono text-slate-300">pi</code>,{" "}
          <code className="font-mono text-slate-300">omp</code>, or{" "}
          <code className="font-mono text-slate-300">all</code>.
        </p>
      </div>
    </div>
  );
}
