import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { cdnAdapter } from "@vinext/cloudflare/cache/cdn-adapter";
import { loadGitHubMetadata } from "./scripts/github-metadata.ts";

export default defineConfig(async ({ command }) => ({
  define: command === "build"
    ? { __GITHUB_METADATA__: JSON.stringify(await loadGitHubMetadata()) }
    : {},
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
