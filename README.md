# KeyRouter Website

Marketing + documentation site for [KeyRouter](https://github.com/keyzakyy-dev/keyrouter), a self-hosted AI router. Built from the [PRD](PRD%20Website%20KeyRouter.md).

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

`.github/workflows/deploy.yml` builds and deploys to Cloudflare Pages via Wrangler. Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets, and adjust the project name in the workflow.

## Structure

```
app/            # pages (/, features, how-it-works, providers, compare, docs/*, community, about, legal)
components/     # Nav, Footer, InstallBox, CodeBlock, RoutingDiagram, DocsSidebar, ProvidersExplorer
data/           # providers.json
public/         # statics (screenshot)
```

## Notes

- EN only for now; `messages/` + i18n structure is introduced when ID/ZH-CN lands.
- `data/providers.json` is the single source for the providers page — keep it updated.
- Docs content is written in `app/docs/*`; keep it in sync with the repo's README / `.env.example`.
