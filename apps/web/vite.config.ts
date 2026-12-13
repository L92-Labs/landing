import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { cdnAdapter } from "@vinext/cloudflare/cache/cdn-adapter";
import { loadGitHubMetadata } from "./scripts/github-metadata.ts";

async function metadata() {
  if (process.env.L92_USE_SNAPSHOT === "1") {
    return JSON.parse(readFileSync(new URL("./public/catalog.json", import.meta.url), "utf8"));
  }
  return loadGitHubMetadata();
}

export default defineConfig(async ({ command }) => ({
  define: command === "build"
    ? { __GITHUB_METADATA__: JSON.stringify(await metadata()) }
    : {},
  // Vinext verifies Worker module reachability before promoting a staged build.
  environments: { rsc: { build: { manifest: true } } },
  plugins: [
    vinext({
      cache: { cdn: cdnAdapter() },
    }),
    cloudflare({
      viteEnvironment: {
        name: "rsc",
        childEnvironments: ["ssr"],
      },
    }),
  ],
}));
