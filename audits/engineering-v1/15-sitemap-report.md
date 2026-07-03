# 15 · Sitemap Report

## Structure (verified)
`public/sitemap-index.xml` → references only:
- `sitemap-priority.xml` (55 URLs)
- `sitemap-long-tail.xml` (115 URLs)

Total 170 indexable URLs. `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` still on disk but **not referenced** (per `mem://seo/sitemap-no-cross-duplicates`).

## Findings

### SM1 · Stale sitemap files on disk (Low)
Delete `public/sitemap-locations.xml`, `public/sitemap-pages.xml`, `public/sitemap-routes.xml` to prevent accidental re-inclusion.

### SM2 · Priority split (OK)
55/115 split is healthy. High-intent commercial URLs live in priority.

### SM3 · lastmod freshness (OK)
Batched updates keep `lastmod` accurate.

### SM4 · Canonical mismatch (OK)
`scripts/audit-sitemap-canonicals.mjs` runs green.

### SM5 · Duplicate URLs across sitemaps (OK — protected)
`scripts/validate-sitemap.mjs` runs on `prebuild` and enforces single-membership.

### SM6 · Alias URLs in sitemap (Verify)
Ensure `/book-reliable-cabs-in-chennai`, `/reliable-cab-booking-service-in-chennai`, and the six Sri City aliases are NOT in the sitemap until deduplicated. If they are, remove.

## Severity Roll-up
Critical 0 · High 0 · Medium 1 (SM6) · Low 1 (SM1)
