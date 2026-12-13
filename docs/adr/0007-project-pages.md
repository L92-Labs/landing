# ADR-0007 — Public project pages

Use the existing public catalog to render `/projects/<name>` on the vinext Worker. The page includes the project description, screenshots, GitHub and release links, and the hosted app where available. Catalog names are stable URL slugs. Unknown slugs return 404.

Directory rows and hosted cards link to the project page in HTML. An ordinary click still opens the native preview dialog when JavaScript is available. The dialog links to the project page and retains the GitHub and hosted links. Modified clicks and navigation without JavaScript open the project page directly. This updates the fallback destination described in ADR-0004.

Publish the canonical homepage and project URLs in `/sitemap.xml` and link it in `/robots.txt`. Project metadata uses the catalog description and a dedicated 1200 × 630 JPEG for Open Graph and Twitter cards. Commit the JPEGs so social previews are served from Workers Static Assets. The originals come from the existing catalog covers in `apps/web/public/screenshots/`.

After changing a project's name, short description or cover, regenerate the images from the repository root with `node apps/web/scripts/project-images.mjs`. This maintenance command uses Node 24, Chromium and FFmpeg. Set `CHROME_BIN` to a Chromium executable if `chromium` is absent from `PATH`. The build and Worker use the committed assets directly.
