type Screenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export type Tool = {
  name: string;
  description: string;
  category: string;
  screenshots: [Screenshot, ...Screenshot[]];
  details: string;
  href?: string;
  demo?: string;
  repo: string;
  displayName?: string;
};

const github = "https://github.com/L92-Labs/";

const agentdrop: Tool = {
  name: "agentdrop",
  displayName: "Agentdrop",
  repo: github + "agentdrop",
  screenshots: [
    {
      src: "/screenshots/agentdrop-home.webp",
      alt: "Agentdrop homepage with a setup prompt for coding agents",
      caption: "Homepage",
    },
    {
      src: "/screenshots/agentdrop-viewer.webp",
      alt: "Agentdrop viewer displaying a shared weekly metrics chart",
      caption: "Shared file viewer",
    },
    {
      src: "/screenshots/agentdrop-api.webp",
      alt: "Agentdrop API reference with curl upload examples",
      caption: "API reference",
    },
  ],
  details:
    "Upload HTML, images, PDFs or video from an agent and share a preview link. You can also host Agentdrop on Cloudflare.",
  href: "https://drop.l92-labs.com",
  demo: "https://drop.l92-labs.com/demo",
  description: "Share files and live HTML previews from AI agents.",
  category: "Agents",
};

const payetonhook: Tool = {
  name: "payetonhook",
  displayName: "Payetonhook",
  repo: github + "payetonhook",
  screenshots: [
    {
      src: "/screenshots/payetonhook-home.png",
      alt: "Payetonhook webhook relay homepage",
      caption: "Homepage",
    },
    {
      src: "/screenshots/payetonhook-events.webp",
      alt: "Payetonhook event stream and webhook replay controls",
      caption: "Webhook event console",
    },
  ],
  details:
    "Capture incoming webhooks, inspect delivery attempts and replay failed requests against a local or hosted endpoint.",
  href: "https://payetonhook.l92-labs.com",
  demo: "https://payetonhook.l92-labs.com/demo",
  description: "Test, relay and replay webhooks.",
  category: "Dev tools",
};

export const repositories: Tool[] = [
  agentdrop,
  payetonhook,
  {
    name: "mcpbridge",
    repo: github + "mcpbridge",
    screenshots: [
      {
        src: "/screenshots/mcpbridge.svg",
        alt: "MCP bridge command options for local and remote servers",
      },
    ],
    details:
      "Run a local stdio server over Streamable HTTP, SSE or WebSocket. Connect a remote HTTP or SSE server to a client that expects stdio. Both directions use the same Rust binary.",
    description: "Bridge local and remote MCP servers.",
    category: "MCP",
  },
  {
    name: "db-mcp",
    repo: github + "db-mcp",
    screenshots: [
      {
        src: "/screenshots/db-mcp.svg",
        alt: "Tool reference for schemas, columns and SQL queries",
      },
    ],
    details:
      "Explore schemas, inspect tables and run SQL from an MCP client connected to Postgres, MySQL or BigQuery.",
    description: "Query Postgres, MySQL and BigQuery from an assistant.",
    category: "MCP",
  },
  {
    name: "mail-mcp",
    repo: github + "mail-mcp",
    screenshots: [
      {
        src: "/screenshots/mail-mcp.svg",
        alt: "Tool reference for mailbox search, reading and drafts",
      },
    ],
    details:
      "Search across IMAP mailboxes, organize messages and save drafts. Enable SMTP sending when your assistant needs to reply.",
    description: "Read and send mail over IMAP and SMTP.",
    category: "MCP",
  },
  {
    name: "myclip",
    displayName: "MyClip",
    repo: github + "myclip",
    screenshots: [
      {
        src: "/screenshots/myclip.png",
        alt: "MyClip clipboard history with a launch checklist selected in the preview pane",
        caption: "Clipboard history",
      },
      {
        src: "/screenshots/myclip-ocr.webp",
        alt: "MyClip showing an image result matched by text inside it",
        caption: "Search text inside images",
      },
    ],
    details:
      "Find copied text and images in a local clipboard history on macOS, Linux and Windows. Search text inside screenshots when local OCR is available.",
    description: "Keep clipboard history on macOS, Linux and Windows.",
    category: "Dev tools",
  },
  {
    name: "gmail-mcp",
    repo: github + "gmail-mcp",
    screenshots: [
      {
        src: "/screenshots/gmail-mcp.svg",
        alt: "Tool reference for Gmail threads, messages, labels and drafts",
      },
    ],
    details:
      "Connect multiple Gmail accounts to your assistant. Search threads, manage labels and choose whether the assistant can draft or send mail.",
    description: "Connect Gmail to an MCP client.",
    category: "MCP",
  },
  {
    name: "kiss-review",
    repo: github + "kiss-review",
    screenshots: [
      {
        src: "/screenshots/kiss-review.svg",
        alt: "Command options for previewing and exporting pull request reviews",
      },
    ],
    details:
      "Review changes on GitHub, GitLab or GitLob with one model or a panel of reviewers. Preview findings locally, run a GitHub Action or connect a webhook.",
    description: "Review pull requests with one or more AI models.",
    category: "Dev tools",
  },
  {
    name: "ai-smart-router",
    displayName: "AI Smart Router",
    repo: github + "ai-smart-router",
    screenshots: [
      {
        src: "/screenshots/ai-smart-router-home.webp",
        alt: "AI Smart Router model routing overview",
      },
    ],
    details:
      "Send OpenAI-compatible requests to different providers. Set cost and latency preferences, compare model performance and test routing changes before rolling them out.",
    description: "Route AI requests by cost, latency and model capabilities.",
    category: "Agents",
  },
  {
    name: "flarecrawl",
    displayName: "Flarecrawl",
    repo: github + "flarecrawl",
    category: "Dev tools",
    description: "Try a crawl and inspect the data extracted from a page.",
    details:
      "Enter a URL in the playground to scrape a page, crawl a site or map its links. Inspect the response before integrating the API.",
    href: "https://crawl.l92-labs.com/playground",
    screenshots: [
      {
        src: "/screenshots/flarecrawl-home.webp",
        alt: "Flarecrawl playground with URL input and crawl options",
      },
    ],
  },
  {
    name: "domain-idea-agent",
    displayName: "Domain Idea Agent",
    repo: github + "domain-idea-agent",
    category: "Agents",
    description: "Turn a project idea into domain names and a brand kit.",
    details:
      "Describe your project to get a ranked shortlist of available domain names and a matching brand kit.",
    href: "https://domain-agent.l92-labs.com",
    screenshots: [
      {
        src: "/screenshots/domain-idea-agent-home.png",
        alt: "Domain Idea Agent showing a generated brand concept",
      },
    ],
  },
];
