## Why "Indexed" keeps falling since Apr 26

GSC shows: Indexed = 29 (was ~30s, slowly declining), Not Indexed = 191 (rising). This is **not random** — it lines up exactly with the Apr 26-27 SEO refactor (`indexing-audit.md`, sitemap "lean v2" cleanup, `Phase 1-3 fixes`). Three concrete causes:

### Cause 1 — We told Google to forget ~90 URLs at once
On Apr 26, the old `sitemap.xml` had **205 URLs**. We replaced it with a "lean tier" split:
- `sitemap-pages.xml` — 20 URLs
- `sitemap-routes.xml` — 48 URLs
- `sitemap-locations.xml` — 45 URLs
- **Total now indexable via sitemaps: 113** (matches GSC's "sitemap-index = 113 discovered")

Pages we removed from sitemaps were also flipped to `noindex,follow` (TN taluks, `/sri-city`, `/travel-guide`, `/hotel-comparison`, `/best-practices`, `/data-deletion`, `/sitemap`, `/blog`, low-tier locality pages).

Google is **doing exactly what we asked**: dropping ~90 previously-indexed URLs out of the index → "Indexed" keeps falling, "Not indexed (with reason: noindex / excluded by sitemap)" keeps rising. This is the dominant signal in the screenshot.

### Cause 2 — Duplicate sitemap conflict in GSC
GSC shows **both** submitted:
- `sitemap.xml` → 205 pages (the old monolith)
- `sitemap-index.xml` → 113 pages (the new lean one)

`public/sitemap.xml` is now a sitemap-index pointer to the 3 lean files (good), **but Google is still showing 205** because it cached the old version and is replaying URLs from it. Result: ~90 URLs are being told "indexed-then-orphaned-then-noindexed" simultaneously by two competing sitemaps. This causes ping-pong recrawls and accelerates de-indexing.

### Cause 3 — JS-rendered pages with thin server HTML
`index.html` ships an almost-empty `<div id="root">`. Every route's content (title, H1s, body, JSON-LD) is injected client-side via React + Helmet. Google can render JS but **deprioritises rendering for low-PageRank URLs** — exactly what `indexing-audit.md` already noted for FAQ/Breadcrumb. After the Apr 26 changes removed many internal links (sitemap pruning + noindex), even more URLs slipped below Google's render threshold and quietly fell out of the index.

---

## The plan — stop the bleeding, then recover

### Step 1 — Resolve the duplicate-sitemap conflict (highest impact)
- **Delete** the legacy `public/sitemap.xml` (or replace its body with a single `<urlset>` containing only the homepage so Google sees an empty diff). Then in GSC → Sitemaps, the user removes the old `sitemap.xml` entry. Only `sitemap-index.xml` should remain.
- This stops the 205-URL phantom resubmission. Within ~2 weeks, Google will reconcile to the 113-URL truth and the "Not indexed" count stabilises instead of growing daily.

### Step 2 — Re-include 25-30 high-value URLs that we over-pruned
The lean cleanup was too aggressive for a site with low domain authority. Add back to `sitemap-pages.xml` (and remove their `noindex` if present):
- `/blog` (boilerplate but still a useful crawl entry)
- `/travel-guide`, `/hotel-comparison`, `/sri-city` — these have real content and were earning impressions
- 6 Chennai locality pages currently missing/thin (Kilpauk, Besant Nagar, Mylapore listed in the audit as "needs depth") — add 700-word content per `mem://seo/content-uniqueness-standard`, then re-include in sitemap
- `/cab-booking-chennai`, `/luxury-car-rental`, `/wedding-car-hire-chennai`, `/tempo-traveller-chennai`, `/night-taxi-chennai`, `/corporate-cab-chennai` — verify all are present in `sitemap-pages.xml`

### Step 3 — Server-render critical SEO content (kills cause #3)
Inject **static fallback HTML** into `index.html` for every indexable route at build time:
- For each URL in the 3 sitemaps, generate a snippet containing the H1, meta title, meta description, primary 700+ word block, and JSON-LD (LocalBusiness + Breadcrumb + FAQ)
- Use a small Vite plugin or post-build script that reads route data (`allRoutes.ts`, `chennaiLocalities.ts`, `routeContent.ts`) and writes per-URL static `.html` files into `dist/` (one per route), each containing the fallback markup. `.htaccess` already serves them before SPA fallback (rule 6).
- This guarantees Googlebot sees full HTML on first byte → indexing decisions are no longer dependent on JS rendering credit.

This aligns with `mem://seo/spa-indexing-strategy` which already mandates pre-rendered content.

### Step 4 — Stabilise sitemap signals
- Stop bumping `<lastmod>` daily on URLs that didn't change (called out as pending in `indexing-audit.md`). Google reads constant lastmod churn as low-quality. Only update lastmod when route content, pricing, or schema actually changes.
- Set `<changefreq>monthly</changefreq>` on locality + TN district pages (currently `weekly` everywhere — looks templated).

### Step 5 — Submit and monitor
After deploy:
- Resubmit `sitemap-index.xml` in GSC → Sitemaps
- Use Lovable Cloud edge function `submit-indexnow` to ping Bing for the 113 canonical URLs
- Use `submit-google-indexing` for the 30 most important pages (homepage, top 10 routes, top 10 localities, services hub)
- Daily for 7 days: check GSC "Pages → Why pages aren't indexed" → click each reason and confirm it's the *expected* reason (`noindex`, `Excluded by sitemap`, `Duplicate without canonical`) and not new errors

### Expected recovery curve
| Day | Indexed | Not indexed |
|-----|---------|-------------|
| Today | 29 | 191 |
| +7d | 35-45 | falling, ~150 |
| +21d | 80-100 | ~110-120 |
| +45d | 110-130 (ceiling = sitemap size + a few discovered) | stable |

Indexed will only ever approach the sitemap size (113) plus naturally-discovered pages; full "207 indexed" is no longer the goal because we deliberately removed low-quality URLs.

---

## Technical changes (implementation list)
1. `public/sitemap.xml` — delete or reduce to homepage-only stub
2. `public/sitemap-pages.xml` — re-add `/blog`, `/travel-guide`, `/hotel-comparison`, `/sri-city`, plus verify all money pages present
3. `src/pages/Blog.tsx`, `TravelGuide.tsx`, `HotelComparison.tsx`, `SriCity.tsx` — remove `noIndex` prop on `<SEOHead>` if currently set
4. `src/pages/LocalityPage.tsx` + `chennaiLocalities.ts` — flesh out Kilpauk, Besant Nagar, Mylapore content to 700+ words each (per content-uniqueness memory)
5. ✅ `vite.config.ts` + `scripts/vite-plugin-prerender.mjs` — Vite plugin pre-renders all 116 sitemap URLs into `dist/<path>/index.html` at build time. Each file contains route-specific `<title>`, meta description, canonical, OG tags, JSON-LD (LocalBusiness + FAQPage), H1 and an intro/highlights/FAQ fallback inside `#root`. Apache rule 6 serves these before SPA fallback; React hydrates over them for interactive behaviour. (Done Apr 30 2026.)
6. `public/sitemap-locations.xml` + `sitemap-routes.xml` — change `changefreq` from `weekly` to `monthly`; freeze `lastmod` (don't auto-bump)
7. Trigger `submit-indexnow` and `submit-google-indexing` edge functions after deploy

No database / RLS changes needed.

## Out of scope
- Adding genuinely new content (blog posts, new routes) — separate exercise
- Backlink building — long-term roadmap item
- Pagespeed work — already at target per memory