"use client";
import { useEffect, useRef, useState } from "react";
import { repositories, type Tool } from "./catalog";
import { githubMetadata, type RepositoryMetadata } from "./github-metadata";

const hostedTools = repositories.filter((tool) => tool.href);
const filters = ["All", ...new Set(repositories.map((tool) => tool.category))];
const starCount = new Intl.NumberFormat("en");
const releaseDate = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "UTC" });

function Stars({ metadata }: { metadata?: RepositoryMetadata }) {
  const count = metadata?.stars;
  if (count === undefined) return null;
  return <small>{starCount.format(count)} {count === 1 ? "star" : "stars"}</small>;
}

export default function Directory() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<Tool | null>(null);
  const [shotIndex, setShotIndex] = useState(0);

  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);

  function preview(tool: Tool, event: React.MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    setShotIndex(0);
    setSelected(tool);
  }

  const shots = selected?.screenshots ?? [];
  const shot = shots[shotIndex];
  const metadata = selected ? githubMetadata[selected.name] : undefined;
  const release = metadata?.release;

  function changeShot(offset: number) {
    setShotIndex((index) => (index + offset + shots.length) % shots.length);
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
          <img src={repo.screenshots[0].src} alt="" loading="lazy" />
          <b>{repo.name}</b>
          <span className="repo-description">{repo.description}</span>
          <div className="repo-meta">
            <small>{repo.category}</small>
            <Stars metadata={githubMetadata[repo.name]} />
          </div>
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
            <img src={tool.screenshots[0].src} alt="" loading="lazy" />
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
        {selected && shot && (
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
            <figure className="tool-screenshot">
              <img src={shot.src} alt={shot.alt} />
              {shots.length > 1 && (
                <figcaption className="screenshot-controls">
                  <button type="button" aria-label="Previous screenshot" onClick={() => changeShot(-1)}>
                    Previous
                  </button>
                  <span className="screenshot-caption" aria-live="polite">
                    {shot.caption} <small>{shotIndex + 1} / {shots.length}</small>
                  </span>
                  <button type="button" aria-label="Next screenshot" onClick={() => changeShot(1)}>
                    Next
                  </button>
                </figcaption>
              )}
            </figure>
            <div className="tool-meta">
              <span className="tag">{selected.category}</span>
              <Stars metadata={metadata} />
            </div>
            <p>{selected.details}</p>
            <div className="tool-release">
              {release ? (
                <>
                  <a href={`${selected.repo}/releases/tag/${encodeURIComponent(release.tag)}`}>
                    {release.prerelease ? "Latest prerelease" : "Latest release"} {release.tag} ↗
                  </a>
                  <time dateTime={release.date}>{releaseDate.format(new Date(release.date))}</time>
                </>
              ) : (
                <a href={`${selected.repo}/releases`}>GitHub releases ↗</a>
              )}
            </div>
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
