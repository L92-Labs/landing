/**
 * Getting-started content for each catalog tool, keyed by catalog slug.
 * Steps and commands are verified against each repository's public README
 * (github.com/L92-Labs). Commands are safe, copyable examples: no secrets,
 * no destructive operations.
 */
export type QuickStart = {
  steps: string[];
  command?: string;
  related: string[];
};

export const quickStarts: Record<string, QuickStart> = {
  agentdrop: {
    steps: [
      "Deploy your own instance: use the one-click Deploy to Cloudflare button in the README, or run the Docker runtime with `docker compose up --build` from `apps/api`.",
      "Install the CLI from the repository (`pnpm cli:link`) and register your machine against your instance with `agentdrop init https://your-instance` — add `--enroll <token>` on private instances.",
      "Upload a file with `agentdrop upload ./screenshot.png` and share the returned link; `--secret` gives an unlisted link and `--password` protects it.",
    ],
    command: "agentdrop upload ./screenshot.png",
    related: ["mcpbridge", "flarecrawl"],
  },

  payetonhook: {
    steps: [
      "Open the dashboard at https://payetonhook.l92-labs.com and create a project to get an ingestion URL.",
      "Point your webhook provider at that URL, then watch delivery attempts in the event console and replay failed requests.",
      "For local forwarding, clone the repository and run `npm ci && npm run build --workspace @payetonhook/cli` at its root. Use the command below with your local endpoint.",
    ],
    command:
      "node apps/cli/dist/index.js login --worker-url https://api.payetonhook.l92-labs.com && node apps/cli/dist/index.js tunnel --to http://localhost:3000/webhook",
    related: ["kiss-review", "agentdrop"],
  },

  mcpbridge: {
    steps: [
      "Download the matching archive and put mcpbridge on your PATH, or use the Homebrew command below on macOS or Linux.",
      "Expose a local stdio MCP server over Streamable HTTP: `mcpbridge --stdio \"npx -y @modelcontextprotocol/server-filesystem .\" --outputTransport streamableHttp --host 127.0.0.1 --port 8000`.",
      "Point your MCP client (Claude Desktop, Cursor, CLI) at the gateway URL — or connect a local stdio client to a remote server with `mcpbridge --streamableHttp https://example.com/mcp`.",
    ],
    command:
      "brew install l92-labs/tap/mcpbridge",
    related: ["db-mcp", "mail-mcp"],
  },

  "db-mcp": {
    steps: [
      "Clone the repository, copy `.env.example` to `.env`, and set a reachable Postgres, MySQL or BigQuery connection plus a bearer token (`openssl rand -hex 32`); keep `DB_ACCESS=read_only`.",
      "Start the published image and confirm startup on the `/health` endpoint at http://127.0.0.1:8787.",
      "Connect your MCP client to http://127.0.0.1:8787/mcp with `Authorization: Bearer <token>`, then call `connection_info` to verify database access.",
    ],
    command:
      "docker compose -f docker-compose.image.yml pull && docker compose -f docker-compose.image.yml up -d",
    related: ["mail-mcp", "mcpbridge"],
  },

  "mail-mcp": {
    steps: [
      "Clone the repository, copy `.env.example` to `.env`, and set your IMAP credentials (use an app password), a bearer token (`openssl rand -hex 32`) and `MAIL_MODE=draft` to start with reads and drafts only.",
      "Start the published image and confirm startup with `curl --fail http://127.0.0.1:8787/health`.",
      "Connect your MCP client to http://127.0.0.1:8787/mcp with the bearer header, then call `accounts_list` and `folders_list` to verify IMAP access.",
    ],
    command:
      "docker compose -f docker-compose.image.yml pull && docker compose -f docker-compose.image.yml up -d --wait",
    related: ["gmail-mcp", "db-mcp"],
  },

  myclip: {
    steps: [
      "Choose your platform and verify the file against SHA256SUMS on the release page.",
      "Use Homebrew on macOS or move MyClip to Applications, run the installer on Windows or install the matching DEB on Debian or Ubuntu.",
      "Launch MyClip, copy a line of text and open the history. Press Ctrl+Space to preview the clip and Enter to use it.",
    ],
    command: "brew install --cask l92-labs/tap/myclip",
    related: ["agentdrop", "flarecrawl"],
  },

  "gmail-mcp": {
    steps: [
      "In Google Cloud Console, enable the Gmail API and create an OAuth client of type Desktop app; save it as `credentials.json` (default location: `~/.config/google-mcp/credentials.json`).",
      "Clone the repository and build with `corepack pnpm install --frozen-lockfile && corepack pnpm build`, then sign in with `corepack pnpm auth` — it prints that account's bearer token. Run `auth` again to add more accounts.",
      "Run `corepack pnpm start` and connect your MCP client to http://127.0.0.1:3016/mcp with `Authorization: Bearer <token>`. Sending mail requires `MAIL_MODE=pull_push` and a non-empty `SEND_ALLOWLIST`.",
    ],
    command: "corepack pnpm auth",
    related: ["mail-mcp", "mcpbridge"],
  },

  "kiss-review": {
    steps: [
      "Clone the repository and build: `pnpm install --frozen-lockfile && pnpm build`. Export a `GH_TOKEN` and configure a model — Pi, or any OpenAI-compatible endpoint.",
      "Preview a review locally without posting anything: run the command below against any pull request URL.",
      "Automate it: add the GitHub Action (`uses: L92-Labs/kiss-review@main`) or run the Cloudflare webhook Worker. Per-repository settings live in `.kiss-review.yml` on the PR head branch.",
    ],
    command:
      "pnpm review --dry-run --provider anthropic --model sonnet https://github.com/OWNER/REPO/pull/123",
    related: ["payetonhook", "ai-smart-router"],
  },

  "ai-smart-router": {
    steps: [
      "Clone the repository, install dependencies, apply the local D1 migrations and start the dev servers.",
      "Check the API with `curl --fail http://localhost:8787/healthz`; the dashboard runs at http://localhost:3000 and the API at http://localhost:8787.",
      "Send OpenAI-compatible requests to `POST /v1/chat/completions` with a project API key; choose an explicit model or use `auto`, `auto:balance` or `auto:cost` routing.",
    ],
    command:
      "pnpm install --frozen-lockfile && pnpm --filter @ai-smart-router/api exec wrangler d1 migrations apply DB --env dev --local && pnpm dev",
    related: ["kiss-review", "flarecrawl"],
  },

  flarecrawl: {
    steps: [
      "Try the hosted playground: enter a URL at https://crawl.l92-labs.com/playground to scrape a page, crawl a site or map its links.",
      "Inspect the returned Markdown, structured data and links, then integrate with the HTTP API or the TypeScript SDK in `packages/sdk`.",
      "Self-host on Cloudflare Workers: provision your own D1, KV, R2 and queue, apply the SQL migrations and deploy `apps/api`.",
    ],
    related: ["domain-idea-agent", "agentdrop"],
  },

  "domain-idea-agent": {
    steps: [
      "Open https://domain-agent.l92-labs.com, describe your project, and get a ranked shortlist of available domain names plus a matching brand kit.",
      "To run it locally, install dependencies, apply the local D1 migrations and start dev — the app is at http://localhost:3000, with the API and MCP at http://localhost:8787 (`/mcp`).",
      "Automate with the HTTP API or connect an MCP client. Availability is a point-in-time estimate; the app never registers a domain.",
    ],
    command: "pnpm install --frozen-lockfile && pnpm db:migrate:local && pnpm dev",
    related: ["flarecrawl", "agentdrop"],
  },
};
