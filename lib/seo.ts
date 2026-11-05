import type { Metadata } from "next";

const SITE = "https://router.keyzakyy.com";

const OG_IMAGE = {
  url: `${SITE}/keyrouter-screenshot.png`,
  width: 1200,
  height: 630,
  alt: "KeyRouter – self-hosted AI router",
};

/** Per-page metadata: keyword title, description, canonical and matching OG/Twitter. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `${SITE}${path}` },
    openGraph: {
      title: `${title} · KeyRouter`,
      description,
      url: `${SITE}${path}`,
      siteName: "KeyRouter",
      type: "website",
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · KeyRouter`,
      description,
    },
  };
}
