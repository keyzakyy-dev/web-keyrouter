"use client";

import { useState } from "react";

export function SavingsCalculator() {
  const [monthly, setMonthly] = useState(100);

  const lo = monthly * 0.2;
  const hi = monthly * 0.4;

  const fmt = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

  return (
    <div className="rounded-2xl border border-line bg-ink-900/60 p-6">
      <p className="text-sm font-medium text-slate-200">What could you save?</p>
      <p className="mt-1 text-xs text-slate-500">Estimate only, actual savings vary by workload.</p>

      <label className="mt-5 block text-sm font-medium text-slate-300" htmlFor="spend">
        Your current AI spend / month
      </label>
      <div className="mt-2 flex items-center gap-3">
        <input
          id="spend"
          type="number"
          min={0}
          value={monthly}
          onChange={(e) => setMonthly(Math.max(0, Number(e.target.value)))}
          className="w-32 rounded-lg border border-line bg-ink-800 px-3 py-2 text-base font-semibold text-white focus:border-accent-500/50 focus:outline-none"
        />
        <span className="text-sm text-slate-400">USD</span>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-ink-800/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Low estimate (20%)</p>
          <p className="mt-1 text-2xl font-bold text-accent-300">{fmt(lo)}</p>
          <p className="text-xs text-slate-500">per month</p>
        </div>
        <div className="rounded-xl border border-line bg-ink-800/50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">High estimate (40%)</p>
          <p className="mt-1 text-2xl font-bold text-accent-400">{fmt(hi)}</p>
          <p className="text-xs text-slate-500">per month</p>
        </div>
      </div>
    </div>
  );
}
