"use client";

import providers from "@/data/providers.json";

const SHORT_NAMES: Record<string, string> = {
  "Zai GLM Coding": "GLM Coding",
  "Zai GLM": "GLM",
  "MiniMax Code (Global)": "MiniMax",
  "MiniMax Code": "MiniMax",
  "xAI (Grok)": "xAI",
};

const shorten = (name: string) => SHORT_NAMES[name] ?? name;

export function BrandMarquee() {
  const items = providers.tiers.flatMap((t) =>
    t.providers.filter((p) => p.image).map((p) => ({
      name: shorten(p.name),
      img: `/providers/${p.image}.png`,
    }))
  );

  // Duplicate list for a seamless CSS loop.
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center gap-12 pr-12" aria-hidden={key === "b"}>
      {items.map((it, i) => (
        <span key={`${it.name}-${i}-${key}`} className="flex items-center gap-2.5 whitespace-nowrap font-display text-lg font-medium tracking-tight text-slate-400">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={it.img} alt="" width={24} height={24} loading="lazy" className="h-6 w-6 rounded object-contain" />
          {it.name}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee overflow-hidden">
      <div className="marquee-track flex w-max">
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
