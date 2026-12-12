"use client";
import { useState } from "react";
const repositories = [
  {
    name: "agentdrop",
    description: "Share files and live HTML previews from AI agents.",
    category: "Agents",
  },
  {
    name: "payetonhook",
    description: "Test, relay and replay webhooks.",
    category: "Dev tools",
  },
  {
    name: "db-mcp",
    description: "Query Postgres and BigQuery from an assistant.",
    category: "MCP",
  },
  {
    name: "mail-mcp",
    description: "Read and send mail over IMAP and SMTP.",
    category: "MCP",
  },
  {
    name: "myclip",
    description: "Keep clipboard history on your Mac or Linux machine.",
    category: "Dev tools",
  },
  {
    name: "gmail-mcp",
    description: "Connect Gmail to an MCP client.",
    category: "MCP",
  },
];
export default function Directory() {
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
          {["All", "Agents", "MCP", "Dev tools"].map((option) => (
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
          href={`https://github.com/L92-Labs/${repo.name}`}
        >
          <b>{repo.name}</b>
          <span>{repo.description}</span>
          <small>{repo.category}</small>
          <strong aria-hidden="true">↗</strong>
        </a>
      ))}
    </>
  );
}
