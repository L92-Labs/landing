# PRD — landing

## Vision
The public homepage and project directory for L92 Labs show what the org has
shipped and give each public tool a page people can share.

## Goals
- Give developers a filterable directory of eleven public tools with GitHub links in each preview and on each project page.
- Show four hosted tools from the same list below the directory with local screenshots and direct links.
- Render every repository initially without client data fetching.
- Open a preview from each row or hosted card with a description, links and a gallery when distinct screenshots are available.
- Show GitHub stars in the directory and link the latest published version from each preview when available. Refresh daily, skip unchanged releases and keep the directory usable offline.
- Serve a readable, shareable page for each public tool at `/projects/<slug>`, with local screenshots, GitHub and hosted links, a canonical URL and a project-specific social image.
- Link project pages in the initial homepage HTML and use the catalog to publish the XML sitemap.

- Show setup steps, downloads where available, and related projects. Count aggregate visits and actions without visitor identifiers.

- Offer RSS for recent releases and prepare launch drafts for human review after successful deployments.

## Non-goals
No customer data store, CMS, billing or authentication. Maintain the list in `apps/web/app/catalog.ts`.

## Modules / resources in use
Workers Analytics Engine records aggregate actions (ADR-0009). A single Cloudflare Worker serves static assets + SSR shell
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
