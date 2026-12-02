"use client";

// Decorative floating provider logos for the hero of /features.
// Positions are fixed (no randomness) so server and client markup match.
// Each tile sits in its own wrapper so the parallax transform (JS driven),
// the entrance animation and the float keyframes can share the element safely.
import { useEffect, useRef } from "react";

type FloatingProvider = {
  img: string;
  left?: string;
  right?: string;
  top: string;
  size: number;
  rot: number;
  dur: number;
  delay: number;
  depth: number;
  opacity?: number;
  blur?: number;
  // Entrance: the tile slides in from its side of the screen (negative ex for
  // left tiles, positive for right tiles) with a fade. Delays are irregular so
  // the group assembles organically.
  ex: number;
  ey: number;
  eblur: number;
  edelay: number;
};

const PROVIDERS: FloatingProvider[] = [
  { img: "anthropic", left: "2%", top: "6%", size: 56, rot: -8, dur: 10, delay: -1.5, depth: 0.05, ex: -140, ey: -30, eblur: 8, edelay: 240 },
  { img: "openai", left: "14%", top: "24%", size: 42, rot: 6, dur: 12, delay: -4, depth: 0.11, opacity: 0.75, ex: -120, ey: 40, eblur: 10, edelay: 520 },
  { img: "kimi", left: "3%", top: "46%", size: 48, rot: -4, dur: 9, delay: -2.5, depth: 0.08, ex: -160, ey: 10, eblur: 8, edelay: 820 },
  { img: "deepseek", left: "15%", top: "68%", size: 40, rot: 7, dur: 13, delay: -6, depth: 0.13, opacity: 0.7, blur: 0.4, ex: -110, ey: 60, eblur: 10, edelay: 400 },
  { img: "glm", left: "5%", top: "86%", size: 50, rot: -6, dur: 11, delay: -3, depth: 0.06, opacity: 0.8, ex: -130, ey: -50, eblur: 8, edelay: 1120 },

  { img: "gemini", right: "3%", top: "10%", size: 46, rot: 7, dur: 11, delay: -5, depth: 0.07, ex: 140, ey: -40, eblur: 8, edelay: 320 },
  { img: "xai", right: "15%", top: "28%", size: 58, rot: -6, dur: 9.5, delay: -1, depth: 0.12, opacity: 0.85, ex: 170, ey: 20, eblur: 8, edelay: 680 },
  { img: "mistral", right: "4%", top: "50%", size: 42, rot: 5, dur: 12.5, delay: -7, depth: 0.09, opacity: 0.7, blur: 0.4, ex: 120, ey: 60, eblur: 10, edelay: 960 },
  { img: "groq", right: "14%", top: "70%", size: 54, rot: -7, dur: 10.5, delay: -2, depth: 0.11, ex: 150, ey: -50, eblur: 8, edelay: 560 },
  { img: "openrouter", right: "5%", top: "88%", size: 38, rot: 6, dur: 13.5, delay: -4.5, depth: 0.05, opacity: 0.75, ex: 130, ey: 40, eblur: 10, edelay: 1240 },
];

// Homepage hero: clustered around the headline so the logos sit beside
// "Build with every AI provider" instead of drifting down the hero.
const HOME_PROVIDERS: FloatingProvider[] = [
  { img: "anthropic", left: "13%", top: "11%", size: 48, rot: -8, dur: 10, delay: -1.5, depth: 0.05, ex: -140, ey: -30, eblur: 8, edelay: 700 },
  { img: "openai", left: "15.5%", top: "18%", size: 40, rot: 6, dur: 12, delay: -4, depth: 0.1, opacity: 0.8, ex: -120, ey: 40, eblur: 10, edelay: 950 },
  { img: "kimi", left: "11.5%", top: "26%", size: 44, rot: -4, dur: 9, delay: -2.5, depth: 0.07, ex: -150, ey: 10, eblur: 8, edelay: 1200 },

  { img: "gemini", right: "13%", top: "12%", size: 44, rot: 7, dur: 11, delay: -5, depth: 0.06, ex: 140, ey: -40, eblur: 8, edelay: 820 },
  { img: "xai", right: "15.5%", top: "19.5%", size: 52, rot: -6, dur: 9.5, delay: -1, depth: 0.11, opacity: 0.85, ex: 160, ey: 20, eblur: 8, edelay: 1080 },
  { img: "mistral", right: "11.5%", top: "28%", size: 40, rot: 5, dur: 12.5, delay: -7, depth: 0.08, opacity: 0.75, blur: 0.4, ex: 120, ey: 60, eblur: 10, edelay: 1320 },
];

export function FloatingProviders({ variant = "hero" }: { variant?: "hero" | "home" }) {
  const providers = variant === "home" ? HOME_PROVIDERS : PROVIDERS;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty("--kr-scroll", `${window.scrollY}px`);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden xl:block"
    >
      {providers.map((p) => (
        <span
          key={p.img}
          className="kr-parallax absolute"
          style={
            {
              left: p.left,
              right: p.right,
              top: p.top,
              width: p.size,
              height: p.size,
              "--kr-depth": p.depth,
            } as React.CSSProperties
          }
        >
          <span
            className="kr-provider-enter size-full"
            style={
              {
                "--kr-enter-delay": `${p.edelay}ms`,
                "--kr-enter-x": `${p.ex}px`,
                "--kr-enter-y": `${p.ey}px`,
                "--kr-enter-blur": `${p.eblur}px`,
              } as React.CSSProperties
            }
          >
            <span
              className="kr-provider-float grid size-full place-items-center rounded-2xl border border-line/50 bg-ink-900/70 p-2 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.65)] backdrop-blur-md"
              style={
                {
                  opacity: p.opacity ?? 1,
                  filter: p.blur ? `blur(${p.blur}px)` : undefined,
                  "--kr-rot": `${p.rot}deg`,
                  "--kr-dur": `${p.dur}s`,
                  "--kr-delay": `${p.delay}s`,
                } as React.CSSProperties
              }
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/providers/${p.img}.png`}
                alt=""
                width={p.size - 16}
                height={p.size - 16}
                loading="lazy"
                className="size-full object-contain"
              />
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
