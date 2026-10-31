"use client";

import { usePathname } from "next/navigation";

// ponytail: website repo location TBD, update if the repo path differs.
const REPO = "keyzakyy-dev/keyrouter-website";

const FILES: Record<string, string> = {
  "/docs": "app/docs/page.tsx",
  "/docs/quick-start": "app/docs/quick-start/page.tsx",
  "/docs/installation": "app/docs/installation/page.tsx",
  "/docs/connect-provider": "app/docs/connect-provider/page.tsx",
  "/docs/team-mode": "app/docs/team-mode/page.tsx",
  "/docs/security": "app/docs/security/page.tsx",
  "/docs/cli": "app/docs/cli/page.tsx",
  "/docs/environment-variables": "app/docs/environment-variables/page.tsx",
  "/docs/faq": "app/docs/faq/page.tsx",
};

export function DocsEditLink() {
  const pathname = usePathname();
  const file = FILES[pathname];
  if (!file) return null;
  const href = `https://github.com/${REPO}/edit/main/${file}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1.5 text-xs text-slate-500 transition-colors hover:text-accent-300"
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      </svg>
      Edit this page on GitHub
    </a>
  );
}
