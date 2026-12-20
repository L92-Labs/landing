import { repositories } from "./catalog.ts";
import type { GitHubMetadata } from "./github-metadata.ts";
import { siteOrigin } from "./site.ts";

function xml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

export function releaseFeed(metadata: GitHubMetadata) {
  const items = repositories.flatMap((tool) => {
    const release = metadata[tool.name]?.release;
    if (!release) return [];
    const url = xml(tool.repo + "/releases/tag/" + encodeURIComponent(release.tag));
    const title = (tool.displayName ?? tool.name) + " " + release.tag + (release.prerelease ? " (preview)" : "");
    return [{
      date: release.date,
      item: `<item><title>${xml(title)}</title><link>${url}</link><guid>${url}</guid>
<description>${xml(tool.description)}</description><pubDate>${new Date(release.date).toUTCString()}</pubDate></item>`,
    }];
  }).sort((a, b) => b.date.localeCompare(a.date));

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>L92 Labs releases</title><link>${siteOrigin}/</link>
<atom:link href="${siteOrigin}/releases.xml" rel="self" type="application/rss+xml"/>
<description>Latest public release or preview of each L92 Labs tool.</description>
${items.map(({ item }) => item).join("\n")}
</channel></rss>`;
}
