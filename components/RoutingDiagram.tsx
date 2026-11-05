import { Fragment } from "react";
import { Card } from "./ui";

const TOOLS = [
  { name: "Claude Code", img: "/providers/anthropic.png" },
  { name: "Codex", img: "/providers/codex.png" },
  { name: "Gemini CLI", img: "/providers/gemini.png" },
  { name: "Copilot CLI", img: "/providers/copilot.png" },
];

const TIERS = [
  { n: 1, label: "Subscription", hint: "Claude, Codex, Gemini", active: true },
  { n: 2, label: "Cheap", hint: "GLM, MiniMax", active: false },
  { n: 3, label: "Free", hint: "Kiro, OpenCode Free", active: false },
];

export function RoutingDiagram() {
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.25fr] lg:items-stretch">
      {/* tool column */}
      <Card className="flex flex-col p-5 md:p-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-[15px] font-semibold text-white">Your CLI tools</h3>
          <span className="flex items-center gap-1.5 text-xs text-slate-500">
            <span className="size-1.5 rounded-full bg-green-400" /> 4 live
          </span>
        </div>
        <ul className="mt-4 divide-y divide-line">
          {TOOLS.map((t) => (
            <li key={t.name} className="flex items-center gap-3 py-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={t.img} alt="" width={22} height={22} loading="lazy" className="h-[22px] w-[22px] shrink-0 rounded object-contain" />
              <span className="kr-display text-sm text-slate-300">{t.name}</span>
              <span className="ml-auto text-xs text-slate-600">connected</span>
            </li>
          ))}
        </ul>
        <div className="mt-auto rounded-lg border border-line bg-ink-950 px-3 py-2.5 font-mono text-xs text-accent-300">
          <span className="text-slate-500">$ </span>keyrouter connect --all
        </div>
      </Card>

      {/* hub + order */}
      <div className="flex flex-col gap-5">
        <div className="overflow-hidden rounded-2xl border border-line bg-ink-900">
          <div className="flex items-center gap-2 border-b border-line bg-ink-800/60 px-4 py-2.5">
            <span className="size-2.5 rounded-full bg-red-400/70" />
            <span className="size-2.5 rounded-full bg-amber-400/70" />
            <span className="size-2.5 rounded-full bg-green-400/70" />
            <span className="ml-2 font-mono text-xs text-slate-500">keyrouter</span>
            <span className="ml-auto font-mono text-[11px] text-slate-500">v0.5.112</span>
          </div>
          <div className="space-y-1.5 p-4 font-mono text-[13px]">
            <div className="flex items-center gap-2 text-slate-300">
              <span className="text-accent-400">▶</span> POST /v1/chat/completions
            </div>
            <div className="pl-5 text-slate-500">→ tier 1 · claude-sonnet-4-5 (quota 63%)</div>
            <div className="pl-5 text-slate-500">→ tokens compressed −32% via RTK</div>
            <div className="mt-1.5 flex items-center gap-2 text-green-400/90">
              <span className="size-1.5 rounded-full bg-green-400" /> 200 OK · $0.0042
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-ink-900/40 p-5 md:p-6">
          <h3 className="font-display text-[15px] font-semibold text-white">Fallback order</h3>
          <div className="mt-3 flex items-center gap-3">
            {TIERS.map((t, i) => (
              <Fragment key={t.n}>
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className={`grid size-6 shrink-0 place-items-center rounded-full font-mono text-[12px] font-semibold ${
                      t.active ? "bg-accent-500 text-ink-950" : "bg-ink-700 text-slate-400"
                    }`}
                  >
                    {t.n}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-medium text-slate-200">{t.label}</span>
                      {t.active && (
                        <span className="rounded-full bg-accent-500/15 px-2 py-0.5 text-[11px] font-medium text-accent-300">
                          in use
                        </span>
                      )}
                    </div>
                    <div className="truncate text-xs text-slate-500">{t.hint}</div>
                  </div>
                </div>
                {i < TIERS.length - 1 && (
                  <div className="h-px w-6 shrink-0 border-t border-dashed border-slate-600" />
                )}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
