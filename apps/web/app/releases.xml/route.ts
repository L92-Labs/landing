import { githubMetadata } from "../github-metadata";
import { releaseFeed } from "../release-feed";

export function GET() {
  return new Response(releaseFeed(githubMetadata), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
