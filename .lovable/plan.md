# SEO Recovery & Expansion Plan

Audit confirms 5 distinct gaps. Each phase is additive (new files / metadata only) — no removal of existing routes, schema, sitemap entries, or copy. Existing canonicals, RLS, pricing engine, design tokens stay untouched.

---

## Phase 1 — Top Industry Keyword Coverage

**Findings:** "drop taxi chennai", "chennai airport transfer", "night airport transfer", "safe & secure cab", "24/7 taxi chennai", "outstation drop taxi" exist only inside meta-keyword arrays or body copy — never in `<title>`, H1, or as dedicated landing pages.

**Actions:**
1. Create 3 new high-intent landing pages (reuse `RoutePageTemplate`-style layout, ~750 words each, unique entity copy per memory rule):
   - `/drop-taxi-chennai` → "Drop Taxi Chennai ₹14/km | One Way Outstation Drop · 4.8★"
   - `/24-hour-taxi-chennai` → "24/7 Taxi Chennai | Safe Night Cab Service · 4.8★"
   - `/chennai-airport-drop-taxi` → "Chennai Airport Drop Taxi ₹600 | MAA Pickup 24/7"
2. Retune existing titles/H1s (no URL change, no copy deletion — only metadata):
   - `OneWayCabChennai.tsx` title → keep ₹/★, prefix "Drop Taxi Chennai"
   - `AirportTransfers.tsx` title → prefix "Chennai Airport Transfer"
   - `NightTaxiChennai.tsx` add "Night Airport Transfer Chennai" to H2 + meta desc
   - `Index.tsx` Hero subtitle add "Safe & Secure" trust phrase
3. Register new routes in `App.tsx`, `allRoutes.ts` (as priority), `sitemap-priority.xml` via `generate-sitemaps.mjs`, `public/llms.txt`, `Footer.tsx` Services column, and `internalLinksMap.ts`.

**Safety:** Changes are pure additions or title rephrasings keeping canonical URLs intact. Existing schema, fare data, GSC-tracked URLs unaffected.

---

## Phase 2 — Reverse Route SEO

**Findings:** Only Pondicherry↔Chennai has both directions. Sri City, Gummidipoondi, Sullurupeta, Nellore, Tada all missing reverse pages.

**Actions:**
1. Add 5 reverse entries to `src/data/allRoutes.ts` + `src/data/routeContent.ts` with `hasDetailedInfo: true` and unique 700+ word content (mirrors forward direction with reversed pickup/drop, separate fare table, locale-specific landmarks at origin city):
   - `/sricity-to-chennai-taxi`
   - `/gummidipoondi-to-chennai-taxi`
   - `/sullurupeta-to-chennai-taxi`
   - `/nellore-to-chennai-taxi`
   - `/tada-to-chennai-taxi`  (also add forward `/chennai-to-tada-taxi` since neither direction exists)
2. Render via existing `DynamicRoutePage` — no template changes needed.
3. Add to `sitemap-long-tail.xml` generator and cross-link reciprocally inside `RelatedRoutes` for each pair.
4. Run `audit-route-content.mjs` to confirm uniqueness ≥ 100% per memory standard.

**Safety:** Adds new URLs only. Existing forward routes untouched.

---

## Phase 3 — Orphans, Thin Pages & Indexing Recovery

**Findings:**
- `/sullurupeta`, `/sullurpet`, `/best-practices` orphaned from internal nav.
- ~16 routes in `allRoutes.ts` flagged `hasDetailedInfo: false` (mahabalipuram, madurai, coimbatore, thanjavur, rameswaram, kodaikanal, ooty, kumbakonam, trichy, mysore, yelagiri, yercaud, chidambaram, thiruvannamalai, cuddalore, salem…) render `RouteNotFound` if missing from `routeContentMap` — sitemapped but broken.

**Actions:**
1. Cross-script (`scripts/audit-sitemap-canonicals.mjs` extension): emit list of routes in sitemap that resolve to `RouteNotFound`. Remove these from `sitemap-long-tail.xml` until content exists; OR add minimal-but-unique 700-word `routeContent.ts` entries (preferred).
2. Add `/sullurupeta` to Footer "Pickup Locations" column and `internalLinksMap`. Remove `/sullurpet` alias from any external references; keep redirect via existing `canonicalGuard`.
3. Add `/best-practices` to Footer "Resources" or set `<meta name="robots" content="noindex">` if intentionally hidden.
4. Add `RelatedRoutes` link block at bottom of every locality page pointing to 4 nearby route pages → fixes orphan link-graph for low-impression URLs.

**Safety:** Indexing improvement only — no deletes; orphans get incoming links and broken routes get either content or sitemap removal (matches earlier "decommission stub" pattern).

---

## Phase 4 — AI-Citation Schema Hardening (Service Pages)

**Findings:** AI engines cite locality pages because service pages lack `SpeakableSpecification`, use generic `Service` instead of `TaxiService`, and miss `areaServed` / `offers` sub-properties.

**Actions:**
1. Upgrade JSON-LD on 5 service pages from `Service` → `["TaxiService","Service"]`:
   - `OneWayCabChennai`, `OutstationTaxiChennai`, `CorporateCabChennai`, `WeddingCarHireChennai`, `RoundTripTaxiChennai`
2. Add `SpeakableSpecification` block to all 9 service pages (mirrors `Index.tsx:284–286` pattern, selectors: `h1`, `.speakable-intro`). Add `className="speakable-intro"` to each page's opening paragraph.
3. Add `areaServed` (Chennai + 10 TN/AP districts from `tnIndexableDistricts.ts`), `provider` (centralized `LocalBusiness` `@id`), and `offers` (priceRange + currency) properties to each service schema for stronger entity grounding.
4. Expand `public/llms.txt` with service-intent Q&A pairs ("How to book drop taxi Chennai?", "Is night taxi safe in Chennai?") that AI crawlers consume directly.

**Safety:** Schema additions only. No changes to existing review/aggregateRating nodes (which were just stabilized last session). Speakable adds no visual change.

---

## Phase 5 — International SEO Refinement

**Findings:** Hreflang emits 18 locales all pointing to same URL; `ta-IN` advertised without Tamil content; service pages skip `SEOHead` so they emit zero hreflang; no `og:locale:alternate`; no sitemap hreflang.

**Actions:**
1. Prune `hreflangLocales.ts` to languages we actually serve: `en-IN`, `en-US`, `en-GB`, `en-AE`, `en-SG`, `en-AU`, `en-CA`, `x-default`. Remove `ta-IN`, `en-DE`, `en-FR`, `en-NL`, `en-QA`, `en-KW`, `en-BH`, `en-OM`, `en-SA`, `en-MY` until localized content/landing exists (matches `mem://seo/international-nri-targeting` focus on USA/UK/UAE).
2. Add `og:locale:alternate` tags for retained locales in `SEOHead.tsx`.
3. Refactor bespoke service pages (`AirportTransfers`, `NightTaxiChennai`, `CorporateCabChennai`, `WeddingCarHireChennai`, `OneWayCabChennai`, `OutstationTaxiChennai`, `RoundTripTaxiChennai`, `TempoTravellerChennai`, `LuxuryCarRental`) to additionally render `<SEOHead>` (or extract a shared `<HreflangTags>` component) so they emit hreflang. Keep their existing `<Helmet>` blocks — additive only.
4. Extend `scripts/generate-sitemaps.mjs` to output `<xhtml:link rel="alternate" hreflang="…">` per URL in `sitemap-priority.xml`.
5. Add NRI-targeted FAQ entries on Airport Transfer page ("Booking from USA/UK for arrival at MAA?") to satisfy international query intent without per-locale duplicate URLs.

**Safety:** All additive; pruning unused locales removes false hreflang signals (Google penalizes incorrect declarations) but does not affect any indexed URL.

---

## Technical Implementation Details

```text
Files added
├── src/pages/DropTaxiChennai.tsx
├── src/pages/TwentyFourHourTaxiChennai.tsx
├── src/pages/ChennaiAirportDropTaxi.tsx
├── src/components/SpeakableMarker.tsx           (shared className helper)
├── src/components/HreflangTags.tsx              (extracted from SEOHead)
└── 6 reverse route entries in routeContent.ts (no new files)

Files edited (metadata / additions only)
├── src/App.tsx                         + 3 routes
├── src/data/allRoutes.ts               + 9 entries (3 service + 6 reverse)
├── src/data/routeContent.ts            + 6 reverse route content blocks
├── src/data/internalLinksMap.ts        + new pages
├── src/components/Footer.tsx           + Services/Pickups columns
├── src/components/PopularRoutes.tsx    + Sri City reverse etc.
├── src/config/seoConfig.ts             title/keyword retune
├── src/config/hreflangLocales.ts       prune locale list
├── src/components/SEOHead.tsx          og:locale:alternate
├── 9 service-page .tsx files           Speakable + TaxiService + HreflangTags
├── scripts/generate-sitemaps.mjs       xhtml:link hreflang
└── public/llms.txt                     service-intent Q&A
```

## Validation gate (run before publish)

1. `scripts/validate-sitemap.mjs` — confirm all new URLs reachable, no decommissioned URLs reintroduced.
2. `scripts/audit-route-content.mjs` — uniqueness ≥ 100% on new reverse pages.
3. `scripts/audit-https.mjs` — all new URLs HTTPS.
4. `scripts/audit-sitemap-canonicals.mjs` — no `RouteNotFound` orphans remain in sitemap.
5. Manual: Rich Results Test on 3 sample pages (homepage, /one-way-cab-chennai, /sricity-to-chennai-taxi) to confirm TaxiService + Speakable + Review snippet all parse.

## Out of scope (explicitly preserved)

- Pondicherry pages (just stabilized last session — untouched).
- Existing FAQ/Review/AggregateRating schemas — untouched.
- Pricing engine, RLS policies, booking flow, design tokens, brand colors — untouched.
- `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml` decommission stubs — kept.

## Expected GSC impact (7–21 days post-publish)

- Indexed pages: +15 to +20 (new landing + reverse routes).
- Review-snippet count: stable to +5% (Speakable + TaxiService strengthen rich-result eligibility on service pages).
- AI citation: service-page citations begin appearing as Speakable + TaxiService entity signals land.
- International impressions: cleaner hreflang signal improves en-US / en-GB / en-AE click-share for NRI queries.
