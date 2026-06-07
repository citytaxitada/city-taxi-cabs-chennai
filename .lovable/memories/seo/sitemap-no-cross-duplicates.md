---
name: Sitemap — no cross-file duplicates
description: Only sitemap-priority.xml and sitemap-long-tail.xml are referenced from sitemap-index.xml; per-type sitemaps were removed because they double-counted every URL.
type: constraint
---

**Rule:** every indexable URL appears in **exactly one** child sitemap. The sitemap-index references only:

- `public/sitemap-priority.xml` (≈40 high-intent URLs)
- `public/sitemap-long-tail.xml` (everything else)

`sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` MUST NOT be regenerated and MUST NOT be referenced from `sitemap-index.xml`.

**Why:** in June 2026, the index was listing all five child files simultaneously. Every URL was submitted to Google twice (priority + per-type), producing 133 cross-sitemap duplicates. Google flagged the cohort as "Duplicate without user-selected canonical" → Soft 404 → indexed-page count fell 107 → 97 in one week, dragging HTTPS coverage (104→90), Review snippets (582→520), and FAQ valid (100→89) with it. The single-file-per-URL rule is what reversed the drop.

**How to apply:** when adding new indexable URLs, push them into the `pages`, `routeIds`, or `localitySlugs` source — they automatically flow into priority or long-tail via `PRIORITY_PATHS` in `scripts/generate-sitemaps.mjs`. Never reintroduce a per-type sitemap. `scripts/validate-sitemap.mjs` enforces this on `prebuild`.
