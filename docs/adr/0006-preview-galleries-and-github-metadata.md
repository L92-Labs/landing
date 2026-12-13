# ADR-0006 — Preview galleries and GitHub metadata

Keep local screenshots in the existing native dialog. A preview uses the first image as its cover. Add previous and next controls when a tool has more views to show. Source additional images from the public project repositories.

- Agentdrop's [file viewer](https://github.com/L92-Labs/agentdrop/blob/78955c9435af2b5b4da25ebfe3aa93c6f536ce7c/docs/images/viewer.webp) and [API reference](https://github.com/L92-Labs/agentdrop/blob/78955c9435af2b5b4da25ebfe3aa93c6f536ce7c/docs/images/api-docs.webp)
- Payetonhook's [webhook console](https://github.com/L92-Labs/payetonhook/blob/ae4957c225cffb32baf0d7f66631cdeb8dc07e66/apps/dashboard/public/product-shot.png), converted to WebP
- MyClip's [OCR search](https://github.com/L92-Labs/myclip/blob/6d9aa81eae52ec44b37d6788bf9bad97b396b3f5/docs/screenshots/linux-ocr-search.png), cropped to the app window and converted to WebP

Fetch public GitHub metadata once per build with a shared four-second timeout. Read star counts in one organization listing and check recent releases for each catalog repository in parallel. Use the newest published date and label prereleases. Bundle only the count, tag, date and prerelease flag. When GitHub is unavailable, use the committed snapshot. Local development uses the same snapshot. Rebuild and deploy to refresh production. Builds can use an optional `GH_TOKEN` to increase the GitHub rate limit. Browsers and the deployed Worker use bundled data.
