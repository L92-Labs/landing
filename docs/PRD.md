# PRD — landing

## Vision
The public homepage for L92 Labs: one page that shows what the org has shipped
and links out to each product.

## Goals
- Give developers a filterable directory of eleven public tools with direct GitHub links.
- Show four hosted tools from the same list below the directory with local screenshots and direct links.
- Render every repository initially without client data fetching.
- Open a preview from each row or hosted card with a description, links and a gallery when distinct screenshots are available.
- Show GitHub stars in the directory and link the latest published version from each preview when available. Refresh metadata at build time and keep the directory usable offline.

## Non-goals
No backend, CMS, storage, billing or authentication. Maintain the list in `apps/web/app/catalog.ts`.

## Modules / resources in use
None. This is a single Cloudflare Worker serving static assets + SSR shell
via vinext. See [ADR-0001](adr/0001-initial-architecture.md).

## Open questions
- None open for v1.

## Milestones
- [x] MVP deployed (Worker `landing-page-l92-labs`)
- [x] Custom domain wired: apex **https://l92-labs.com** (Workers Custom
      Domain, auto-managed DNS + cert; `workers.dev` preview disabled once
      the custom domain route was added — the apex is the only URL)
- [x] Add a 4th card when the next product ships (AI Smart Router)
- [x] Add a 5th card (Payetonhook) — custom domain `payetonhook.l92-labs.com`
- [x] Launch the public repository directory.
