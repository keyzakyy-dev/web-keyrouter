"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { DocsSidebar } from "./DocsSidebar";

export function DocsMobileNav() {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const close = () => {
    setClosing(true);
    setTimeout(() => {
      setOpen(false);
      setClosing(false);
    }, 250);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open documentation menu"
        className="fixed bottom-5 right-5 z-40 grid size-12 place-items-center rounded-full border border-line/60 bg-ink-800/80 text-slate-200 shadow-2xl shadow-black/20 backdrop-blur-xl transition-colors hover:text-accent-300"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {mounted && open && createPortal(
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className={`kr-overlay absolute inset-0 bg-black/60 backdrop-blur-sm ${closing ? "kr-overlay-closing" : ""}`}
            onClick={close}
          />
          <div className={`kr-drawer absolute inset-y-0 left-0 w-80 max-w-[85vw] overflow-y-auto border-r border-line bg-ink-950 p-5 shadow-2xl ${closing ? "kr-drawer-closing" : ""}`}>
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-semibold text-white">Documentation</span>
              <button
                type="button"
                onClick={close}
                aria-label="Close documentation menu"
                className="rounded-md p-1.5 text-slate-400 transition-colors hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <DocsSidebar />
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
