import assert from "node:assert/strict";
import { test } from "node:test";
import { repositories } from "../app/catalog.ts";
import { fallbackMetadata } from "../app/github-metadata.ts";
import { loadGitHubMetadata } from "./github-metadata.ts";

function mockCatalog(t, release) {
  t.mock.method(globalThis, "fetch", async (url) => {
    if (url.includes("/orgs/")) {
      return Response.json(repositories.map(({ name }) => ({
        name, private: false, stargazers_count: 123,
      })));
    }
    return release(url);
  });
}

test("only public releases are included, with newest first", async (t) => {
  mockCatalog(t, () => Response.json([
    { draft: true, tag_name: "draft", published_at: "2026-12-04" },
    { draft: false, tag_name: "v1", published_at: "2026-12-01", prerelease: false },
    { draft: false, tag_name: "v2", published_at: "2026-12-03", prerelease: true },
  ]));
  const data = await loadGitHubMetadata(true);
  assert.equal(Object.keys(data).length, repositories.length);
  assert.deepEqual(data.myclip, {
    stars: 123, release: { tag: "v2", date: "2026-12-03", prerelease: true },
  });
});

test("incomplete release requests stop publication", async (t) => {
  mockCatalog(t, (url) => url.includes("/myclip/") ? new Response(null, { status: 503 }) : Response.json([]));
  await assert.rejects(loadGitHubMetadata(true), /503/);
  const data = await loadGitHubMetadata();
  assert.deepEqual(data.myclip.release, fallbackMetadata.myclip.release);
});

test("production does not silently reuse data for missing projects", async (t) => {
  t.mock.method(globalThis, "fetch", async () => Response.json([]));
  await assert.rejects(loadGitHubMetadata(true), /Missing public repository/);
});

test("production rejects malformed star counts", async (t) => {
  t.mock.method(globalThis, "fetch", async () =>
    Response.json(repositories.map(({ name }) => ({ name, private: false, stargazers_count: -1 })))
  );
  await assert.rejects(loadGitHubMetadata(true), /Invalid star count/);
});

import { packages } from "../app/downloads.ts";
import { quickStarts } from "../app/quick-starts.ts";
import { validEvent } from "../app/events.ts";

test("each project has a guide and two distinct related tools", () => {
  const names = repositories.map((r) => r.name);
  assert.deepEqual(Object.keys(quickStarts).sort(), names.sort());
  for (const name of names) {
    const { steps, related } = quickStarts[name];
    assert.ok(steps.length >= 2);
    assert.equal(new Set(related).size, 2);
    assert.ok(related.every((slug) => names.includes(slug) && slug !== name));
  }
});

test("download links require an uploaded asset for this release", async (t) => {
  mockCatalog(t, () => Response.json([{
    tag_name: "v1.2.3", published_at: "2026-12-10", prerelease: true,
    assets: [
      { name: "myclip-1.2.3-macos-universal.dmg", state: "uploaded" },
      { name: "myclip-1.2.3-linux-amd64.deb", state: "starter" },
      { name: "myclip-1.0.0-linux-amd64.deb", state: "uploaded" },
    ],
  }]));
  const data = await loadGitHubMetadata(true);
  assert.deepEqual(packages("myclip", data.myclip.release), [["macOS", "Universal DMG", "myclip-1.2.3-macos-universal.dmg"]]);
  assert.deepEqual(packages("mcpbridge", data.mcpbridge.release), []);
  assert.deepEqual(packages("myclip", undefined), []);
});

test("usage events allow only known actions and projects", () => {
  assert.deepEqual(validEvent("myclip/download"), { project: "myclip", action: "download" });
  for (const value of ["unknown/view", "home/demo", "myclip/download/user", "myclip/message", "toString/view"])
    assert.equal(validEvent(value), undefined);
});

import { releaseFeed } from "../app/release-feed.ts";

test("RSS orders releases, escapes text, labels previews and skips missing releases", () => {
  const metadata = {
    myclip: { release: { tag: "v2&<test>", date: "2026-12-13", prerelease: true } },
    agentdrop: { release: { tag: "v1", date: "2026-11-20", prerelease: false } },
  };
  const feed = releaseFeed(metadata);
  assert.equal(feed.split("<item>").length, 3);
  assert.ok(feed.includes("v2&amp;&lt;test&gt; (preview)"));
  assert.ok(feed.includes("/myclip/releases/tag/v2%26%3Ctest%3E"));
  assert.ok(feed.indexOf("MyClip") < feed.indexOf("Agentdrop"));
  assert.equal(feed, releaseFeed({ ...metadata, agentdrop: { ...metadata.agentdrop, stars: 8 } }));
});
