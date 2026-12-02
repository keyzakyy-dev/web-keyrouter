import { pageMeta } from "@/lib/seo";
import { CircleCheck, Link, Link2 } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = pageMeta(
  "Connect a Provider – Claude, Gemini, Kimi, GLM & More",
  "How to connect Anthropic, OpenAI, Gemini, Cursor and more providers to KeyRouter.",
  "/docs/connect-provider/",
);

export default function ConnectProviderPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Connect a provider</h1>
      <p className="mt-4 text-lg text-slate-400">
        Add providers on the dashboard, then point your tools at KeyRouter.
      </p>

      <div className="mt-10 space-y-12">
        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <Link2 size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            Add a provider
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            In the dashboard, go to <strong className="text-slate-200">Providers</strong>. Start with a
            free provider so you can try everything immediately:
          </p>
          <ul className="mt-4 space-y-3 text-slate-400">
            <li className="flex gap-3">
              <span className="text-accent-400">•</span>
              <span><strong className="text-slate-200">Kiro AI</strong>, free Claude access, quick signup.</span>
            </li>
            <li className="flex gap-3">
              <span className="text-accent-400">•</span>
              <span><strong className="text-slate-200">OpenCode Free</strong>, no login required.</span>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Then add the paid providers you already subscribe to (Anthropic Claude, OpenAI
            Codex, Google Gemini, GitHub Copilot, and many more). KeyRouter uses these first,
            then falls back to cheaper and free tiers.
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <Link size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            Point a tool at KeyRouter
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            Every tool that speaks the OpenAI or Claude API works out of the box. Use the
            endpoint and key from your dashboard:
          </p>
          <div className="mt-4">
            <CodeBlock
              code={`Endpoint : http://localhost:20131/v1
API Key  : [copy from dashboard]
Model     : kr/claude-sonnet-4.5`}
              lang="text"
              title="Claude Code / Codex / Cursor / Cline settings"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Model IDs use the <code className="font-mono text-accent-300">kr/</code> prefix. The router
            maps them to the best available provider and tier.
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <CircleCheck size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            Verify
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            Send a test request. You should see it appear in the dashboard's live request
            log, including which provider served it and how many tokens were used.
          </p>
        </section>
      </div>
    </div>
  );
}
