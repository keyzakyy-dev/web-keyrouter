"use client";

import { useEffect, useRef, useState } from "react";

type PagefindResult = {
  id: string;
  url: string;
  title: string;
  data: () => Promise<{ url?: string; title?: string }>;
};

export function DocsSearch() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [results, setResults] = useState<{ url: string; title: string }[]>([]);
  const [busy, setBusy] = useState(false);
  const pfRef = useRef<{ search: (q: string) => Promise<{ results: PagefindResult[] }> } | null>(null);

  useEffect(() => {
    let alive = true;
    const mod = "/pagefind/pagefind.js";
    import(/* webpackIgnore: true */ mod)
      .then((m) => {
        if (alive) pfRef.current = (m.default ?? m) as typeof pfRef.current;
      })
      .catch(() => { /* index not built */ });
    return () => { alive = false; };
  }, []);

  const run = async (v: string) => {
    setQ(v);
    const pf = pfRef.current;
    if (!v.trim() || !pf) { setResults([]); return; }
    setBusy(true);
    try {
      const r = await pf.search(v);
      const raw = r.results ?? [];
      const enriched = await Promise.all(
        raw.map(async (x) => {
          const d = (await x.data()) as {
            url?: string;
            title?: string;
            meta?: { title?: string };
          };
          const title = d.meta?.title || d.title || x.title || "";
          return { url: x.url ?? d.url ?? "", title };
        })
      );
      setResults(enriched);
      setOpen(enriched.length > 0);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center gap-2 rounded-lg border border-line bg-ink-900 px-3">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-500">
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => run(e.target.value)}
          onFocus={() => results.length && setOpen(true)}
          placeholder="Search docs…"
          aria-label="Search documentation"
          className="w-full bg-transparent py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none"
        />
        {busy && <span className="text-xs text-slate-500">…</span>}
      </div>

      {open && (
        <div data-testid="search-results" className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-line bg-ink-900 shadow-2xl">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-slate-500">No results for “{q}”.</p>
          ) : (
            <ul className="max-h-80 overflow-y-auto scroll-thin">
              {results.map((r) => (
                <li key={r.url}>
                  <a
                    href={r.url}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 text-sm text-slate-300 transition-colors hover:bg-ink-800 hover:text-accent-300"
                  >
                    {r.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
