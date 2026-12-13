export type RepositoryMetadata = {
  stars?: number;
  release?: {
    tag: string;
    date: string;
    prerelease: boolean;
    assets?: string[];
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
      "prerelease": false,
      "assets": [
        "mcpbridge-aarch64-apple-darwin.tar.gz",
        "mcpbridge-aarch64-unknown-linux-musl.tar.gz",
        "mcpbridge-x86_64-apple-darwin.tar.gz",
        "mcpbridge-x86_64-pc-windows-msvc.zip",
        "mcpbridge-x86_64-unknown-linux-musl.tar.gz",
        "SHA256SUMS"
      ]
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
      "prerelease": true,
      "assets": [
        "myclip-0.1.1-linux-amd64.deb",
        "myclip-0.1.1-linux-amd64.tar.gz",
        "myclip-0.1.1-linux-arm64.deb",
        "myclip-0.1.1-linux-arm64.tar.gz",
        "myclip-0.1.1-macos-universal.dmg",
        "myclip-0.1.1-macos-universal.zip",
        "myclip-0.1.1-windows-amd64-setup.exe",
        "myclip-0.1.1-windows-amd64.zip",
        "SHA256SUMS"
      ]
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
