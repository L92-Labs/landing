import Directory from "./directory";
export default function Page() {
  return (
    <main>
      <section>
        <header>
          <div className="brand">
            <i></i>L92 Labs
          </div>
          <nav>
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
        <nav className="links" aria-label="Hosted tools">
          <span>Hosted tools</span>
          <a href="https://drop.l92-labs.com">Agentdrop ↗</a>
          <a href="https://payetonhook.l92-labs.com">Payetonhook ↗</a>
          <a href="https://crawl.l92-labs.com/playground">Flarecrawl ↗</a>
          <a href="https://domain-agent.l92-labs.com">Domain Idea Agent ↗</a>
        </nav>
        <footer>
          L92 Labs<a href="https://github.com/L92-Labs">View organization ↗</a>
        </footer>
      </section>
    </main>
  );
}
