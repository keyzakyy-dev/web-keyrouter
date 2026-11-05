import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "@fontsource-variable/tasa-orbiter";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: {
    default: "KeyRouter - One endpoint. All your AI.",
    template: "%s · KeyRouter",
  },
  description:
    "KeyRouter is a self-hosted AI router that unifies 40+ providers and 100+ models behind one OpenAI/Claude-compatible endpoint. Automatic fallback, token savings, no cloud lock-in.",
  metadataBase: new URL("https://router.keyzakyy.com"),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "KeyRouter, One endpoint. Every AI you already pay for.",
    description:
      "Self-hosted AI router for Claude Code, Codex, Cursor, Gemini, OpenCode, Cline and more.",
    type: "website",
    url: "https://router.keyzakyy.com",
    siteName: "KeyRouter",
    locale: "en_US",
    images: [
      {
        url: "https://router.keyzakyy.com/keyrouter-screenshot.png",
        width: 1200,
        height: 630,
        alt: "KeyRouter - self-hosted AI gateway",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KeyRouter - One endpoint. All your AI.",
    description:
      "Self-hosted AI router unifying 40+ providers behind one OpenAI/Claude-compatible endpoint.",
    images: ["https://router.keyzakyy.com/keyrouter-screenshot.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "pb105tWsIxhCUl1Z10tMzCofIgP9UkxzMuyHCgm2tLI",
  },
};

export const viewport: Viewport = {
  themeColor: "#06090f",
};

const THEME_SCRIPT = `(function(){try{var t=localStorage.getItem('kr-theme');var d;if(t==='light'||t==='dark'){d=t==='dark';}else{d=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches;}document.documentElement.classList.toggle('dark',d);var l=document.createElement('link');l.rel='preload';l.as='image';l.setAttribute('fetchpriority','high');l.href=d?'/hero-keyrouter-dark.png':'/hero-keyrouter-light.png';document.head.appendChild(l);}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className={`min-h-screen flex flex-col ${inter.variable} ${spaceGrotesk.variable}`}>
        {children}
        <SmoothScroll />
      </body>
    </html>
  );
}
