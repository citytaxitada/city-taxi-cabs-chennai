## Audit Findings (current state)

| # | Requirement | Status | Evidence |
|---|---|---|---|
| 1 | LocalBusiness + Service JSON-LD | ✅ Present | `index.html` ships sitewide `Organization` + `LocalBusiness` (with `aggregateRating`, reviews, geo, openingHours) + `TaxiService` + `OfferCatalog` (6 Service nodes). Landing pages (`AirportTransfers`, `OutstationTaxiChennai`, `OneWayCabChennai`, `LuxuryCarRental`, route pages, locality pages) emit their own per-page Service schema via Helmet. |
| 2 | H1 → H2 → H3 strict hierarchy | ⚠️ 1 issue | Every public page has exactly one `<h1>`. Only `src/pages/Admin.tsx` jumps H1 → H3 (admin-only, behind auth, `noIndex`) — cosmetic only. No public-page violations. |
| 3 | Descriptive image alt text | ⚠️ 1 issue | Logos, hotels, cabs all have descriptive alts. One empty alt found: `src/components/TimestampBadge.tsx:28` `alt=""` (decorative — technically correct, but should be explicit `aria-hidden`). No missing-alt violations. |
| 4 | Mobile PageSpeed ≥ 85 | 🟡 Verify | All known perf rules in place: critical CSS inlined, lazy routes, `cv-auto`, WebP logo preload, deferred analytics, font-display swap, 300px iframe min-height (CLS). Need a fresh Lighthouse run on prod to confirm score. |
| 5 | Automated XML sitemap + GSC | ✅ Present | `scripts/generate-sitemaps.mjs` runs in `prebuild`, regenerates 5 child sitemaps + index, validates, audits. `robots.txt` declares `sitemap-index.xml`. GSC verification meta present in `index.html`. |

**Verdict:** Architecture already complies. Only 2 small code gaps + 1 verification needed.

---

## Gap-Fix Plan (Build Mode)

### Fix 1 — TimestampBadge decorative image
`src/components/TimestampBadge.tsx:26-28`: add `aria-hidden="true"` alongside `alt=""` so a11y tooling and AI crawlers correctly classify it as decorative.

### Fix 2 — Admin.tsx heading hierarchy
`src/pages/Admin.tsx`: change the lone `<h3>` to `<h2>` (or wrap with an `<h2>` section header). Admin page is noindex but keeps audits clean.

### Fix 3 — Strengthen homepage Service schema discoverability
Homepage already has `TaxiService` + 6 nested `Service` Offers. Add top-level standalone `Service` nodes with `@id` references and `areaServed` for the 4 marquee services (Outstation One-Way, Round Trip, Airport Transfer, Local Rental) so AI engines (Perplexity, ChatGPT search, Gemini) surface them individually. Bumps AEO surface area without duplicating data — pure JSON-LD addition in `src/pages/Index.tsx` `schemaGraph`.

### Fix 4 — Alt-text enrichment pass (vehicle imagery)
Audit every `<img>` whose `alt` is a hotel/vehicle variable. Where the variable resolves to just a name (e.g. `alt={hotel.name}`), enrich to `alt={`${hotel.name} — luxury hotel in Pondicherry`}` style. Targets:
- `HotelComparison.tsx` (2 imgs)
- `QuotationModal.tsx` vehicle image
- Any fleet imagery in route pages

### Fix 5 — PageSpeed verification + reporting
- Run `scripts/audit-https.mjs` + new ad-hoc Lighthouse check via `npx lighthouse https://cabschennai.in --preset=mobile --output=json` (executed in sandbox, output to `/mnt/documents/lighthouse-mobile.json`).
- Generate a one-page **SEO/AEO/GEO Compliance Report** PDF in `/mnt/documents/` summarising all 5 audit items with screenshots of the JSON-LD validator and the Lighthouse score.

### Fix 6 — GSC sitemap re-ping (optional, no code)
Use Search Console API connector to confirm `sitemap-index.xml` is submitted + last-read date is recent. If stale, call `submit-google-indexing` edge function for fresh URLs (already exists).

---

## Files to Edit

1. `src/components/TimestampBadge.tsx` — add `aria-hidden`
2. `src/pages/Admin.tsx` — H3 → H2
3. `src/pages/Index.tsx` — extend `schemaGraph` with 4 standalone `Service` nodes
4. `src/pages/HotelComparison.tsx` — enrich 2 alt strings
5. `src/components/booking/QuotationModal.tsx` — enrich vehicle alt
6. `/mnt/documents/seo-aeo-geo-compliance-report.pdf` — new audit deliverable

## Validation

- `npm run audit:seo`, `npm run audit:sitemap`, `npm run audit:routes` (existing scripts) all pass
- Google Rich Results Test on `https://cabschennai.in/` → LocalBusiness, TaxiService, Service, Organization, FAQPage all valid
- Lighthouse mobile score captured to artifact
- Manual GSC check: `sitemap-index.xml` status = Success

## Risk

Very low. All changes are additive JSON-LD, a11y attributes, or alt-text copy. No routing, business logic, or DB changes.
