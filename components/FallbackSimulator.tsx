"use client";

import { useState } from "react";

type Tier = { id: string; name: string; quota: number; color: string };

const TIERS: Tier[] = [
  { id: "sub", name: "Tier 1 · Subscription", quota: 5, color: "bg-accent-400" },
  { id: "cheap", name: "Tier 2 · Cheap", quota: 5, color: "bg-slate-400" },
  { id: "free", name: "Tier 3 · Free", quota: Infinity, color: "bg-slate-600" },
];

export function FallbackSimulator() {
  const [remaining, setRemaining] = useState<Record<string, number>>({
    sub: 5,
    cheap: 5,
    free: Infinity,
  });
  const [log, setLog] = useState<string[]>(["Awaiting first request…"]);
  const [total, setTotal] = useState(0);

  const send = () => {
    let tier = "free";
    if ((remaining.sub ?? 0) > 0) tier = "sub";
    else if ((remaining.cheap ?? 0) > 0) tier = "cheap";
    const next = { ...remaining };
    next[tier] = (next[tier] ?? 0) - 1;
    setRemaining(next);
    setTotal((t) => t + 1);
    const tierName = TIERS.find((t) => t.id === tier)!.name;
    const note =
      tier === "sub"
        ? "used first while quota lasts"
        : tier === "cheap"
          ? "subscription quota out, fell back"
          : "cheap exhausted, free tier keeps you going";
    setLog((l) => [`Request #${total + 1} → ${tierName} (${note})`, ...l].slice(0, 6));
  };

  const reset = () => {
    setRemaining({ sub: 5, cheap: 5, free: Infinity });
    setTotal(0);
    setLog(["Awaiting first request…"]);
  };

  return (
    <div className="rounded-2xl border border-line bg-ink-900/60 p-5">
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-slate-200">Fallback simulator</p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={send}
            className="rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
          >
            Send request ({total})
          </button>
          <button
            type="button"
            onClick={reset}
            className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:border-accent-500/40"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {TIERS.map((t) => {
          const left = remaining[t.id] ?? 0;
          const pct = t.quota === Infinity ? -1 : Math.round((left / t.quota) * 100);
          return (
            <div key={t.id} className="rounded-xl border border-line bg-ink-800/50 p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-2 text-sm text-slate-300">
                  <span className={`h-2 w-2 rounded-full ${t.color}`} />
                  {t.name}
                </span>
                <span className="text-xs text-slate-500">
                  {t.quota === Infinity ? "unlimited" : `${left} / ${t.quota} left`}
                </span>
              </div>
              {t.quota !== Infinity && (
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-ink-700">
                  <div
                    className={`h-full rounded-full ${t.color} transition-all duration-300`}
                    style={{ width: `${Math.max(0, pct)}%` }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-4 rounded-lg border border-line bg-ink-950/60 p-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Request log</p>
        <ul data-testid="fallback-log" className="mt-2 space-y-1 font-mono text-xs text-slate-400">
          {log.map((l, i) => (
            <li key={i} className={i === 0 ? "text-accent-300" : ""}>
              {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
