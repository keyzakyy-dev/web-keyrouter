<p align="center">
  <img src="public/icon-512.svg" alt="KeyRouter logo" width="76" height="76" />
</p>

<h1 align="center">KeyRouter Website</h1>

<p align="center">
  Marketing and documentation site for <a href="https://github.com/keyzakyy-dev/keyrouter">KeyRouter</a>,
  the self-hosted AI router that puts 40+ providers behind one endpoint.
</p>

<p align="center">
  <a href="https://router.keyzakyy.com"><img src="https://img.shields.io/badge/live-router.keyzakyy.com-18181b?style=flat-square" alt="Live site" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/KeyRouter-v1.5.3-a3e635?style=flat-square" alt="KeyRouter v1.5.3" />
</p>

<p align="center">
  <img src="public/hero-keyrouter-dark.png" alt="KeyRouter dashboard preview" width="880" />
</p>

---

## Overview

This repo contains the public face of KeyRouter: the landing page, the feature
breakdown, provider comparisons, the changelog, and the full documentation set.
Everything is rendered as a fully static site, so it deploys anywhere with zero
runtime dependencies.

| Area | What it covers |
| --- | --- |
| Marketing | Landing hero, feature groups, comparison table, provider marquee |
| Documentation | Quick start, provider setup, CLI, env vars, security, team mode |
| Search | Client-side docs search powered by Pagefind |
| SEO | Metadata, sitemap, structured data, static routes |
| Theming | Dark and light palettes with a persistent toggle |

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the static export to `out/` and the Pagefind index |
| `npm run start` | Preview the production build |
| `npm run lint` | Run the linter |

> [!NOTE]
> The site uses `output: "export"` and `trailingSlash: true`, so every route is
> generated as a static HTML file. URLs end with a trailing slash.

## Pages

| Route | Description |
| --- | --- |
| `/` | Landing page with hero, features, and social proof |
| `/features` | Deep dive into routing, token savings, and operations |
| `/compare` | KeyRouter vs. wiring providers by hand |
| `/changelog` | Release history synced from the upstream repo |
| `/about` | Project story and background |
| `/docs` | Documentation hub and search |
| `/docs/quick-start` | Install and first request |
| `/docs/connect-provider` | Provider and account setup |
| `/legal` | Privacy and terms |

## Project structure

```text
app/            Pages and layouts (/, features, compare, changelog, about, legal, docs/*)
components/     Nav, Footer, install box, code blocks, docs search, provider logos
data/           providers.json, cli.json, env-vars.json, CHANGELOG.md
lib/            SEO helpers, changelog parser, current version
public/         Fonts, screenshots, icons, and provider logos
```

## Content sync

Keep this site aligned with the upstream repository:

- `data/providers.json` is the single source for the provider catalog.
- `data/CHANGELOG.md` mirrors the upstream changelog, while `lib/version.ts`
  holds the release shown in the UI. Bump both together.
- Docs live in `app/docs/*` and should track the upstream README and `.env.example`.
- The site is English only for now. A `messages/` structure lands with ID and ZH-CN.

> [!IMPORTANT]
> When a new KeyRouter release ships, update the changelog, `lib/version.ts`, and
> any provider or environment variable data in the same pull request.

## Deploy

Deployments run through Vercel's Git integration. Pushing to the production
branch builds the static export and publishes `out/`.

Any static host works too:

```bash
npm run build
# upload the contents of out/
```

## Links

- Product: [github.com/keyzakyy-dev/keyrouter](https://github.com/keyzakyy-dev/keyrouter)
- Live site: [router.keyzakyy.com](https://router.keyzakyy.com)
- Docs: [router.keyzakyy.com/docs](https://router.keyzakyy.com/docs)
