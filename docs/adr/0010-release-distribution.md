# ADR-0010 — Release distribution

Serve RSS from the same daily snapshot as the directory. Include the latest published release per project, identify previews and use the GitHub release URL as the stable ID. Star changes do not create new feed items. Multiple releases between refreshes may collapse into one. The feed is a discovery aid, not a release archive.

After a successful deployment and live checks, build a Markdown kit from the public snapshot. Keep it as a 30-day Actions artifact. Include hosted demos, screenshots and specific tasks. Reviewers choose a channel and check its rules, version and licensing before posting. The job has no publishing credentials for community sites or registries.
