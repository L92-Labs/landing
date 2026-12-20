import { Metrics } from "./metrics";
import Directory from "./directory";

export const metadata = {
  alternates: { canonical: "/", types: { "application/rss+xml": "/releases.xml" } },
};

export default function Page() {
  return (
    <main>
      <Metrics project="home" />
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
        <footer>
          L92 Labs<a href="/releases.xml">Releases (RSS)</a><a href="https://github.com/L92-Labs">View organization ↗</a>
        </footer>
      </section>
    </main>
  );
}
