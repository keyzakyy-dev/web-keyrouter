import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE = "https://router.keyzakyy.com";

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
    lastModified: new Date(),
    changeFrequency: route.startsWith("/docs") ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/docs") ? 0.8 : 0.6,
  }));
}
