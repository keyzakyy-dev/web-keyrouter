import { pageMeta } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui";
import { CodeBlock } from "@/components/CodeBlock";
import { ToolConfigurator } from "@/components/ToolConfigurator";

export const metadata = pageMeta(
  "Quick Start – Run KeyRouter in 5 Minutes",
  "Get started with KeyRouter in minutes: install, open the dashboard, connect a provider and route traffic.",
  "/docs/quick-start/",
);

type Step = {
  title: string;
  body: string;
  code?: string | null;
  codeTitle?: string;
  code2?: string;
  code2Title?: string;
  configurator?: boolean;
};

const STEPS: Step[] = [
  {
    title: "1. Install",
    body: "Run the CLI directly, or install it globally.",
    code: `npx keyrouter`,
    codeTitle: "Option A , run directly",
    code2: `npm install -g keyrouter
keyrouter`,
    code2Title: "Option B , install global",
  },
  {
    title: "2. Open the dashboard",
    body: "KeyRouter opens the dashboard in your browser at http://localhost:20131. Log in with the password you set (or the initial password, and change it immediately , see Security).",
    code: null,
  },
  {
    title: "3. Connect a free provider",
    body: "Go to Providers, then connect a free provider , Kiro AI (free Claude) or OpenCode Free (no login). This lets you try everything right away without paying anything.",
    code: null,
  },
  {
    title: "4. Point your tool at KeyRouter",
    body: "Choose your tool below to see its configuration. Use the endpoint, the API key from the dashboard, and the model ID shown.",
    code: null,
    configurator: true,
  },
  {
    title: "5. Send a test request",
    body: "Ask your tool something , anything. You should see the request appear in the dashboard's live log with which provider served it. That's it.",
    code: null,
  },
];

export default function QuickStartPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Quick start</h1>
      <p className="mt-4 text-lg text-slate-400">
        Get from zero to a routed request in under five minutes.
      </p>

      <div className="mt-10 space-y-10">
        {STEPS.map((s) => (
          <section key={s.title}>
            <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
              <ArrowRight size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
              {s.title}
            </h2>
            <p className="mt-2 leading-relaxed text-slate-400">{s.body}</p>
            {s.code && (
              <div className="mt-4 space-y-3">
                <CodeBlock code={s.code} lang={s.codeTitle?.startsWith("Option") ? "bash" : "text"} title={s.codeTitle} />
                {s.code2 && <CodeBlock code={s.code2} lang="bash" title={s.code2Title} />}
              </div>
            )}
            {s.configurator && (
              <div className="mt-4">
                <ToolConfigurator />
              </div>
            )}
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-accent-500/30 bg-accent-500/5 p-6">
        <h2 className="text-base font-semibold text-white">Important on first run</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          Change the initial password immediately, and set a strong <code className="font-mono text-accent-300">JWT_SECRET</code>{" "}
          before exposing KeyRouter beyond localhost.{" "}
          <a href="/docs/security" className="text-accent-300 underline underline-offset-2">Read the security guide</a>.
        </p>
      </div>
    </div>
  );
}
