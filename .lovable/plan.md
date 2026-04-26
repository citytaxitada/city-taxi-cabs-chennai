# Sitemap Index Verification + Legacy File Cleanup

## Double-check of the recent production changes

Audited everything just now — here's the current state:

```text
public/sitemap-index.xml        → references all 3 sub-sitemaps ✓
public/sitemap-pages.xml        → 22 URLs, lastmod 2026-04-26 ✓
public/sitemap-routes.xml       → 48 URLs, per-URL lastmods (correct) ✓
public/sitemap-locations.xml    → 45 URLs, lastmod 2026-04-26 ✓
public/robots.txt               → references index + 3 sub-sitemaps ✓
TOTAL INDEXABLE                 → 115 / 150 URLs ✓
audit-sitemap.mjs               → PASS, no noindex leaks ✓
Test suite                      → 57 / 57 passing ✓
```

**The sitemap-index.xml is already correct** — it lists `sitemap-pages.xml`, `sitemap-routes.xml`, and `sitemap-locations.xml` with consistent `2026-04-26` lastmods. No change needed there.

## The one issue I found

`public/sitemap.xml` is a **stale legacy file** still containing the old **205 URLs** (pre-cleanup). It is:

- NOT referenced by `robots.txt`
- NOT referenced by `sitemap-index.xml`
- BUT may still be hit directly by crawlers that cached the old `/sitemap.xml` URL

If left as-is, Google could re-discover and queue the noindexed Tamil Nadu taluk pages from this stale file, partially undoing the cleanup.

## Fix

Convert `public/sitemap.xml` from a 205-URL urlset into a thin **sitemapindex pointer** that mirrors `sitemap-index.xml`. Crawlers hitting `/sitemap.xml` directly will be routed to the same 3 lean sub-sitemaps.

Also bump `sitemap-index.xml` lastmods to a fresh date so search engines re-fetch it (currently 2026-04-26 already, which is today — so this is effectively a no-op timestamp refresh on next regeneration; no change needed today).

## Files to change

```text
public/sitemap.xml    # 205-URL urlset → 3-entry sitemapindex pointer
```

That's it — one file. Everything else is already correct and consistent.

## Verification after change

- Re-run `node scripts/audit-sitemap.mjs` → should still report 115 URLs, OK.
- `grep -c "<loc>" public/sitemap.xml` → 3 (was 205).
- All 57 Vitest tests should still pass (no app code touched).