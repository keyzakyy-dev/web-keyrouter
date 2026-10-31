"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const GROUPS = [
  {
    title: "Getting started",
    links: [
      { href: "/docs", label: "Overview", icon: "dashboard" },
      { href: "/docs/quick-start", label: "Quick start", icon: "bolt" },
      { href: "/docs/installation", label: "Installation", icon: "download" },
      { href: "/docs/connect-provider", label: "Connect a provider", icon: "link" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/docs/team-mode", label: "Team mode (connect)", icon: "groups" },
      { href: "/docs/security", label: "Security", icon: "shield" },
    ],
  },
  {
    title: "Reference",
    links: [
      { href: "/docs/cli", label: "CLI reference", icon: "terminal" },
      { href: "/docs/environment-variables", label: "Environment variables", icon: "data_object" },
      { href: "/docs/faq", label: "FAQ", icon: "help" },
    ],
  },
];

export function DocsSidebar() {
  const pathname = usePathname();
  return (
    <nav className="kr-display space-y-8" aria-label="Documentation">
      {GROUPS.map((g, i) => (
        <div key={g.title}>
          <h3 className="flex items-baseline gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <span className="font-mono font-extralight text-accent-300">0{i + 1} /</span>
            <span>{g.title}</span>
          </h3>
          <ul className="mt-3 space-y-1">
            {g.links.map((l) => {
              const active =
                l.href === "/docs" ? pathname === "/docs" : pathname.startsWith(l.href);
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors ${
                      active
                        ? "text-accent-300"
                        : "text-slate-400 hover:text-accent-500"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[17px] leading-none">{l.icon}</span>
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <p className="text-xs text-slate-500">
        Something wrong?{" "}
        <a
          href="https://github.com/keyzakyy-dev/keyrouter/issues"
          className="text-accent-300 underline underline-offset-2"
        >
          Open an issue
        </a>
        .
      </p>
    </nav>
  );
}
