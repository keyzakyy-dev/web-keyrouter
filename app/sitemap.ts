import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://keyrouter.dev";

const PATHS = [
  "",
  "/features",
  "/how-it-works",
  "/providers",
  "/compare",
  "/community",
  "/about",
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

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({
    url: `${BASE}${p}`,
    lastModified: new Date(),
    changeFrequency: p ? "weekly" : "daily",
    priority: p ? 0.8 : 1,
  }));
}
