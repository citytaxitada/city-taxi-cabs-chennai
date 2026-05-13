## Plan

### Current state (verified)

- **Schema**: Homepage (`src/pages/Index.tsx`) already injects `Organization`, `LocalBusiness`/`TaxiService`, and `BreadcrumbList` JSON-LD via Helmet. Many other pages also emit JSON-LD via `SEOHead`/`seoConfig.ts`. `index.html` itself ships **no** JSON-LD — JS-disabled crawlers (some social bots) see none.
- **GSC sitemaps**: All 5 sitemaps submitted and downloaded by Google with `errors: 0, warnings: 0`. Submitted: 116 (index), 23 (pages), 48 (routes), 45 (locations). `indexed: 0` everywhere — expected, sitemaps were submitted minutes ago and Google hasn't crawled/indexed yet.
- **URL Inspection API**: not reachable through the current GSC connector gateway (returns 404 for `/v1/urlInspection/...`). Per-URL indexing status will need a different path — see "Out of scope" below.

### 1. Schema.org structured data (sitewide baseline)

Add a **fallback JSON-LD block in `index.html**` so the canonical Organization + LocalBusiness identity is visible to non-JS crawlers and AI bots, without duplicating the per-page Helmet schemas:

- `Organization` — name, url, logo, sameAs (FB/X/Insta/LinkedIn/YouTube from NAP memory), contactPoint.
- `LocalBusiness` / `TaxiService` — name, address (NAP), geo, openingHours 24/7, priceRange, areaServed (Chennai + South India), aggregateRating 4.8 (per Schema Standards memory).

Add `BreadcrumbList` to inner pages that don't have it yet by extending `SEOHead` with an optional `breadcrumbs` prop and passing it from page templates (`RoutePageTemplate`, `LocalityPage`, `TNLocationPage`). Existing per-page Article/FAQ/Service schemas stay untouched.

### 2. Core Web Vitals audit + top fixes

Run `browser--performance_profile` against the live homepage, then implement the top 3 wins (typically):

- Add `fetchpriority="high"` and `<link rel="preload" as="image">` on the LCP hero image.
- Add explicit `width`/`height` (or `aspect-ratio`) to remaining hero/card images to remove CLS.
- Defer/async any third-party tags not already deferred (Google Translate, GA4, reCAPTCHA already deferred per memory — verify).
- Add `loading="lazy"` + `decoding="async"` to below-the-fold images that lack it.

Scope: only fixes that don't risk visual regressions. Anything bigger (route splitting, font subsetting) gets flagged but not done.

### 3. Weekly automated indexing + sitemap health check

New Supabase scheduled edge function `seo-health-check` (runs weekly via `pg_cron`):

- HEAD-checks `robots.txt`, `sitemap-index.xml`, `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml`, and the homepage — must return 200.
- Calls GSC `sites/{site}/sitemaps` via the connector gateway and asserts `errors == 0` and `lastDownloaded` within 14 days for each.
- On any failure, sends an email alert via the existing Resend integration.
- Logs each run to a new `seo_health_logs` table (admin-readable) so you can see history.

I'll need from you: **which email address should receive the alerts?** (default: same as contact form recipient if you want.) (booking@cabschennci.in)

### 4. GSC re-audit (page indexing status)

Pull and report:

- Sitemap-by-sitemap submitted vs indexed counts (already have this).
- Search Analytics last 28 days — total impressions/clicks/CTR/position via `searchanalytics/query`.
- Per-URL indexing state — **the URL Inspection API is not exposed by the current connector gateway** (404). Two options to handle this:
  - **(A)** I report what's reachable now (sitemap status + search analytics aggregates) and explain the URL-level gap.
  - **(B)** You open Search Console → Pages report once and paste me a screenshot; I'll annotate it.

### Question for you before I implement

1. **Alert email** for the weekly check?
2. **URL inspection** — accept option A (aggregate report only) or option B (screenshot)?

### Out of scope

- No new sitemap entries or canonical changes.
- No removal of existing per-page JSON-LD.
- No backend changes outside the new `seo-health-check` function and `seo_health_logs` table.