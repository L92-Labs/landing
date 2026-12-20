import { readFile, writeFile } from "node:fs/promises";
import { repositories } from "../app/catalog.ts";
import { projectPath, siteOrigin } from "../app/site.ts";
import type { GitHubMetadata } from "../app/github-metadata.ts";

const metadata: GitHubMetadata = JSON.parse(await readFile("public/catalog.json", "utf8"));
const prompts: Record<string, string> = {
  myclip: "Copy a line of text, open MyClip and press Ctrl+Space to preview it. Which installation step was hardest?",
  agentdrop: "Preview a sample file and simulate its expiry without uploading anything. Is it clear when access ends?",
  payetonhook: "Find a failed delivery and simulate a replay without sending a webhook. What would you check next?",
};

const drafts = repositories.map((tool) => {
  const name = tool.displayName ?? tool.name;
  const guide = siteOrigin + projectPath(tool.name);
  const release = metadata[tool.name]?.release;
  const action = tool.demo ?? tool.href ?? guide;
  return [
    "## " + name,
    "I work on " + name + " at L92 Labs. " + tool.description,
    prompts[tool.name] ?? tool.details,
    "Try it → " + action,
    action === guide ? "" : "Setup → " + guide,
    "Source → " + tool.repo,
    "Screenshot → " + siteOrigin + tool.screenshots[0].src,
    release ? (release.prerelease ? "Preview" : "Release") + " → " + tool.repo + "/releases/tag/" + encodeURIComponent(release.tag) : "",
  ].filter(Boolean).join("\n\n");
});
await writeFile("launch-drafts.md", [
  "# L92 Labs · drafts for review",
  "Check channel rules, confirm the release and use your own voice. No posts have been sent.",
  ...drafts,
].join("\n\n") + "\n");
