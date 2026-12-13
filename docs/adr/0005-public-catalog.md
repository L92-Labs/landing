# ADR-0005 — Shared public catalog

Each public tool has a repository URL and a preview. A hosted tool also has
an app URL and a display name. Derive the gallery and category filters from
the directory so a project has the same links and image in both places.

Keep command-line tool references local
so the page works without fetching repository metadata or running a service.
