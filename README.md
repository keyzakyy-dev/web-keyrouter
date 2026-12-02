# KeyRouter Website

Marketing + documentation site for [KeyRouter](https://github.com/keyzakyy-dev/keyrouter), a self-hosted AI router.

## Stack

- Next.js 16 (App Router, static export) + React 19
- Tailwind CSS 4
- TypeScript
- Data: `data/providers.json` (structured provider catalog)

## Development

```bash
npm install
npm run dev       # dev server
npm run build     # static export → out/ + pagefind search index
npm run start     # preview
```

The site is a fully static export (`output: "export"`), deployable to Cloudflare Pages, Vercel, or any static host. `postbuild` runs Pagefind to build the client-side docs search index.

## Deploy

Deployments run through Vercel's Git integration: pushing to the production branch builds the static export and publishes `out/`. Any other static host works too: run `npm run build` and upload `out/`.

## Structure

```
app/            # pages (/, features, compare, changelog, about, legal, docs/*)
components/     # Nav, Footer, InstallBox, CodeBlock, DocsSidebar, DocsSearch, etc.
data/           # providers.json, cli.json, env-vars.json, CHANGELOG.md
lib/            # metadata helpers, changelog parser, current version
public/         # statics, screenshots, provider logos
```

## Keeping content in sync

- `data/providers.json` is the single source for the provider catalog; keep it updated.
- `data/CHANGELOG.md` mirrors the upstream repo's changelog; `lib/version.ts` holds the release shown in the UI. Bump both together with a new upstream release.
- Docs content is written in `app/docs/*`; keep it in sync with the upstream repo's README / `.env.example`.
- EN only for now; a `messages/` + i18n structure is introduced when ID/ZH-CN lands.
