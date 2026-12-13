# ADR-0008 — Refresh the public catalog and stage production deploys

Some requests returned 503 or failed to hydrate briefly after a Worker deployment. The available logs do not establish the exact cause. The previous workflow moved traffic directly to a newly uploaded build.

Use Vinext staged cache warming with the existing CDN adapter and production hostname. Keep promotion gated on readiness. Serialize releases, including manual runs and the daily metadata refresh. Keep GitHub credentials in the metadata step and Cloudflare credentials in the publishing step. A single public snapshot supplies both the generated site and the live comparison file.

On a scheduled run, skip promotion if the snapshot has not changed. Fail the refresh on incomplete GitHub results. After promotion, request the public catalog, rendered directory and referenced client assets with bounded retries. A failed live check marks the workflow failed so maintainers can inspect the deployed version and roll back if necessary.

Vinext checks the Worker module graph after probing routes. Emit a Vite manifest for the RSC environment and verify it in CI. The client manifest alone left the probe at 0% during the first staged deployment.
