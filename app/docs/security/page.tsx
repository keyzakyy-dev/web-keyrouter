import { pageMeta } from "@/lib/seo";
import { Database, Rocket } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = pageMeta(
  "Security & Hardening Guide",
  "How KeyRouter handles secrets, encryption, prompt injection controls and access control.",
  "/docs/security/",
);

export default function SecurityPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Security</h1>
      <p className="mt-4 text-lg text-slate-400">
        KeyRouter is self-hosted, that puts the security responsibility on you. Make these
        three changes before doing anything else.
      </p>

      <div className="mt-8 rounded-2xl border border-red-400/30 bg-red-400/5 p-6">
        <h2 className="text-base font-semibold text-red-200">Before you go beyond localhost</h2>
        <ul className="mt-3 space-y-3 text-sm text-slate-300">
          <li className="flex gap-3">
            <span className="text-red-300">1.</span>
            <span><strong>Change the initial password.</strong> The default password (if not already changed) is a known value. Change it at first login.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-red-300">2.</span>
            <span><strong>Set a strong JWT_SECRET.</strong> Use a long random value from a password manager.</span>
          </li>
          <li className="flex gap-3">
            <span className="text-red-300">3.</span>
            <span><strong>Don't expose the port to the public internet</strong> without a reverse proxy, TLS, and auth in front of it.</span>
          </li>
        </ul>
      </div>

      <div className="mt-10 space-y-10">
        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <Database size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            Required environment variables
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            For production, at minimum set these in your environment or <code className="font-mono text-accent-300">.env</code>:
          </p>
          <div className="mt-4">
            <CodeBlock
              code={`JWT_SECRET=change-me-to-a-long-random-secret
INITIAL_PASSWORD=change-me
DATA_DIR=/var/lib/keyrouter`}
              lang="bash"
              title=".env (required)"
            />
          </div>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <Rocket size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            Deployment recommendations
          </h2>
          <ul className="mt-3 space-y-3 text-slate-400">
            <li className="flex gap-3">
              <span className="text-accent-400">•</span>
              <span>Run behind a reverse proxy (Caddy, Nginx) that terminates TLS.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-400">•</span>
              <span>Use a network policy to allow only your team's IPs, or put it on a VPN.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-400">•</span>
              <span>Set per-key limits (token budgets and request rates) before sharing a key.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-400">•</span>
              <span>Keep the data volume (<code className="font-mono text-slate-300">DATA_DIR</code>) backed up, it holds your config, keys and logs.</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
