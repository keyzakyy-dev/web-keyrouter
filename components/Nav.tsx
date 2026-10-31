"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";
import { DocsMobileNav } from "./DocsMobileNav";

const LINKS = [
  { href: "/features", label: "Features", icon: "widgets" },
  { href: "/#providers", label: "Providers", icon: "cloud" },
  { href: "/compare", label: "Compare", icon: "compare_arrows" },
];

export function Nav() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");
  const isDocs = pathname.startsWith("/docs");

  return (
    <header className="border-b border-line bg-ink-950/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[80rem] items-center justify-between px-5">
        <Logo showVersion={false} showBox={false} />
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`kr-nav-link inline-flex shrink-0 items-center gap-2 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors duration-150 ${
                isActive(l.href)
                  ? "text-accent-500"
                  : "text-slate-400 hover:text-accent-500"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/docs"
            className="ml-3 rounded-lg bg-accent-500 px-4 py-2 text-sm font-semibold text-ink-950 transition-colors hover:bg-accent-400"
          >
            Docs
          </Link>
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-1 md:hidden">
          {isDocs && <DocsMobileNav />}
          <ThemeToggle />
        </div>
      </div>

      {/* Mobile slider: horizontal scrollable link rail below header */}
      <div className="border-t border-line bg-ink-950/60 md:hidden">
        <div className="flex items-center gap-1.5 overflow-x-auto px-5 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`kr-nav-link shrink-0 rounded-full border px-2.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
                isActive(l.href)
                  ? "border-accent-500/50 text-accent-500"
                  : "border-line text-slate-400 hover:text-accent-500"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/docs"
            className="shrink-0 rounded-full bg-accent-500 px-2.5 py-1.5 text-[13px] font-semibold text-ink-950 transition-colors hover:bg-accent-400"
          >
            Docs
          </Link>
        </div>
      </div>
    </header>
  );
}
