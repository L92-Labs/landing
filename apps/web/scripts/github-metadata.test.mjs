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
