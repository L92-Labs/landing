# L92 Labs directory

[![Live site](https://img.shields.io/badge/site-l92--labs.com-e85b24)](https://l92-labs.com)
[![Build and typecheck](https://github.com/L92-Labs/landing/actions/workflows/check.yml/badge.svg)](https://github.com/L92-Labs/landing/actions/workflows/check.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Browse [L92 Labs repositories](https://l92-labs.com/#repos) by category or try the [hosted tools](https://l92-labs.com/#hosted). Each repository lists its GitHub stars. Open a preview for screenshots, release details and links to GitHub and the hosted tool, where available.

![L92 Labs homepage with repository filters and GitHub star counts](docs/screenshots/directory.webp)

<details>
<summary>Agentdrop preview</summary>

![Agentdrop preview with screenshot navigation and a GitHub release link](docs/screenshots/preview.webp)

</details>

## Install and run

Use Node.js 22 and pnpm 11.16.0, pinned in [`.mise.toml`](.mise.toml).

```bash
git clone https://github.com/L92-Labs/landing.git
cd landing
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3001/#repos`. Select **Agents**, open **agentdrop**, and use **Next** to see the file viewer and API reference. Press **Escape** to close the preview and return to the same filter. Without JavaScript, each row and card links directly to its repository or hosted tool.

```bash
pnpm typecheck
pnpm build
```

`pnpm build` refreshes public GitHub metadata. Set `GH_TOKEN` for a higher GitHub API rate limit or run `L92_GITHUB_OFFLINE=1 pnpm build` to use the checked-in snapshot. Local development and builds with unavailable GitHub data also use the snapshot. See [ADR-0006](docs/adr/0006-preview-galleries-and-github-metadata.md).

## Source and deployment

- [Catalog](apps/web/app/catalog.ts) for repository entries and screenshot paths.
- [Directory](apps/web/app/directory.tsx) for filters and preview interactions.
- [Public screenshots](apps/web/public/screenshots) for the directory images.
- [Worker configuration](apps/web/wrangler.jsonc) for `landing-page-l92-labs` and its `l92-labs.com` custom domain.

The [deploy workflow](.github/workflows/deploy.yml) publishes changes from `main`. For an authorized manual deployment, authenticate to the Worker account and run `pnpm deploy`.
