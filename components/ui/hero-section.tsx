"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FloatingProviders } from "@/components/FloatingProviders";

function CopyBox({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(command);
          setCopied(true);
        } catch {
          /* clipboard unavailable */
        }
      }}
      className="group relative rounded-xl bg-ink-900/80 py-2 pl-4 pr-3 backdrop-blur-xl hover:animate-[kr-shake-soft_0.4s_ease-in-out]"
    >
      <code className={`font-mono text-sm transition-colors group-hover:text-slate-300 ${copied ? "invisible" : "text-slate-200"}`}>{command}</code>
      {copied && (
        <span className="pointer-events-none absolute inset-0 flex items-center justify-center rounded-xl font-mono text-sm font-semibold text-accent-300">
          Copied!
        </span>
      )}
    </button>
  );
}

const HEADLINE = "Build with every AI provider.";

export function HeroSection() {
  const imageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState(48);
  const [parallax, setParallax] = useState(0);
  const [dark, setDark] = useState(true);
  const [wipeDone, setWipeDone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setWipeDone(true), 6100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const updateTheme = () => setDark(document.documentElement.classList.contains("dark"));
    updateTheme();
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const updateTilt = () => {
      const element = imageRef.current;
      if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const rect = element.getBoundingClientRect();
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (window.innerHeight * 0.85)));
      setTilt(48 * (1 - progress));
      setParallax((rect.top + rect.height / 2 - window.innerHeight / 2) * -0.06);
    };
    updateTilt();
    window.addEventListener("scroll", updateTilt, { passive: true });
    window.addEventListener("resize", updateTilt);
    return () => {
      window.removeEventListener("scroll", updateTilt);
      window.removeEventListener("resize", updateTilt);
    };
  }, []);

  return (
    <section className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden rounded-b-xl bg-[linear-gradient(to_bottom,var(--color-ink-950),var(--color-ink-950)_50%,var(--color-ink-800)_88%)] px-5 pb-0 pt-32 sm:pt-40">
      <div className="pointer-events-none absolute inset-0 -z-10 h-[600px] opacity-50 [background-image:linear-gradient(to_right,color-mix(in_srgb,var(--color-line)_65%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--color-line)_65%,transparent)_1px,transparent_1px)] [background-size:6rem_5rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[calc(100%-150px)] -z-10 h-[600px] w-[140%] -translate-x-1/2 rounded-[100%] bg-[radial-gradient(closest-side,var(--color-ink-950)_82%,transparent)] opacity-90" />

      <FloatingProviders variant="home" />


      <div className="relative z-10 mx-auto flex max-w-[80rem] flex-col items-center gap-9 text-center sm:gap-11">
        <div className="max-w-5xl">
          <h1
            className={`${wipeDone ? "kr-glow-pulse" : "kr-wipe kr-glow-pulse"} text-4xl leading-[1.04] tracking-[-0.04em] text-white sm:text-6xl md:text-7xl`}
            style={{ fontFamily: "TASA Orbiter Variable, ui-sans-serif, system-ui, sans-serif", fontWeight: 750 }}
          >
            {HEADLINE}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl animate-appear text-[15px] font-light leading-relaxed text-slate-400 sm:text-lg" style={{ animationDelay: "350ms" }}>
            One local endpoint for every AI tool, with automatic fallback and private credentials.
          </p>
        </div>
        <div className="flex animate-appear flex-col items-center gap-3 sm:flex-row" style={{ animationDelay: "500ms" }}>
          <CopyBox command="npm install -g keyrouter" />
          <CopyBox command="keyrouter" />
        </div>
        <div ref={imageRef} className="relative w-full max-w-[90rem] pt-3 perspective-[1400px] sm:pt-7">
          <div style={{ transform: `translateY(${parallax}px) rotateX(${tilt}deg)`, transformOrigin: "50% 100%", transition: "transform 80ms linear" }}>
            <Image
              src={dark ? "/hero-keyrouter-dark.png" : "/hero-keyrouter-light.png"}
              alt="KeyRouter dashboard showing connected AI providers"
              width={1304}
              height={774}
              fetchPriority="high"
              className="h-auto w-full animate-appear rounded-3xl opacity-0" style={{ animationDelay: "700ms" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
