# Why indexed pages keep dropping

Short answer: **no, my recent fixes do not solve this** — they fixed sitemaps, schema, GSC connection, robots.txt, and weekly monitoring, but they cannot fix what's actually breaking indexing. There are two distinct root causes.

---

## Root cause #1 — Every page on cabschennai.in serves the same HTML shell (CRITICAL)

I just fetched 3 different live URLs:

| URL | `<title>` returned | `<h1>` returned |
|---|---|---|
| `/` | City Cabs Chennai | City Cabs Chennai |
| `/locations/anna-nagar` | City Cabs Chennai | City Cabs Chennai |
| `/chennai-to-vellore-taxi` | City Cabs Chennai | City Cabs Chennai |

Every URL returns the **same 8.8 KB shell** with the same title, same H1, same meta description. The unique per-page content (titles, copy, FAQs, schema) only appears **after React hydrates in the browser** — which Googlebot's indexing pipeline largely ignores for ranking decisions.

This is exactly what GSC is reporting in your screenshot:

- **Duplicate without user-selected canonical** — 6 pages → Google sees them as duplicates of `/` because the HTML is identical.
- **Crawled - currently not indexed** — 36 pages → crawled, judged low-value (no unique content in HTML), dropped.
- **Discovered - currently not indexed** — 76 pages → Google saw the URL in the sitemap, decided it wasn't worth crawling because nearby pages all looked identical.
- **Soft 404** — 2 pages → shell HTML looked like an error page.
- **Indexed: 14 (down from 30+)** — Google is actively *deindexing* pages it now considers duplicate shells.
- **HTTPS count fell to 2** — this metric only counts indexed HTTPS pages, so it tracks the indexing collapse 1:1.

Why this is happening: the project has `scripts/vite-plugin-prerender.mjs` that *should* generate a static `dist/<path>/index.html` for every sitemap URL with full per-page title, H1, meta, JSON-LD, and 700+ words. **That output is not present on Hostinger.** Either the prerender step isn't running in your deploy pipeline, or only `dist/index.html` is being uploaded, or `.htaccess` rule 6 (which is supposed to serve `.html` before SPA fallback) isn't winning over the `index.html` rewrite.

**This is the entire reason indexed pages are dropping.** Until Googlebot sees unique HTML per URL on first byte, no amount of sitemap submission, schema, or robots.txt tweaking will recover indexing.

## Root cause #2 — Only 116 URLs are in the sitemap, not 462

Sitemap counts (verified live):

```
sitemap-pages.xml      23 URLs
sitemap-routes.xml     48 URLs
sitemap-locations.xml  45 URLs
                      ---
Total                 116 URLs  (vs your 462 page count)
```

The remaining ~346 pages (TN district pages, locality pages, blog, comparison pages, etc.) are not submitted at all, so Google has no canonical signal that they exist.

## Will all 462 pages get indexed and when?

Honest timeline if we fix both issues this week:

- **Week 1–2 after fix**: Google recrawls, "Discovered - not indexed" starts converting back to "Indexed". Indexed count climbs from 14 toward 50–100.
- **Month 1–2**: Most submitted pages indexed if content is genuinely unique. Realistic ceiling for a site this size is **60–80% of submitted URLs** — Google never indexes 100% of any large site, especially routes that look similar to each other (e.g. 48 "Chennai to X taxi" pages).
- **All 462 indexed with full HTTPS**: not a realistic target. A more honest goal is **300–350 indexed** within 60–90 days.

---

## Plan to fix

### Phase 1 — Verify prerender output is actually deployed (highest impact)
1. Run `npm run build` locally and inspect `dist/`. Confirm files like `dist/locations/anna-nagar/index.html`, `dist/chennai-to-vellore-taxi/index.html` exist with unique titles/H1.
2. If they exist locally but not on Hostinger → the deploy script is uploading only `dist/index.html` and the SPA bundle, missing the per-route `.html` files. Fix the upload step (FTP/cPanel) to mirror the entire `dist/` tree.
3. If they don't exist locally → fix `scripts/vite-plugin-prerender.mjs` registration in `vite.config.ts` so it actually runs in the build.
4. After redeploy, curl 5 different URLs and confirm each returns a unique `<title>` and `<h1>` with route-specific content.

### Phase 2 — Expand sitemaps from 116 → ~450 URLs
1. Add the missing TN district pages (`/tamilnadu/<district>`), all 30 chennaiLocalities (`/locations/<slug>`), blog posts, hotel comparison pages, and policy pages to the sitemap generator.
2. Regenerate `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` and verify counts before deploy.
3. Resubmit `sitemap-index.xml` in GSC.

### Phase 3 — Force GSC to re-crawl the now-fixed pages
1. In GSC URL Inspection, manually request indexing on the 14 pages currently indexed + 10 representative deindexed ones (one per page type).
2. Submit `sitemap-index.xml` with `?refresh=1` to trigger a re-download.
3. Watch the existing weekly `seo-health-check` cron job for failures; the `Indexed` count in `gsc_summary` should start climbing within 7–14 days.

### Phase 4 — Address GSC "Page with redirect" failures (2 pages)
Find which 2 URLs are in your sitemap but get redirected by `.htaccess` (likely the `/book-reliable-cab-in-chennai`-style aliases). Remove them from the sitemap — submitted URLs must return 200, not 301.

---

## What this plan will NOT do
- Won't add new content or pages.
- Won't change React app behaviour, routing, or design.
- Won't touch backend logic, RLS, edge functions other than possibly extending the existing sitemap generator.
- Won't promise 100% indexing — that's not achievable for any site.

The single biggest lever is **Phase 1**. Without it, Phases 2–4 are noise.
