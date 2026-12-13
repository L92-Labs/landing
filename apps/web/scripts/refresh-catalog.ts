import { appendFile, writeFile } from "node:fs/promises";
import { isDeepStrictEqual } from "node:util";
import { loadGitHubMetadata } from "./github-metadata.ts";

const scheduled = process.env.GITHUB_EVENT_NAME === "schedule";
const metadata = await loadGitHubMetadata(true);
let deploy = true;
if (scheduled) {
  const response = await fetch("https://l92-labs.com/catalog.json", {
    cache: "no-store", signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Live catalog returned ${response.status}`);
  deploy = !isDeepStrictEqual(metadata, await response.json());
}
await writeFile("public/catalog.json", JSON.stringify(metadata) + "\n");
if (process.env.GITHUB_OUTPUT) {
  await appendFile(process.env.GITHUB_OUTPUT, `deploy=${deploy}\n`);
}
console.log(deploy ? "Catalog ready for deployment." : "No catalog changes today.");
