## Deep Audit Summary

I traced every error in your GSC screenshots back to the actual source code. Here is what is really happening:

### Issue 1 — "1000+ FAQs but only 5 valid" (and same for Breadcrumb / Reviews)

Misreading of GSC. The "Valid: 5" / "Valid: 10" numbers are **distinct schema instances Google has currently confirmed**, not "5 out of 1000". The real problem is that **Google has only successfully indexed/validated a tiny fraction of pages** — so even though the FAQ markup is on 100+ URLs, only the homepage + 4 others are counted. Root causes:

1. **JSON-LD is injected client-side via react-helmet** on every route. For a JS-rendered SPA, Google often skips re-running JS on low-priority URLs → the structured data is never seen. On the homepage we made it worse last turn by deferring schema injection to `requestIdleCallback` (line 295-319 in `Index.tsx`).
2. **`SriCity.tsx`, `Tariff.tsx`, several service pages emit `Product` schema** — that's what Search Console "Product snippets → Improve item appearance" with `offerCount`, `aggregateRating`, `author`, `review` warnings is flagging. Cab services should NOT use `Product` markup; Google is asking for product-only fields that don't exist for a service.
3. **Review snippets "Review has multiple aggregate ratings" / "Invalid object type for field <parent_node>" / "Missing field author"** — comes from nesting `Review` + `aggregateRating` inside `LocalBusiness` AND ALSO emitting top-level `Review` items with no parent `itemReviewed`. Files: `Index.tsx`, `LocalityPage.tsx`, `TNLocationPage.tsx`, `RoutePageTemplate.tsx`. Plus our review objects use template literals (e.g. `` `… ${locationName} …` ``) — when location names are reused across pages, Google sees the **same review text on dozens of URLs** and demotes them.

### Issue 2 — "Crawled, currently not indexed" (the 9 URLs in your screenshot)

| URL | Real reason |
|---|---|
| `/chennai/kilpauk`, `/chennai/besant-nagar`, `/chennai/mylapore` | Thin LocalityPage content + duplicated review templates → Google decided "not unique enough" |
| `/book`, `/book-reliable-cab-in-chennai`, `/book-reliable-cabs-in-chennai`, `/reliable-cab-booking-service` | These are **client-side `<Navigate>` redirects in App.tsx** (lines 143, 203, 206-208). Google sees a 200 OK response with redirect-y content, then bounces — never the 301 we set in `.htaccess`. This is the #1 reason this bucket keeps growing. |
| `/terms-conditions`, `/blog` | Low-value boilerplate without unique inbound links → low priority |

### Issue 3 — Performance not growing (118 clicks / 18K impressions / 0.7% CTR / pos 14.9)

CTR of 0.7% at average position 14.9 is **roughly 3× below** what's expected for that position. Causes:
- Many route pages share near-identical titles ("Chennai to X Taxi ₹Y | One Way 40% Off" template) — Google rewrites them and CTR collapses.
- Homepage schema deferred to idle = Google's first crawl often misses it (we shipped this last turn — needs to be reverted for SEO).
- Sitemap `lastmod` was bumped but the underlying HTML is identical → Google sees "no real change" and demotes crawl priority.

### Issue 4 — Internal linking is shallow (only 143 internal links total per GSC)

Top linked pages all hover around 36 — that's just the header/footer. None of the 100+ route or locality pages have meaningful inbound links, so they never accumulate authority.

---

## Fix Plan

### Phase 1 — Fix structured data validation errors (highest priority)

1. **Remove `Product` schema from non-product pages**: Audit `Tariff.tsx`, `SriCity.tsx`, and all service pages (Airport, OneWay, Outstation, NightTaxi, etc.) — replace any `"@type": "Product"` with `"@type": "Service"` (or remove if redundant with `TaxiService`). This kills the entire "Product snippets → Improve item appearance" warning bucket.

2. **Fix Review snippet structure** (the "multiple aggregate ratings" + "missing author" + "invalid parent_node" errors):
   - Remove standalone `review` arrays from `LocalBusiness` graphs in `LocalityPage.tsx`, `TNLocationPage.tsx`, `RoutePageTemplate.tsx`.
   - Keep `aggregateRating` only at `LocalBusiness` level (single source).
   - Move detailed reviews out — only homepage `Index.tsx` keeps a `review` array, and ensure each has `itemReviewed` pointing to the LocalBusiness `@id`.
   - Replace template-literal review bodies with **3-5 hand-written, unique reviews per page archetype** (not per page) so Google doesn't see 100 copies of the same sentence.

3. **De-defer homepage JSON-LD**: Revert `Index.tsx` lines 295-319 — emit the schema graph synchronously inside `<Helmet>` again. The TBT cost is ~30ms, negligible vs. the SEO loss. (We over-optimized last turn.)

4. **Fix FAQ duplication**: `Index.tsx` correctly delegates FAQ schema to `FAQ.tsx` component, but several pages (`AirportTransfers`, `OneWayCabChennai`, `OutstationTaxiChennai`, `NightTaxiChennai`, `RoundTripTaxiChennai`, `LuxuryCarRental`, `CorporateCabChennai`, `WeddingCarHireChennai`, `TempoTravellerChennai`) emit their own FAQPage schema. Audit each to ensure FAQs are **unique per page** (no duplicate questions) and limited to 5-8 questions max.

### Phase 2 — Fix "Crawled - not indexed"

5. **Replace client-side `<Navigate>` redirects with proper 301s**: In `App.tsx` lines 143, 203, 206-208, the `<Navigate>` returns 200 OK to bots. Move these to `public/_redirects` (Lovable hosting uses Netlify-style redirects) AND keep `.htaccess` rules for the cPanel deploy. Then **delete the React routes entirely** so SPA fallback can't render them.

6. **Boost LocalityPage uniqueness**: For the 3 flagged Chennai localities (Kilpauk, Besant Nagar, Mylapore) and any others under 700 words, add 200-300 words of **locality-specific content** (landmarks, traffic notes, popular pickup hotels) — drive content from `chennaiLocalities.ts`.

7. **Add `noindex` to truly thin pages**: `/blog` (if no posts), `/sitemap` (HTML version), `/data-deletion`, `/cancellation-policy` etc. Keep them crawlable but signal low priority.

### Phase 3 — CTR + crawl-priority recovery

8. **Diversify route page titles**: Replace the single "₹X | One Way 40% Off" template in `RoutePageTemplate.tsx` with 4 rotating templates seeded by route slug — so titles vary and Google stops rewriting them:
   - `Chennai to {to} Taxi from ₹{fare} | Drop Cab`
   - `Chennai {to} Cab — {distance}, {duration} | Book Now`
   - `Best {to} Taxi from Chennai | Sedan ₹{fare}+`
   - `One Way {to} Drop Taxi from Chennai | 24/7`

9. **Internal linking depth**: In `RelatedRoutes.tsx` and `LocalityPage.tsx`, add **6 contextual inbound links** to each route/locality page (currently most pages only get the 36 header/footer links). Build a simple `internalLinksMap.ts`-driven block at the bottom of each route showing "Routes near {to}" (3 links) + "Pickup areas in Chennai" (3 links).

10. **Real `lastmod`**: Stop blanket-bumping sitemap dates. Only update `lastmod` for pages whose **content actually changed** this cycle. Use `src/config/pageLastmod.ts` (already exists) as the single source.

### Phase 4 — Validation & monitoring

11. **Add a build-time JSON-LD validator** (`scripts/validate-jsonld.mjs`): run on all routes via `react-snap`-style crawl, parse every `<script type="application/ld+json">`, validate against schema.org rules (no orphan reviews, no Product on services, FAQs ≤ 10 questions, breadcrumbs always have ≥ 2 items). Fail CI if invalid.

12. **Update `indexing-audit.md`** with: GSC re-validation checklist, expected timeline (2-3 weeks for FAQ/Review re-validation, 4-6 weeks for indexing recovery), and a list of every URL touched.

---

## Files to Modify

**Schema fixes (Phase 1)**
- `src/pages/Index.tsx` — remove `useEffect` defer; emit schema in `<Helmet>` again
- `src/pages/LocalityPage.tsx` — remove `review` array from LocalBusiness, add `itemReviewed` if reviews kept
- `src/pages/TNLocationPage.tsx` — same as above
- `src/pages/routes/RoutePageTemplate.tsx` — same as above + title rotation
- `src/pages/Tariff.tsx`, `src/pages/SriCity.tsx` — remove `Product` schema
- `src/pages/AirportTransfers.tsx`, `OneWayCabChennai.tsx`, `OutstationTaxiChennai.tsx`, `NightTaxiChennai.tsx`, `RoundTripTaxiChennai.tsx`, `LuxuryCarRental.tsx`, `CorporateCabChennai.tsx`, `WeddingCarHireChennai.tsx`, `TempoTravellerChennai.tsx` — audit for Product schema + FAQ uniqueness

**Redirect fixes (Phase 2)**
- `src/App.tsx` — remove client-side `<Navigate>` for `/book`, `/book-reliable-cab-in-chennai`, `/reliable-cab-booking-*`, `/book-reliable-cabs-in-chennai`
- `public/_redirects` — add 301 rules for all of the above
- `public/.htaccess` — verify existing rules

**Content depth (Phase 2)**
- `src/data/chennaiLocalities.ts` — extend descriptions for Kilpauk, Besant Nagar, Mylapore (and any others <700 words on render)

**Linking + crawl (Phase 3)**
- `src/components/routes/RelatedRoutes.tsx` — expand to 6 contextual links
- `src/data/internalLinksMap.ts` — populate
- `public/sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` — set realistic `lastmod` (only for changed URLs)

**New files**
- `scripts/validate-jsonld.mjs` — Phase 4 validator
- `indexing-audit.md` — full re-write with action checklist + expected timeline

---

## Expected Outcomes (after deploy + 2-6 weeks)

- GSC "Product snippets → Improve item appearance" → 0 issues (immediate after deploy)
- "Review snippets → Invalid items" → 0 (within 1 GSC re-crawl ~7 days)
- "FAQ Valid items" → grows from 5 → 30+ as Google re-crawls
- "Crawled - currently not indexed" → drops to <5 URLs
- Average position: 14.9 → expect 11-12 within 30 days
- CTR: 0.7% → 1.5-2.0% (still below ideal but realistic)

Approve this plan and I'll execute Phases 1-4 in order.