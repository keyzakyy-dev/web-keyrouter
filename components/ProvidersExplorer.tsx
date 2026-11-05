"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import providers from "@/data/providers.json";
import { Card } from "./ui";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

type TierId = "all" | "subscription" | "cheap" | "free";

const TIER_FILTERS: { id: TierId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "subscription", label: "Subscription" },
  { id: "cheap", label: "Cheap" },
  { id: "free", label: "Free" },
];

export function ProvidersExplorer() {
  const [tier, setTier] = useState<TierId>("all");
  const [q, setQ] = useState("");

  const groups = useMemo(() => {
    const query = q.trim().toLowerCase();
    return providers.tiers
      .filter((t) => tier === "all" || t.id === tier)
      .map((t) => ({
        tier: t,
        providers: t.providers.filter(
          (p) =>
            !query ||
            p.name.toLowerCase().includes(query) ||
            p.models.toLowerCase().includes(query) ||
            p.note.toLowerCase().includes(query)
        ),
      }))
      .filter((g) => g.providers.length > 0);
  }, [tier, q]);

  return (
    <div>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {TIER_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setTier(f.id)}
              aria-pressed={tier === f.id}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                tier === f.id
                  ? "border-accent-500/60 bg-ink-800 text-accent-300"
                  : "border-line text-slate-400 hover:text-slate-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search providers or models…"
          aria-label="Search providers"
          className="w-full rounded-lg border border-line bg-ink-900 px-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:border-accent-500/50 focus:outline-none md:w-72"
        />
      </div>

      <div className="mt-10 space-y-12">
        {groups.map((g) => (
          <section key={g.tier.id}>
            <h2 className="flex items-center gap-3 text-lg font-semibold text-white">
              <span
                className={`h-2 w-2 rounded-full ${
                  g.tier.id === "subscription"
                    ? "bg-accent-400"
                    : g.tier.id === "cheap"
                      ? "bg-slate-400"
                      : "bg-slate-600"
                }`}
              />
              {g.tier.name}
              <span className="text-xs font-normal text-slate-500">tier {g.tier.order}</span>
            </h2>
            <p className="mt-2 text-sm text-slate-500">{g.tier.blurb}</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {g.providers.map((p) => (
                <Card key={p.name} className="p-5">
                  <div className="flex items-center gap-3">
                    {p.image && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={`/providers/${p.image}.png`}
                        alt=""
                        width={28}
                        height={28}
                        loading="lazy"
                        className="h-7 w-7 shrink-0 rounded-md object-contain"
                      />
                    )}
                    <h3 className="text-[15px] font-semibold text-white">
                      <Link href={`/providers/${slugify(p.name)}`} className="hover:text-accent-300">
                        {p.name}
                      </Link>
                    </h3>
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    <div>
                      <dt className="text-xs text-slate-500">Auth</dt>
                      <dd className="text-slate-300">{p.auth}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Models</dt>
                      <dd className="text-slate-300">{p.models}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Note</dt>
                      <dd className="text-slate-400">{p.note}</dd>
                    </div>
                  </dl>
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-12 text-sm text-slate-500">
        Provider catalog is a structured data file in the website repo, contributors can keep
        it up to date easily. 40+ providers and 100+ models are supported by the router.
      </p>
    </div>
  );
}
