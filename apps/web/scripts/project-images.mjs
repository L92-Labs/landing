import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { repositories } from "../app/catalog.ts";
import { projectImagePath, siteName } from "../app/site.ts";

const chrome = process.env.CHROME_BIN ?? "chromium";
const publicDir = fileURLToPath(new URL("../public/", import.meta.url));
const tempDir = mkdtempSync(join(tmpdir(), "landing-project-images-"));
const htmlFile = join(tempDir, "card.html");
const screenshotFile = join(tempDir, "card.png");

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function renderCard(project) {
  const name = escapeHtml(project.displayName ?? project.name);
  const description = escapeHtml(project.description);
  const cover = pathToFileURL(join(publicDir, project.screenshots[0].src)).href;

  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>${name} | ${siteName}</title>
<style>
  * { box-sizing: border-box; }
  body {
    width: 1200px;
    height: 630px;
    margin: 0;
    padding: 51px 62px;
    background: #131415;
    color: #f4f4ef;
    font: 24px/1.45 Arial, sans-serif;
  }
  header {
    display: flex;
    align-items: center;
    gap: 14px;
    padding-bottom: 21px;
    border-bottom: 1px solid #ffffff32;
    font-size: 27px;
    font-weight: bold;
    letter-spacing: -0.04em;
  }
  header i {
    width: 34px;
    height: 29px;
    transform: skew(-18deg);
    background: repeating-linear-gradient(90deg, #ff702e 0 7px, transparent 7px 12px);
  }
  main {
    display: grid;
    grid-template-columns: minmax(0, 0.86fr) minmax(0, 1.14fr);
    align-items: center;
    gap: 36px;
    height: 421px;
  }
  h1 {
    margin: 0 0 19px;
    font-size: 64px;
    line-height: 1;
    letter-spacing: -0.055em;
    overflow-wrap: anywhere;
  }
  p {
    margin: 0;
    max-width: 28ch;
    color: #b7b9b9;
  }
  img {
    display: block;
    width: 100%;
    max-height: 389px;
    object-fit: contain;
    background: #191b1e;
    border: 1px solid #ffffff32;
    border-radius: 6px;
  }
</style>
<header><i></i>${siteName}</header>
<main>
  <div><h1>${name}</h1><p>${description}</p></div>
  <img src="${escapeHtml(cover)}" alt="${escapeHtml(project.screenshots[0].alt)}">
</main>
</html>`;
}

try {
  mkdirSync(join(publicDir, "og"), { recursive: true });
  for (const project of repositories) {
    writeFileSync(htmlFile, renderCard(project));
    execFileSync(chrome, [
      "--headless", "--disable-gpu", "--disable-dev-shm-usage", "--no-sandbox",
      "--hide-scrollbars", "--disable-background-networking", "--no-first-run",
      `--user-data-dir=${join(tempDir, "chrome")}`, "--window-size=1200,630",
      `--screenshot=${screenshotFile}`, pathToFileURL(htmlFile).href,
    ], { stdio: ["ignore", "ignore", "pipe"] });
    const output = projectImagePath(project.name);
    execFileSync("ffmpeg", [
      "-hide_banner", "-loglevel", "error", "-y", "-i", screenshotFile,
      "-frames:v", "1", "-q:v", "3", "-update", "1", join(publicDir, output),
    ]);
    console.log(output);
  }
} finally {
  rmSync(tempDir, { recursive: true, force: true });
}
