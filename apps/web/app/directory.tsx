"use client";
import { useEffect, useRef, useState } from "react";

type Tool = {
  name: string;
  description: string;
  category: string;
  screenshot: string;
  alt: string;
  details: string;
  href?: string;
  repo: string;
  displayName?: string;
};

const github = "https://github.com/L92-Labs/";

const agentdrop: Tool = {
  name: "agentdrop",
  displayName: "Agentdrop",
  repo: github + "agentdrop",
  screenshot: "/screenshots/agentdrop-home.webp",
  alt: "Agentdrop file hosting homepage",
  details:
    "Upload HTML, images, PDFs or video from an agent and share a preview link. You can also host Agentdrop on Cloudflare.",
  href: "https://drop.l92-labs.com",
  description: "Share files and live HTML previews from AI agents.",
  category: "Agents",
};

const payetonhook: Tool = {
  name: "payetonhook",
  displayName: "Payetonhook",
  repo: github + "payetonhook",
  screenshot: "/screenshots/payetonhook-home.png",
  alt: "Payetonhook webhook relay homepage",
  details:
    "Capture incoming webhooks, inspect delivery attempts and replay failed requests against a local or hosted endpoint.",
  href: "https://payetonhook.l92-labs.com",
  description: "Test, relay and replay webhooks.",
  category: "Dev tools",
};

const repositories: Tool[] = [
  agentdrop,
  payetonhook,
  {
    name: "mcpbridge",
    repo: github + "mcpbridge",
    screenshot: "/screenshots/mcpbridge.svg",
    alt: "MCP bridge command options for local and remote servers",
    details:
      "Run a local stdio server over Streamable HTTP, SSE or WebSocket. Connect a remote HTTP or SSE server to a client that expects stdio. Both directions use the same Rust binary.",
    description: "Bridge local and remote MCP servers.",
    category: "MCP",
  },
  {
    name: "db-mcp",
    repo: github + "db-mcp",
    screenshot: "/screenshots/db-mcp.svg",
    alt: "Tool reference for schemas, columns and SQL queries",
    details:
      "Explore schemas, inspect tables and run SQL from an MCP client connected to Postgres, MySQL or BigQuery.",
    description: "Query Postgres, MySQL and BigQuery from an assistant.",
    category: "MCP",
  },
  {
    name: "mail-mcp",
    repo: github + "mail-mcp",
    screenshot: "/screenshots/mail-mcp.svg",
    alt: "Tool reference for mailbox search, reading and drafts",
    details:
      "Search across IMAP mailboxes, organize messages and save drafts. Enable SMTP sending when your assistant needs to reply.",
    description: "Read and send mail over IMAP and SMTP.",
    category: "MCP",
  },
  {
    name: "myclip",
    repo: github + "myclip",
    screenshot: "/screenshots/myclip.png",
    alt: "MyClip clipboard history with a launch checklist selected in the preview pane",
    details:
      "Find copied text and images in a local clipboard history on macOS or Linux. Search text inside screenshots without a cloud account.",
    description: "Keep clipboard history on your Mac or Linux machine.",
    category: "Dev tools",
  },
  {
    name: "gmail-mcp",
    repo: github + "gmail-mcp",
    screenshot: "/screenshots/gmail-mcp.svg",
    alt: "Tool reference for Gmail threads, messages, labels and drafts",
    details:
      "Connect multiple Gmail accounts to your assistant. Search threads, manage labels and choose whether the assistant can draft or send mail.",
    description: "Connect Gmail to an MCP client.",
    category: "MCP",
  },
  {
    name: "kiss-review",
    repo: github + "kiss-review",
    screenshot: "/screenshots/kiss-review.svg",
    alt: "Command options for previewing and exporting pull request reviews",
    details:
      "Review changes on GitHub, GitLab or GitLob with one model or a panel of reviewers. Preview findings locally, run a GitHub Action or connect a webhook.",
    description: "Review pull requests with one or more AI models.",
    category: "Dev tools",
  },
  {
    name: "ai-smart-router",
    repo: github + "ai-smart-router",
    screenshot: "/screenshots/ai-smart-router-home.webp",
    alt: "AI Smart Router model routing overview",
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
    screenshot: "/screenshots/flarecrawl-home.webp",
    alt: "Flarecrawl playground with URL input and crawl options",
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
    screenshot: "/screenshots/domain-idea-agent-home.png",
    alt: "Domain Idea Agent showing a generated brand concept",
  },
];

const hostedTools = repositories.filter((tool) => tool.href);
const filters = ["All", ...new Set(repositories.map((tool) => tool.category))];

export default function Directory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Tool | null>(null);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  function preview(tool: Tool, event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setSelected(tool);
  }

  const [filter, setFilter] = useState("All");
  const visible = repositories.filter(
    (repo) => filter === "All" || repo.category === filter,
  );
  return (
    <>
      <div id="repos" className="line">
        <div className="tag" aria-live="polite">
          Repositories / {String(visible.length).padStart(2, "0")}
        </div>
        <nav aria-label="Filter repositories">
          {filters.map((option) => (
            <button
              key={option}
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </nav>
      </div>
      {visible.map((repo) => (
        <a
          className="repo"
          key={repo.name}
          href={repo.repo}
          aria-haspopup="dialog"
          onClick={(event) => preview(repo, event)}
        >
          <img src={repo.screenshot} alt="" loading="lazy" />
          <b>{repo.name}</b>
          <span>{repo.description}</span>
          <small>{repo.category}</small>
          <strong aria-hidden="true">+</strong>
        </a>
      ))}
      <nav id="hosted" aria-labelledby="hosted-title">
        <h2 className="tag" id="hosted-title">
          Hosted tools / {String(hostedTools.length).padStart(2, "0")}
        </h2>
        {hostedTools.map((tool) => (
          <a
            className="preview"
            key={tool.name}
            href={tool.href}
            aria-haspopup="dialog"
            onClick={(event) => preview(tool, event)}
          >
            <img src={tool.screenshot} alt="" loading="lazy" />
            <b>{tool.displayName ?? tool.name}</b>
            <strong aria-hidden="true">+</strong>
            <span>{tool.description}</span>
          </a>
        ))}
      </nav>
      <dialog
        ref={dialog}
        aria-labelledby="tool-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        {selected && (
          <div className="details">
            <div className="tool-heading">
              <h2 id="tool-title">{selected.displayName ?? selected.name}</h2>
              <button
                aria-label="Close preview"
                onClick={() => dialog.current?.close()}
              >
                ×
              </button>
            </div>
            <img src={selected.screenshot} alt={selected.alt} />
            <div className="tag">{selected.category}</div>
            <p>{selected.details}</p>
            <div className="actions">
              <a className="cta" href={selected.repo}>
                GitHub repository ↗
              </a>
              {selected.href && <a href={selected.href}>Open tool ↗</a>}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
