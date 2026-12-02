"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { DocsMobileNav } from "./DocsMobileNav";
import { createPortal } from "react-dom";

const LINKS = [
  { href: "/#providers", label: "Providers", icon: "cloud" },
  { href: "/features", label: "Features", icon: "widgets" },
  { href: "/compare", label: "Compare", icon: "compare_arrows" },
];

export function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");
  const isDocs = pathname.startsWith("/docs");
  const [navW, setNavW] = useState<number>(1440); // 90rem awal
  const routeActiveHref = LINKS.find((l) => isActive(l.href))?.href ?? null;
  const [activeX, setActiveX] = useState(0);
  const [activeW, setActiveW] = useState(0);
  const [hoverHref, setHoverHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuClosing, setMenuClosing] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeMenu = () => {
    if (menuClosing) return;
    setMenuClosing(true);
    setTimeout(() => {
      setMenuOpen(false);
      setMenuClosing(false);
    }, 250);
  };
  const measureActive = (el: HTMLElement) => {
    const nav = el.parentElement;
    if (!nav) return;
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setActiveX(elRect.left - navRect.left);
    setActiveW(elRect.width);
  };
  const pillHref = hoverHref ?? routeActiveHref;

  useEffect(() => {
    const MAX_W = 1440; // 90rem
    const MIN_W = 1248; // max-w-[78rem] = lebar container body
    const RANGE = 600; // px scroll untuk mengecil penuh
    const onScroll = () => {
      const y = window.scrollY;
      const p = Math.min(Math.max(y / RANGE, 0), 1);
      const w = MAX_W - (MAX_W - MIN_W) * p;
      setNavW(Math.round(w));
      const delta = y - lastScrollY.current;
      const features = document.getElementById("features");
      const hideY = features ? features.getBoundingClientRect().top + y : 350;
      if (y > hideY && delta > 0 && !hideTimer.current) {
        hideTimer.current = setTimeout(() => setHidden(true), 200);
      } else if (delta < 0) {
        if (hideTimer.current) {
          clearTimeout(hideTimer.current);
          hideTimer.current = null;
        }
        setHidden(false);
      }
      lastScrollY.current = y;
    };
    lastScrollY.current = window.scrollY;
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  // Expose the hide state to CSS so in-page sticky navs can move up and take
  // the header's place while it is off-screen.
  useEffect(() => {
    const root = document.documentElement;
    if (hidden) root.setAttribute("data-nav-hidden", "true");
    else root.removeAttribute("data-nav-hidden");
    return () => root.removeAttribute("data-nav-hidden");
  }, [hidden]);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-transform duration-300 md:px-6"
      style={{ transform: hidden ? "translateY(-120%)" : "translateY(0)" }}
    >
      <div
        className="mx-auto flex h-14 w-full items-center justify-between rounded-full border border-line/40 bg-ink-950/15 px-3 backdrop-blur-md md:px-4"
        style={{ maxWidth: navW }}
      >
        <Logo showVersion={false} showBox={false} />
        <nav
          className="relative hidden items-center md:flex"
          aria-label="Main"
          onMouseLeave={() => {
            setHoverHref(null);
            const el = routeActiveHref && document.querySelector<HTMLAnchorElement>(`a[href="${routeActiveHref}"]`);
            if (el) measureActive(el);
          }}
        >
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 left-0 rounded-full bg-ink-600/50 transition-[left,width] duration-300 ease-out ${
              pillHref ? "opacity-100" : "opacity-0"
            }`}
            style={{ left: activeX, width: activeW }}
          />
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onMouseEnter={(e) => {
                setHoverHref(l.href);
                measureActive(e.currentTarget);
              }}
              className={`kr-nav-link relative inline-flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-sm font-medium transition-colors duration-150 ${
                isActive(l.href) ? "text-accent-300" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/docs"
            className="relative ml-2 rounded-full bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
          >
            Docs
          </Link>
          <span className="ml-2"><ThemeToggle /></span>
        </nav>
        <div className="flex items-center gap-1.5 md:hidden">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="grid size-9 place-items-center rounded-full border border-line/60 bg-ink-800/60 text-slate-200 transition-colors hover:text-accent-300"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
          <ThemeToggle />
        </div>
      </div>

      {menuOpen && createPortal(
        <div className="fixed inset-0 z-50 md:hidden">
          <div
            className={`kr-overlay absolute inset-0 bg-black/60 backdrop-blur-sm ${menuClosing ? "kr-overlay-closing" : ""}`}
            onClick={closeMenu}
          />
          <div className={`kr-drawer absolute inset-y-0 left-0 flex w-full flex-col overflow-y-auto border-r border-line bg-ink-950 shadow-2xl ${menuClosing ? "kr-drawer-closing" : ""}`}>
            <div className="flex items-center justify-between px-4 pb-3 pt-4">
              <Logo showVersion={false} showBox={false} />
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close menu"
                className="grid size-9 place-items-center rounded-full border border-line/60 text-slate-400 transition-colors hover:text-white"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="border-t border-line px-2 py-2">
              <p className="px-3 pb-2 pt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500">Menu</p>
              <div className="flex flex-col gap-0.5">
                {LINKS.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={closeMenu}
                    className={`kr-nav-link flex items-center gap-3 rounded-full px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive(l.href)
                        ? "bg-accent-500/12 text-accent-300"
                        : "text-slate-400 hover:bg-ink-800 hover:text-slate-200"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px] leading-none">{l.icon}</span>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className="border-t border-line p-4">
              <div className="flex items-center gap-2">
                <Link
                  href="/docs"
                  onClick={closeMenu}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-accent-500 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
                >
                  Docs
                </Link>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </header>
  );
}
