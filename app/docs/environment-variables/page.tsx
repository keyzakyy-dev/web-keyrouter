import { pageMeta } from "@/lib/seo";
import { CodeBlock } from "@/components/CodeBlock";
import env from "@/data/env-vars.json";

export const metadata = pageMeta(
  "Environment Variables – PORT, JWT_SECRET, DATA_DIR & More",
  "All environment variables for KeyRouter: base URLs, API keys and routing config.",
  "/docs/environment-variables/",
);

const VARS = env.vars as { name: string; required: string; desc: string }[];

export default function EnvVarsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Environment variables</h1>
      <p className="mt-4 text-lg text-slate-400">
        Config surface for a KeyRouter instance. The full list lives in{" "}
        <code className="font-mono text-accent-300">.env.example</code> in the repository.
      </p>

      <div className="mt-8 w-full">
        <CodeBlock
          code={`# Required
${env.baseline}

# Recommended
${env.recommended}`}
          lang="bash"
          title=".env (baseline)"
        />
      </div>

      <div className="mt-10 overflow-x-auto scroll-thin rounded-xl border border-line">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-b border-line">
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Variable</th>
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Required</th>
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Description</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {VARS.map((v) => (
              <tr key={v.name}>
                <td className="px-5 py-3 font-mono text-[13px] text-accent-300">{v.name}</td>
                <td className="px-5 py-3 text-slate-400">{v.required}</td>
                <td className="px-5 py-3 text-slate-400">{v.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8">
        <h2 className="text-lg font-semibold text-white">Where data is stored</h2>
        <ul className="mt-3 space-y-2 text-slate-400">
          <li>macOS / Linux: <code className="font-mono text-slate-300">~/.keyrouter/db/data.sqlite</code></li>
          <li>Windows: <code className="font-mono text-slate-300">%APPDATA%/keyrouter/db/data.sqlite</code></li>
          <li>Docker: <code className="font-mono text-slate-300">/app/data/db/data.sqlite</code> (mount <code className="font-mono text-slate-300">$HOME/.keyrouter</code> to persist)</li>
        </ul>
      </div>
    </div>
  );
}
