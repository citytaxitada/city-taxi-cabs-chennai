## Root Cause

GSC's two review-snippet errors come from per-page JSON-LD nodes carrying their own `aggregateRating` / `review` blocks on top of the sitewide LocalBusiness graph in `index.html`:

1. **Multiple aggregate ratings (63 URLs)** — every page already inherits the sitewide LocalBusiness `aggregateRating` from `index.html`. Page components add a second (sometimes third) AggregateRating via their own LocalBusiness/Service/Car nodes:
   - `src/data/fleetSchemas.ts` — every `Car` node gets `aggregateRating` (3 cars × Tariff / Luxury / Tempo pages).
   - `src/pages/Tariff.tsx` (LocalBusiness + 3 reviews block, lines 476–488).
   - `src/pages/SriCity.tsx` (LocalBusiness aggregateRating, line 95).
   - 30+ other pages list `aggregateRating` directly inside their page graphs (WeddingCarHire, ChennaiAirportDropTaxi, DropTaxi, RoundTrip, NightTaxi, OneWayCab, AirportTransfers, CorporateCab, OutstationTaxi, TempoTraveller, LocalityPage, TNLocationPage, Sullurupeta, BookReliableCab, TravelGuide, HotelComparison, BestPractices, ServicesPage, Locations, About, Contact, policy pages, etc.).

2. **Invalid object type for field `<parent_node>` (20 URLs)** — Google's Review-snippet allow-list (Book, Course, Event, HowTo, LocalBusiness, MediaObject, Movie, Product, Recipe, SoftwareApplication) does **not** include `Car`, `Service`, `TaxiService`, `Trip`, `OnlineBusiness`. Two specific offenders:
   - `Car` nodes carrying `aggregateRating` (fleetSchemas → Tariff/Luxury/Tempo).
   - `buildReviewArray()` (`src/data/pondySchemaHelpers.ts`) attached to `TaxiService` nodes on 5 Pondicherry pages.

## Fix Strategy — single source of truth

Keep exactly ONE `aggregateRating` + `review[]` block sitewide, on the LocalBusiness node already in `index.html` (lines 296–329). Strip it from every other location.

### Code changes

1. **`src/data/fleetSchemas.ts`** — remove the `aggregateRating` field from `buildCarNode()` (drop SITE_RATING import). Car nodes keep brand/model/offers only.
2. **`src/pages/Tariff.tsx`** — delete the `aggregateRating` + `review[]` block from the LocalBusiness graph node (lines 476–488). Keep the LocalBusiness node itself (still useful for entity disambiguation).
3. **`src/pages/routes/RoutePageTemplate.tsx`** — delete the LocalBusiness `aggregateRating` (lines 145–152). Comment already notes Reviews were stripped previously; remove the rating too.
4. **`src/pages/SriCity.tsx`** — remove the AggregateRating block.
5. **`src/data/pondySchemaHelpers.ts`** — keep file but turn `buildReviewArray` into a no-op (return `undefined`) and remove the field from the 5 callers (Pondicherry pages). This kills the invalid-parent error without breaking imports.
6. **Bulk strip across remaining 30+ pages** — script-driven removal of any `aggregateRating: { … AggregateRating … }` block AND any sibling `review: [ … Review … ]` arrays from per-page Helmet JSON-LD in the file list below. After each edit, manually re-view a couple of files to confirm the JSON remains valid.

   Files to clean (already grepped):
   `WeddingCarHireChennai`, `ChennaiAirportDropTaxi`, `HotelComparison`, `TravelGuide`, `BookReliableCab`, `RefundPolicy`, `DropTaxiChennai`, `PrivacyPolicy`, `BlogArticle`, `DeliveryPolicy`, `DataDeletion`, `ServicesPage`, `Contact`, `About`, `Locations`, `RoundTripTaxiChennai`, `TermsConditions`, `Index` (verify it only references — no need to delete), `TempoTravellerChennai`, `BestPractices`, `NightTaxiChennai`, `OneWayCabChennai`, `AirportTransfers`, `CorporateCabChennai`, `OutstationTaxiChennai`, `TNLocationPage`, `LocalityPage`, `Sullurupeta`.

7. **New guard script `scripts/audit-schema-rating-duplication.mjs`** — fails CI if more than one `"@type": "AggregateRating"` appears in any prerendered HTML or any source JSON-LD outside `index.html`. Prevents regressions.

### HTTPS coverage audit

8. **Run `scripts/audit-https.mjs`** against all 142 sitemap URLs (currently runs on a default base set producing 0 results — extend it to read every `<loc>` from `public/sitemap-*.xml`).
9. **New script `scripts/audit-gsc-https-coverage.mjs`** that:
   - Fetches each sitemap URL.
   - Records final status, redirect chain, response `Content-Type`, `<link rel="canonical">` value, and any mixed-content `http://` URLs in the HTML body.
   - Writes `audits/https-coverage-report.csv` + `.md` grouping URLs into **Covered / Redirected / Not Covered / Mixed-Content**.
10. **Act on findings** — fix any HTTP leaks (mostly expected to be inline `<img src="http://…">` or social/CDN links). If the report comes back clean, document that the GSC "not covered" set is index-side reconciliation (the standing note from the earlier canonical audit) and ship a follow-up `submit-google-indexing` push for the affected URLs only.

### Verification

- Re-view 3 representative pages (`/tariff`, `/sri-city`, `/chennai-to-tirupati-taxi`) after edits and confirm exactly ONE `AggregateRating` survives (the sitewide one from `index.html`).
- Run `scripts/audit-schema-rating-duplication.mjs` — should report 0 duplicates.
- Run the new HTTPS coverage script and attach the CSV to `audits/`.
- Mark the GSC errors fixed via `seo_chat--update_findings` if they appear in the SEO scan.
- Advise the user to "Validate fix" inside the GSC Review-snippets report once the deploy is live (re-validation typically clears 24–72h).

### Out of scope (will mention, not change)

- The 3 sitewide reviews on the homepage LocalBusiness remain hardcoded; rotating them or sourcing from Supabase is a separate task.
- Star-snippet eligibility in SERP is Google's call — removing duplicates is necessary but not sufficient.
