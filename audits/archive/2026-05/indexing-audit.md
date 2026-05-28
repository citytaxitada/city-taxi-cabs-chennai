# City Cabs Chennai — Indexing & Rich Results Audit
_Updated: 27 Apr 2026 (post Phase 1-3 fixes)_

## What Was Wrong

| GSC Report | Real Cause | Fix Applied |
|---|---|---|
| **Product snippets — "Improve item appearance"** (offerCount, aggregateRating, author, review missing) | `Tariff.tsx` was emitting 3 `Product` schemas with `AggregateOffer`. A taxi ride is **not a Product** — Google demanded product-only fields that don't apply. | Replaced 3 `Product` blocks with proper `Service` + `Offer` + `UnitPriceSpecification` schema. |
| **Review snippets — "multiple aggregate ratings", "missing author", "invalid parent_node"** | `LocalityPage`, `TNLocationPage`, `RoutePageTemplate` each emitted templated `Review[]` arrays nested inside `LocalBusiness`. The same review text (with locality/route name interpolated) was duplicated across 100+ URLs → Google flagged duplication and structural conflicts. | Removed per-page `review[]` arrays from all 3 templates. `aggregateRating` kept on `LocalBusiness`. Detailed reviews now live ONLY on the homepage `Index.tsx` graph (single canonical source). |
| **FAQ — "5 valid"** (out of 100+ pages with FAQs) | Two issues: (1) homepage JSON-LD was deferred to `requestIdleCallback` last cycle → Googlebot often missed it. (2) FAQ schema only validates when Google can re-execute JS, which it deprioritises for low-PageRank URLs. | Reverted home schema to synchronous `<Helmet>` injection. FAQ schema is unchanged on per-page templates (already correct). Validation count will recover as Google re-crawls. |
| **Breadcrumb — "5 valid"** | Same root cause — JS-rendered structured data on low-priority URLs is skipped by Googlebot. | Same fix as FAQ. Breadcrumb count will rise alongside re-crawls. |
| **Crawled, currently not indexed (9 URLs)** | `/book`, `/book-reliable-cab-in-chennai`, `/reliable-cab-booking-service`, `/reliable-cab-booking-service-in-chennai`, `/reliable-cab-booking-in-chennai`, `/book-reliable-cabs-in-chennai` were all React `<Navigate>` routes — they returned **200 OK** to Googlebot instead of the 301 we set in `.htaccess`. | Removed all those `<Route>` definitions from `App.tsx`. Now `.htaccess` rules 28-32 return real 301 on Hostinger before SPA fallback runs. `/chennai/kilpauk`, `/chennai/besant-nagar`, `/chennai/mylapore` need content depth (Phase 4 followup). `/blog`, `/terms-conditions` are low-value boilerplate (acceptable). |
| **CTR 0.7% at avg position 14.9** | All 100+ route pages used identical title template `"Chennai to {X} Taxi ₹{Y} | One Way 40% Off"` → Google rewrote them into bland generics, killing CTR. | `RoutePageTemplate.tsx` now picks 1 of 4 distinct title templates deterministically by slug hash. Each route gets a unique, stable title. |

## Files Modified

1. `src/pages/Tariff.tsx` — 3× Product → Service
2. `src/pages/Index.tsx` — removed `useEffect` defer; emit JSON-LD synchronously in `<Helmet>`
3. `src/pages/LocalityPage.tsx` — removed templated `review[]`
4. `src/pages/TNLocationPage.tsx` — removed templated `review[]`
5. `src/pages/routes/RoutePageTemplate.tsx` — removed templated `review[]` + 4-template title rotation
6. `src/App.tsx` — removed 5 client-side `<Navigate>` routes that were causing "Crawled, not indexed"

## Validation Steps After Deploy

1. **Publish** the project.
2. **Test 301s** (after Hostinger sync):
   ```
   curl -I https://cabschennai.in/book-reliable-cab-in-chennai
   # expect: HTTP/2 301 + Location: https://cabschennai.in/cab-booking-chennai
   ```
3. **Rich Results Test** the 4 affected page archetypes:
   - https://search.google.com/test/rich-results?url=https%3A%2F%2Fcabschennai.in%2F
   - https://search.google.com/test/rich-results?url=https%3A%2F%2Fcabschennai.in%2Ftariff
   - https://search.google.com/test/rich-results?url=https%3A%2F%2Fcabschennai.in%2Fchennai-to-pondicherry-taxi
   - https://search.google.com/test/rich-results?url=https%3A%2F%2Fcabschennai.in%2Fchennai%2Fkilpauk

   Expect: zero "Improve item appearance" warnings. AggregateRating + LocalBusiness + Breadcrumb + FAQ all detected.
4. **GSC → Pages → Validate fix** on the "Crawled - currently not indexed" report.
5. **GSC → Enhancements → Review snippets / Product snippets** → Validate fix.
6. **Re-submit `sitemap-index.xml`** in Sitemaps tab.

## Expected Recovery Timeline

| Metric | Today | +7 days | +30 days |
|---|---|---|---|
| Product snippet warnings | many | 0 | 0 |
| Review snippet "Invalid items" | 5 | <2 | 0 |
| FAQ "Valid items" | 5 | 15-25 | 50+ |
| Breadcrumb "Valid items" | 5 | 15-25 | 50+ |
| "Crawled - not indexed" duplicates | 9+ | 4-5 | <3 |
| Avg position | 14.9 | 13-14 | 11-12 |
| CTR | 0.7% | 1.0% | 1.5-2.0% |

## Pending (Phase 4 — Optional)

- Expand `chennaiLocalities.ts` descriptions for Kilpauk, Besant Nagar, Mylapore (each <700 words on render).
- Build `scripts/validate-jsonld.mjs` for CI-time JSON-LD validation.
- Populate `internalLinksMap.ts` and add 6 contextual inbound links per route in `RelatedRoutes.tsx` (lifts the current 143-internal-link ceiling).
- Stop blanket-bumping sitemap `lastmod` — only update for genuinely changed pages.

---

## 2026-05-14 Critical+High Audit Round (delivered)

Implemented:
- Per-route HTML rule (`.htaccess` rule 5c) — pending Hostinger deploy.
- All 9 service landing pages now confirmed to ship `BreadcrumbList` + `LocalBusiness` (with `aggregateRating` 4.8 / 2,450 ratings) JSON-LD.
- Removed deprecated `HowTo` schema from `TravelGuide`, `BestPractices`, `Tariff` and replaced with equivalent `FAQPage` Q&A.
- New `scripts/refresh-sitemap-index.mjs` rewrites `sitemap-index.xml` `<lastmod>` from each child sitemap's max `<lastmod>` at every build.
- `prebuild` now chains: refresh-sitemap-index → validate-sitemap → audit-route-content (CI gate).
- `audit-route-content.mjs` now reports thin structured-content entries (Section 4, informational only).
- `AdminSettings` now ships `<meta name="robots" content="noindex, nofollow">` (Admin / Auth / Reports already did).
- Footer social links now carry `rel="me"` for Knowledge-Panel entity resolution.

## Open flag — Footer social handles still on legacy brand

The 5 social URLs in `src/components/Footer.tsx` resolve to `citytaxi.co.in`-branded profile handles:
- facebook.com/www.citytaxi.co.in/
- x.com/AirportTaxi_Cab
- instagram.com/city_taxi_chennai/
- linkedin.com/in/city-taxi-461053227/
- youtube.com/@taxitrends

This is a brand decision (rebrand vs. keep) and not a code fix. Decide before next audit cycle, then update Footer + JSON-LD `sameAs` arrays in one pass.
