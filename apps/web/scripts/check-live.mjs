import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

const origin = new URL(process.argv[2] ?? "https://l92-labs.com");
const expected = JSON.parse(await readFile("public/catalog.json", "utf8"));

async function get(path) {
  const url = new URL(path, origin);
  assert.equal(url.origin, origin.origin);
  const response = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!response.ok) throw new Error(`${path} returned ${response.status}`);
  return response;
}

async function verify() {
  assert.deepEqual(await (await get("/catalog.json")).json(), expected);
  const html = await (await get("/")).text();
  assert.equal(html.match(/class="repo"/g)?.length, Object.keys(expected).length);
  const sitemap = await (await get("/sitemap.xml")).text();
  const rss = await get("/releases.xml");
  assert.match(rss.headers.get("content-type") ?? "", /application\/rss\+xml/);
  const feed = await rss.text();
  assert.ok(feed.includes("<channel>"));
  assert.equal(feed.split("<item>").length - 1, Object.values(expected).filter((entry) => entry.release).length);
  for (const name of Object.keys(expected)) {
    const path = `/projects/${name}`;
    assert.ok(html.includes(`href="${path}"`), `Missing project link ${path}`);
    assert.ok(sitemap.includes(`https://l92-labs.com${path}</loc>`), `Missing sitemap entry ${path}`);
  }
  const assets = [...html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+\.(?:js|css))"/g)];
  assert.ok(assets.length, "No static bundles in homepage");
  await Promise.all([...new Set(assets.map(([, path]) => path))].map(async (path) => {
    const asset = await get(path);
    assert.match(asset.headers.get("content-type") ?? "", /javascript|text\/css/);
    await asset.body?.cancel();
  }));
}

for (let attempt = 1; ; attempt++) {
  try {
    await verify();
    console.log("Live catalog and static bundles verified.");
    break;
  } catch (error) {
    if (attempt === 6) throw error;
    console.warn(`Probe ${attempt} failed: ${error.message}`);
    await delay(5000);
  }
}
