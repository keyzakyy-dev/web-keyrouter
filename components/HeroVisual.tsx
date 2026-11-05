"use client";

import { useEffect, useState } from "react";

const PROVIDERS = [
  { name: "claude", img: "/providers/claude.png" },
  { name: "codex", img: "/providers/codex.png" },
  { name: "gemini", img: "/providers/gemini.png" },
  { name: "kiro", img: "/providers/kiro.png" },
  { name: "glm", img: "/providers/glm.png" },
  { name: "anthropic", img: "/providers/anthropic.png" },
];

const N = PROVIDERS.length;
const RX = 35;
const RY = 28;
const PTS = PROVIDERS.map((_, i) => {
  const a = -Math.PI / 2 + (2 * Math.PI * i) / N;
  return { x: 50 + RX * Math.cos(a), y: 50 + RY * Math.sin(a) };
});

export function HeroVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActiveIdx((i) => (i + 1) % N), 4000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-[300px] sm:h-[350px]">
        {/* edges */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {PTS.map((p, i) => {
            const active = i === activeIdx;
            const mx = (50 + p.x) / 2;
            const d = `M 50 50 C ${mx} 50, ${mx} ${p.y}, ${p.x} ${p.y}`;
            return (
              <g key={i}>
                {!active && (
                  <path
                    d={d}
                    fill="none"
                    stroke="currentColor"
                    strokeOpacity={0.16}
                    strokeWidth={1}
                    className="text-slate-600"
                  />
                )}
                {active && (
                  <>
                    <defs>
                      <filter id="kr-topo-electric" x="-40%" y="-40%" width="180%" height="180%">
                        <feTurbulence
                          type="fractalNoise"
                          baseFrequency="0.9"
                          numOctaves="2"
                          seed="2"
                          result="noise"
                        >
                          <animate
                            attributeName="baseFrequency"
                            values="0.8;1.4;0.8"
                            dur="0.25s"
                            repeatCount="indefinite"
                          />
                        </feTurbulence>
                        <feDisplacementMap
                          in="SourceGraphic"
                          in2="noise"
                          scale="3.5"
                          xChannelSelector="R"
                          yChannelSelector="G"
                        />
                      </filter>
                    </defs>
                    {/* outer electric halo */}
                    <path
                      d={d}
                      fill="none"
                      stroke="#22d3ee"
                      strokeWidth={2}
                      strokeOpacity={0.35}
                      strokeLinecap="round"
                      filter="url(#kr-topo-electric)"
                      className="kr-topo-halo"
                    />
                    {/* mid plasma */}
                    <path
                      d={d}
                      fill="none"
                      stroke="#4ade80"
                      strokeWidth={1.2}
                      strokeOpacity={0.85}
                      strokeLinecap="round"
                      filter="url(#kr-topo-electric)"
                      className="kr-topo-plasma"
                    />
                    {/* hot white core */}
                    <path
                      d={d}
                      fill="none"
                      stroke="#fff"
                      strokeWidth={0.6}
                      strokeLinecap="round"
                      className="kr-topo-kame"
                    />
                    {/* energy orbs */}
                    {Array.from({ length: 10 }, (_, k) => (
                      <circle
                        key={k}
                        r={k % 2 === 0 ? 0.6 : 0.35}
                        fill={k % 3 === 0 ? "#fde047" : k % 3 === 1 ? "#67e8f9" : "#fff"}
                        opacity={0.95}
                        style={{ filter: "drop-shadow(0 0 0.8px #22d3ee)" }}
                      >
                        <animateMotion
                          dur={`${0.22 + k * 0.05}s`}
                          repeatCount="indefinite"
                          path={d}
                          begin={`${k * 0.05}s`}
                        />
                      </circle>
                    ))}
                    {/* electric sparks */}
                    {Array.from({ length: 5 }, (_, k) => (
                      <circle key={k} r={0.75} fill="#e0f2fe" opacity={0}>
                        <animate
                          attributeName="opacity"
                          values="0;1;0;0;1;0"
                          dur={`${0.7 + (k % 3) * 0.2}s`}
                          begin={`${k * 0.14}s`}
                          repeatCount="indefinite"
                        />
                        <animateMotion
                          dur={`${0.55 + k * 0.1}s`}
                          repeatCount="indefinite"
                          path={d}
                          begin={`${k * 0.14}s`}
                        />
                      </circle>
                    ))}
                  </>
                )}
              </g>
            );
          })}
        </svg>

        {/* center router node */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="flex items-center gap-1.5 rounded-lg border-2 border-accent-500/50 bg-ink-800 px-3 py-2 shadow-lg shadow-accent-500/10 md:gap-2 md:rounded-xl md:px-4 md:py-2.5">
            <span className="kr-provider-pulse grid size-6 place-items-center rounded-lg bg-accent-500 text-ink-950 md:size-7">
              <span className="material-symbols-outlined text-[14px] leading-none md:text-[16px]">route</span>
            </span>
            <span className="kr-display text-[13px] font-bold text-white md:text-sm">KeyRouter</span>
            <span className="rounded-full bg-accent-500 px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink-950 md:px-2">
              1
            </span>
          </div>
        </div>

        {/* provider nodes */}
        {/* provider nodes */}
        {PROVIDERS.map((p, i) => {
          const active = i === activeIdx;
          return (
            <div
              key={p.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${PTS[i].x}%`, top: `${PTS[i].y}%` }}
            >
              <div
                className={`flex items-center gap-1.5 rounded-lg border bg-ink-900 px-2 py-2 transition-colors ${
                  active
                    ? "kr-provider-pulse border-accent-500/60"
                    : "border-line"
                }`}
              >
                <img
                  src={p.img}
                  alt=""
                  loading="lazy"
                  className={`size-5 shrink-0 object-contain ${
                    active ? "rounded" : ""
                  }`}
                />
                <span className={`font-mono text-[10.5px] whitespace-nowrap ${active ? "text-slate-200" : "text-slate-400"}`}>
                  {p.name}
                </span>
              </div>
            </div>
          );
        })}
    </div>
  );
}
