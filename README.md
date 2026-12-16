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

## Live deployment

| Environment | URL |
| --- | --- |
| Production (Vercel) | **https://router.keyzakyy.com** |
| Docs | https://router.keyzakyy.com/docs |

The site is a fully static export, so it can also be served from any CDN, S3 bucket,
GitHub Pages or a plain Nginx directory.

## About this project

This repository contains the public face of KeyRouter: the landing page, the feature
breakdown, provider comparisons, the changelog, and the full documentation set. There
is no backend and no database. Every route is pre-rendered to HTML at build time and
shipped as static files, which keeps hosting free, fast and simple to audit.

| Area | What it covers |
| --- | --- |
| Marketing | Landing hero, feature groups, comparison table, provider marquee |
| Documentation | Quick start, provider setup, CLI, env vars, security, team mode |
| Search | Client-side docs search powered by Pagefind |
| SEO | Metadata, sitemap, structured data, static routes |
| Theming | Dark and light palettes with a persistent toggle |

## Tech stack

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router) | `output: "export"` — static site, no server runtime |
| UI library | [React 19](https://react.dev) | Server components by default, `"use client"` only where needed |
| Language | [TypeScript 5](https://www.typescriptlang.org) | Strict typing across pages and components |
| Styling | [Tailwind CSS 4](https://tailwindcss.com) | `@tailwindcss/postcss`, design tokens in `app/globals.css` |
| Icons | [lucide-react](https://lucide.dev) + Material Symbols subset | Self-hosted subset font (~11 KB) for the three nav glyphs |
| Animation | CSS keyframes + [Lenis](https://lenis.darkroom.engineering) | Scroll reveal, galaxy hero, smooth scrolling, reduced-motion aware |
| Docs search | [Pagefind](https://pagefind.app) | Static index built in `postbuild` into `out/pagefind` |
| Fonts | `next/font` (Inter, Space Grotesk) + `@fontsource-variable/tasa-orbiter` | Self-hosted, no external font requests |
| Utilities | `clsx`, `tailwind-merge`, `class-variance-authority`, `@radix-ui/react-slot` | Class merging and button variants |
| Testing | Manual black-box suite | See [TESTING.md](./TESTING.md) |

## Requirements

- **Node.js 20 or newer** (Node 22 recommended)
- **npm 10 or newer**
- No database, API key or environment variable is required to run the site

## Local installation, step by step

### 1. Clone the repository

```bash
git clone https://github.com/keyzakyy-dev/web-keyrouter.git
cd web-keyrouter
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

Open <http://localhost:3000>. Pages hot-reload as you edit files in `app/` and
`components/`.

> [!NOTE]
> The docs search box is empty in `npm run dev` because the Pagefind index only
> exists after a production build. Everything else works in development.

### 4. Build the production site

```bash
npm run build
```

This writes a static site to `out/` and then runs Pagefind (`postbuild`), which indexes
the generated HTML and writes `out/pagefind/`. The search box works once this step has
run.

### 5. Preview the production build

```bash
npx serve out
```

`out/` is plain HTML/CSS/JS, so any static file server works. Note that `npm run start`
(`next start`) is not used: the project uses `output: "export"`, so there is no Next.js
server to boot — serve the `out/` directory instead.

### 6. Lint

```bash
npm run lint
```

### Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local dev server on port 3000 |
| `npm run build` | Build the static export to `out/` and generate the Pagefind index |
| `npm run postbuild` | Re-run Pagefind only (runs automatically after `build`) |
| `npm run lint` | Run the linter |

> [!NOTE]
> The site uses `output: "export"` and `trailingSlash: true`, so every route is
> generated as a static HTML file. URLs always end with a trailing slash.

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
| `/docs/installation` | npm CLI, Docker, or from source |
| `/docs/connect-provider` | Provider and account setup |
| `/docs/team-mode` | Connect a team's tools in one command |
| `/docs/security` | Password, secrets and exposure guidelines |
| `/docs/cli` | CLI reference |
| `/docs/environment-variables` | Configuration surface |
| `/docs/faq` | Common questions, with FAQ structured data |
| `/legal` | Privacy and terms |

## Project structure

```text
app/            Pages and layouts (/, features, compare, changelog, about, legal, docs/*)
components/     Nav, Footer, install box, code blocks, docs search, provider logos
components/ui/  Hero, bento slider, buttons, badges, mockup primitives
data/           providers.json, cli.json, env-vars.json, CHANGELOG.md
lib/            SEO helpers, changelog parser, current version
public/         Fonts, screenshots, icons, and provider logos
TESTING.md      Black-box test report and results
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

## Testing

The suite in [TESTING.md](./TESTING.md) covers the landing page, routing, docs, SEO
metadata, sitemap and structured data, the provider catalog, Pagefind search, plus
negative cases (unknown routes, missing assets, an unbuilt search index) and the
theme-preference logic. All 17 cases pass on the current build.

## Deploy

Production deploys through Vercel's Git integration: pushing to the production branch
builds the static export and publishes `out/` to **https://router.keyzakyy.com**.

To deploy your own copy:

```bash
npm run build
# upload the contents of out/ to any static host
```

Vercel settings for a fresh project import:

| Setting | Value |
| --- | --- |
| Framework preset | Next.js |
| Build command | `npm run build` |
| Output directory | `out` |
| Install command | `npm install` |

## Links

- Live site: [router.keyzakyy.com](https://router.keyzakyy.com)
- Docs: [router.keyzakyy.com/docs](https://router.keyzakyy.com/docs)
- Product: [github.com/keyzakyy-dev/keyrouter](https://github.com/keyzakyy-dev/keyrouter)
- Site repository: [github.com/keyzakyy-dev/web-keyrouter](https://github.com/keyzakyy-dev/web-keyrouter)
