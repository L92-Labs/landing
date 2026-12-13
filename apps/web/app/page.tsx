import Directory from "./directory";

const hostedTools = [
  {
    name: "Agentdrop",
    description: "Publish files and HTML previews with a shareable link.",
    href: "https://drop.l92-labs.com",
    screenshot: "/screenshots/agentdrop-home.webp",
  },
  {
    name: "Payetonhook",
    description: "Capture webhooks, inspect deliveries and replay requests.",
    href: "https://payetonhook.l92-labs.com",
    screenshot: "/screenshots/payetonhook-home.png",
  },
  {
    name: "Flarecrawl",
    description: "Try a crawl and inspect the data extracted from a page.",
    href: "https://crawl.l92-labs.com/playground",
    screenshot: "/screenshots/flarecrawl-home.webp",
  },
  {
    name: "Domain Idea Agent",
    description: "Turn a project idea into domain names and a brand kit.",
    href: "https://domain-agent.l92-labs.com",
    screenshot: "/screenshots/domain-idea-agent-home.png",
  },
];

export default function Page() {
  return (
    <main>
      <section>
        <header>
          <div className="brand">
            <i></i>L92 Labs
          </div>
          <nav aria-label="Main">
            <a href="#hosted">Hosted tools</a>
            <a href="https://github.com/L92-Labs">GitHub ↗</a>
          </nav>
        </header>
        <div className="hero">
          <div>
            <h1>
              Open tools for
              <br />
              developers
              <br />
              and <em>agents.</em>
            </h1>
            <p>
              Share an agent’s output, replay a webhook or connect an assistant
              to your database.
            </p>
            <a className="cta" href="#repos">
              Browse repositories ↓
            </a>
          </div>
          <img src="/modules.svg" width="400" height="340" alt="" />
        </div>
        <Directory />
        <nav id="hosted" aria-labelledby="hosted-title">
          <h2 className="tag" id="hosted-title">
            Hosted tools / {String(hostedTools.length).padStart(2, "0")}
          </h2>
          {hostedTools.map((tool) => (
            <a className="preview" key={tool.name} href={tool.href}>
              <img src={tool.screenshot} alt="" loading="lazy" />
              <b>{tool.name}</b>
              <strong aria-hidden="true">↗</strong>
              <span>{tool.description}</span>
            </a>
          ))}
        </nav>
        <footer>
          L92 Labs<a href="https://github.com/L92-Labs">View organization ↗</a>
        </footer>
      </section>
    </main>
  );
}
