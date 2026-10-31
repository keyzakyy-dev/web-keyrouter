import { parseChangelog } from "@/lib/changelog";

export function VersionSelect() {
  const entries = parseChangelog();
  const current = entries[0]?.version ?? "v?";
  const others = entries.slice(0, 6);

  return (
    <div className="flex items-center gap-2">
      <span className="hidden text-xs text-slate-500 sm:inline">Docs for</span>
      <details className="group relative">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-line bg-ink-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-accent-500/40">
          <span className="font-mono text-accent-300">{current}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500 transition-transform group-open:rotate-180">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </summary>
        <div className="absolute right-0 z-50 mt-2 w-44 overflow-hidden rounded-xl border border-line bg-ink-900 shadow-2xl">
          <p className="border-b border-line px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Recent versions
          </p>
          <ul>
            {others.map((e) => (
              <li key={e.version}>
                <a
                  href="/changelog"
                  className="flex items-baseline justify-between px-4 py-2 text-sm text-slate-300 transition-colors hover:bg-ink-800 hover:text-accent-300"
                >
                  <span className="font-mono text-[13px]">{e.version}</span>
                  <span className="text-[11px] text-slate-500">{e.date}</span>
                </a>
              </li>
            ))}
            <li>
              <a
                href="/changelog"
                className="block border-t border-line px-4 py-2 text-xs text-accent-300 hover:bg-ink-800"
              >
                Full changelog →
              </a>
            </li>
          </ul>
        </div>
      </details>
    </div>
  );
}
