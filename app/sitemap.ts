import type { MetadataRoute } from "next";
import { parseChangelog } from "@/lib/changelog";

export const dynamic = "force-static";

const BASE = "https://router.keyzakyy.com";
// Stable build-to-build: bumped when the site content is refreshed with a
// new upstream release (see data/CHANGELOG.md).
const LAST_MODIFIED = parseChangelog()[0]?.date ?? "2026-11-17";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/features",
    "/compare",
    "/about",
    "/changelog",
    "/legal",
    "/docs",
    "/docs/quick-start",
    "/docs/installation",
    "/docs/connect-provider",
    "/docs/team-mode",
    "/docs/security",
    "/docs/cli",
    "/docs/environment-variables",
    "/docs/faq",
  ];

  return routes.map((route) => ({
    url: `${BASE}${route}/`,
    lastModified: LAST_MODIFIED,
    changeFrequency: route.startsWith("/docs") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/docs") ? 0.8 : 0.6,
  }));
}
