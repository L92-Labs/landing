import { repositories } from "../app/catalog.ts";
import {
  fallbackMetadata,
  type GitHubMetadata,
  type RepositoryMetadata,
} from "../app/github-metadata.ts";

const organization = "L92-Labs";

type PublicRepository = { name: string; private: boolean; stargazers_count: number };
type Release = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  assets?: { name: string; state: string }[];
};

export async function loadGitHubMetadata(strict = false): Promise<GitHubMetadata> {
  if (process.env.L92_GITHUB_OFFLINE === "1") return fallbackMetadata;

  // One time budget covers the listing and every release request.
  const signal = AbortSignal.timeout(4000);
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2026-03-10",
  };
  if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;

  async function get<T>(path: string): Promise<T> {
    const response = await fetch(`https://api.github.com${path}`, { headers, signal });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    return response.json() as Promise<T>;
  }

  let publicRepos: PublicRepository[];
  try {
    publicRepos = await get(`/orgs/${organization}/repos?type=public&per_page=100`);
    if (!Array.isArray(publicRepos)) throw new Error("Expected a repository list");
  } catch (error) {
    if (strict) throw error;
    console.warn("GitHub repository listing unavailable. Using catalog snapshot.");
    return fallbackMetadata;
  }

  const publicReposByName = new Map(
    publicRepos.filter((repo) => repo.private === false).map((repo) => [repo.name, repo]),
  );
  const entries = await Promise.all(repositories.map(async ({ name }) => {
    const snapshot = fallbackMetadata[name];
    const repo = publicReposByName.get(name);
    if (!repo && strict) throw new Error(`Missing public repository: ${name}`);
    if (!repo) return [name, snapshot] as const;

    if (strict && (!Number.isSafeInteger(repo.stargazers_count) || repo.stargazers_count < 0)) {
      throw new Error(`Invalid star count for ${name}`);
    }
    const metadata: RepositoryMetadata = {
      stars: Number.isSafeInteger(repo.stargazers_count) && repo.stargazers_count >= 0
        ? repo.stargazers_count
        : snapshot?.stars,
    };
    try {
      const releases = await get<Release[]>(
        `/repos/${organization}/${encodeURIComponent(name)}/releases?per_page=10`,
      );
      const latest = releases
        .filter((release) =>
          !release.draft && release.tag_name && Number.isFinite(Date.parse(release.published_at ?? "")),
        )
        .sort((a, b) => Date.parse(b.published_at ?? "") - Date.parse(a.published_at ?? ""))[0];

      if (latest?.published_at) {
        metadata.release = {
          tag: latest.tag_name,
          date: latest.published_at.slice(0, 10),
          prerelease: latest.prerelease,
          ...(latest.assets?.length && ["myclip", "mcpbridge"].includes(name) ? {
            assets: latest.assets.filter((asset) => asset.state === "uploaded").map((asset) => asset.name),
          } : {}),
        };
      }
    } catch (error) {
      if (strict) throw error;
      console.warn(`GitHub releases unavailable for ${name}. Using catalog snapshot.`);
      metadata.release = snapshot?.release;
    }
    return [name, metadata] as const;
  }));

  return Object.fromEntries(entries);
}
