export type RepositoryMetadata = {
  stars?: number;
  release?: {
    tag: string;
    date: string;
    prerelease: boolean;
  };
};

export type GitHubMetadata = Record<string, RepositoryMetadata | undefined>;

// Public GitHub data captured on 2026-12-13 for offline builds and local dev.
export const fallbackMetadata: GitHubMetadata = {
  "agentdrop": {
    "stars": 0,
    "release": {
      "tag": "v1.0.1",
      "date": "2026-11-20",
      "prerelease": false
    }
  },
  "payetonhook": {
    "stars": 0
  },
  "mcpbridge": {
    "stars": 0,
    "release": {
      "tag": "v0.2.1",
      "date": "2026-12-13",
      "prerelease": false
    }
  },
  "db-mcp": {
    "stars": 0,
    "release": {
      "tag": "v0.1.1",
      "date": "2026-12-13",
      "prerelease": false
    }
  },
  "mail-mcp": {
    "stars": 0,
    "release": {
      "tag": "v0.4.1",
      "date": "2026-12-13",
      "prerelease": false
    }
  },
  "myclip": {
    "stars": 0,
    "release": {
      "tag": "v0.1.1",
      "date": "2026-12-13",
      "prerelease": true
    }
  },
  "gmail-mcp": {
    "stars": 0,
    "release": {
      "tag": "v0.3.0-l92.0",
      "date": "2026-12-13",
      "prerelease": true
    }
  },
  "kiss-review": {
    "stars": 0,
    "release": {
      "tag": "v0.1.0",
      "date": "2026-12-13",
      "prerelease": false
    }
  },
  "ai-smart-router": {
    "stars": 0
  },
  "flarecrawl": {
    "stars": 0
  },
  "domain-idea-agent": {
    "stars": 0
  }
};

declare const __GITHUB_METADATA__: GitHubMetadata | undefined;

export const githubMetadata =
  typeof __GITHUB_METADATA__ === "undefined"
    ? fallbackMetadata
    : __GITHUB_METADATA__;
