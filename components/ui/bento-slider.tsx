"use client";

import { useRef, useState } from "react";

export function BentoSlider({ children }: { children: React.ReactNode[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const count = children.length;

  return (
    <div className="mt-10">
      <div
        ref={ref}
        onScroll={() => {
          const el = ref.current;
          if (!el) return;
          const step = el.clientWidth * 0.8 + 20;
          setActive(Math.min(count - 1, Math.round(el.scrollLeft / step)));
        }}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-3"
      >
        {children}
      </div>
      <div className="mt-4 flex justify-center gap-1.5 sm:hidden">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Pergi ke kartu ${i + 1}`}
            onClick={() => {
              const el = ref.current;
              if (!el) return;
              const step = el.clientWidth * 0.8 + 20;
              el.scrollTo({ left: i * step, behavior: "smooth" });
            }}
            className={`size-2 rounded-full transition-all duration-200 ${
              active === i ? "w-5 bg-accent-400" : "bg-ink-700 hover:bg-ink-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
