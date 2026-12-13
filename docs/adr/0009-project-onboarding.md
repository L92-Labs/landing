# ADR-0009 — Project onboarding and aggregate usage

Keep setup guides and related tools in the catalog source. Show download links only for recognized, published assets of the displayed release. Device hints may reorder choices. Keep all choices available without JavaScript.

Count page views, preview opens, outbound actions and successful command copies through a same-origin POST. Use a Workers Analytics Engine dataset named l92_adoption, with project as index1 and action as blob1. Accept only catalog keys and known actions. Skip Do Not Track and Global Privacy Control. Send neither cookies nor referrers. Never write request headers, URLs, IP addresses, identifiers or free text to the dataset. Counts are estimates of events, not installations or distinct people. Keep navigation independent of measurement.

Example query for the Cloudflare Analytics Engine SQL API

```sql
SELECT index1 AS project, blob1 AS action, SUM(_sample_interval) AS events
FROM l92_adoption WHERE timestamp >= NOW() - INTERVAL '7' DAY
GROUP BY index1, blob1 ORDER BY events DESC
```
