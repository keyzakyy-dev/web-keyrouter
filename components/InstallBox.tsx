"use client";

import { Fragment, useState } from "react";
import { CopyButton } from "./CopyButton";

type InstallTab = "npx" | "npm" | "docker";

const COMMANDS: Record<InstallTab, string> = {
  npx: "npx keyrouter",
  npm: "npm install -g keyrouter",
};

const TABS: InstallTab[] = ["npx", "npm"];

export function InstallBox() {
  const [tab, setTab] = useState<InstallTab>("npx");
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-xl border border-line bg-ink-900">
      {/* terminal titlebar */}
      <div className="flex items-center justify-end border-b border-line bg-ink-800/70 px-4 py-1">
        <div className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-slate-500">
          {TABS.map((t, i) => (
            <Fragment key={t}>
              {i > 0 && <span className="select-none text-slate-700">·</span>}
              <button
                type="button"
                onClick={() => setTab(t)}
                aria-pressed={tab === t}
                className={`rounded px-1.5 py-0.5 transition-colors ${
                  tab === t
                    ? "text-accent-300"
                    : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {t}
              </button>
            </Fragment>
          ))}
        </div>
      </div>

      {/* terminal body */}
      <div className="flex items-center gap-3 px-4 py-0">
        <pre className="scroll-thin flex-1 overflow-x-auto font-mono text-[13px] leading-[1.5] text-slate-200">
          <span className="select-none text-slate-500">➜ ~ </span>
          <span className="text-accent-300">{COMMANDS[tab]}</span>
        </pre>
        <CopyButton text={COMMANDS[tab]} label={`Copy ${tab}`} />
      </div>
    </div>
  );
}
