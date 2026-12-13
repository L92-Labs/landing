"use client";
import { useEffect, useState } from "react";
import { count } from "./metrics";
import type { RepositoryMetadata } from "./github-metadata";
import { packages } from "./downloads";

export function Downloads({ project, repo, release }: {
  project: string; repo: string; release: RepositoryMetadata["release"];
}) {
  const [os, setOs] = useState("");
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/Android|iPhone|iPad|Mobile/.test(ua)) return;
    setOs(/Macintosh/.test(ua) ? "macOS" : /Windows/.test(ua) ? "Windows" : /Linux/.test(ua) ? "Linux" : "");
  }, []);
  const files = packages(project, release);
  if (!release || !files.length) return null;
  const systems = [...new Set(files.map(([system]) => system))];
  systems.sort((a, b) => Number(b === os) - Number(a === os));
  return (
    <div className="downloads" id="downloads">
      <h2>Downloads <small>{release.tag}{release.prerelease && " · Preview"}</small></h2>
      {systems.map((system) => (
        <div key={system}>
          <b>{system}</b>
          {files.filter(([name]) => name === system).map(([, label, file]) => (
            <a key={file} data-action="download" href={repo + "/releases/download/" + release.tag + "/" + file}>{label} ↓</a>
          ))}
        </div>
      ))}
      {project === "myclip" && <p>The macOS build is not notarized. Windows builds are unsigned.</p>}
      <a data-action="github" href={repo + "/releases/tag/" + release.tag}>All files and checksums ↗</a>
    </div>
  );
}

export function Command({ project, command }: { project: string; command: string }) {
  const [label, setLabel] = useState("Copy");
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setLabel("Copied");
      count(project, "copy");
    } catch {
      setLabel("Select the text to copy");
    }
  }
  return (
    <div className="command">
      <code>{command}</code>
      <button type="button" aria-live="polite" onClick={copy} onBlur={() => setLabel("Copy")}>{label}</button>
    </div>
  );
}
