type Project = {
  name: string;
  tagline: string;
  href?: string;
  repo?: string;
  screenshot: string;
};

const projects: Project[] = [
  {
    name: "Agentdrop",
    tagline:
      "Open-source artifact hosting for AI agents — images, video, HTML, PDF, and Markdown with shareable links. Self-host it on Cloudflare in one click.",
    href: "https://drop.l92-labs.com",
    repo: "https://github.com/L92-Labs/agentdrop",
    screenshot: "/screenshots/agentdrop-home.webp",
  },
  {
    name: "Flarecrawl",
    tagline:
      "A Cloudflare-native scrape, crawl, map, and extract API with a public playground.",
    href: "https://crawl.l92-labs.com/playground",
    screenshot: "/screenshots/flarecrawl-home.webp",
  },
  {
    name: "Domain Idea Agent",
    tagline:
      "Turn a one-line idea into ranked, available domain names and a brand kit — usable by humans and agents over MCP.",
    href: "https://domain-agent.l92-labs.com",
    screenshot: "/screenshots/domain-idea-agent-home.png",
  },
  {
    name: "AI Smart Router",
    tagline:
      "OpenAI-compatible routing that picks the cheapest eligible model per request — policy, experiments, and adaptive control on Cloudflare.",
    screenshot: "/screenshots/ai-smart-router-home.webp",
  },
  {
    name: "Payetonhook",
    tagline:
      "Webhook relay and testing platform — durable ingestion, fan-out delivery, retries, replay, and a local dev tunnel.",
    href: "https://payetonhook.l92-labs.com",
    repo: "https://github.com/L92-Labs/payetonhook",
    screenshot: "/screenshots/payetonhook-home.png",
  },
];

const openSourceTools = [
  {
    name: "db-mcp",
    description: "Connect an assistant to Postgres or BigQuery.",
    guide: "https://github.com/L92-Labs/db-mcp#quick-start-published-image",
  },
  {
    name: "mail-mcp",
    description: "Connect an assistant to an IMAP and SMTP mailbox.",
    guide: "https://github.com/L92-Labs/mail-mcp#quick-start-build-with-docker",
  },
  {
    name: "MyClip",
    description: "Keep clipboard history locally on macOS or Linux.",
    guide: "https://github.com/L92-Labs/myclip#quick-start",
  },
  {
    name: "Gmail MCP",
    description: "Set up the L92 Labs fork of the Gmail connector.",
    guide: "https://github.com/L92-Labs/gmail-mcp#installation",
  },
];

export default function Page() {
  return (
    <main>
      <div className="wrap">
        <nav className="nav">
          <a className="brand" href="/">
            <img src="/logo.png" alt="" />
            L92 LABS
          </a>
          <div className="nav-links">
            <a href="https://github.com/L92-Labs">GitHub</a>
          </div>
        </nav>

        <section className="hero">
          <img className="hero-logo" src="/logo.png" alt="L92 Labs" />
          <div className="hero-copy">
            <h1>
              Cloudflare-native tools for{" "}
              <span className="hero-accent">AI agents</span>
            </h1>
            <p>
              Small, sharp products that agents and the people who run them can
              reach for directly — artifact hosting, web crawling, domain naming,
              model routing, and webhook relay, all built on Cloudflare Workers.
            </p>
          </div>
        </section>

        <section className="projects">
          {projects.map((p) => (
            <article className="card" key={p.name}>
              {p.href ? (
                <a className="card-shot" href={p.href}>
                  <img src={p.screenshot} alt={`${p.name} screenshot`} />
                </a>
              ) : (
                <div className="card-shot">
                  <img src={p.screenshot} alt={`${p.name} screenshot`} />
                </div>
              )}
              <div className="card-body">
                <h2>{p.name}</h2>
                <p>{p.tagline}</p>
                <div className="card-links">
                  {p.href ? (
                    <a className="primary" href={p.href}>
                      Open →
                    </a>
                  ) : (
                    <span className="secondary">Private console</span>
                  )}
                  {p.repo && (
                    <a className="secondary" href={p.repo}>
                      Source
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </section>

        <section className="projects" aria-label="Open-source tool quickstarts">
          {openSourceTools.map(({ name, description, guide }) => (
            <article className="card" key={name}>
              <div className="card-body">
                <h2>{name}</h2>
                <p>{description}</p>
                <div className="card-links">
                  <a className="primary" href={guide} aria-label={`Quickstart for ${name}`}>
                    Quickstart →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <footer className="footer">
          <span>© {new Date().getFullYear()} L92 Labs</span>
          <a href="https://github.com/L92-Labs">github.com/L92-Labs</a>
        </footer>
      </div>
    </main>
  );
}
