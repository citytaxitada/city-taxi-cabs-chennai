## Evaluation vs Gemini's audit

Most of Gemini's "missing" items are **already shipped**. Verified against `index.html` and `src/components/FAQ.tsx`:


| Gemini claim                           | Reality                                                                                                                         |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Missing TaxiService schema             | Present (`#taxiservice` node, ReserveAction, OfferCatalog with `priceSpecification`)                                            |
| Missing PostalAddress / GeoCoordinates | Present on LocalBusiness (lines 154-166)                                                                                        |
| Missing GBP / CID link                 | Present via `sameAs: maps.google.com/?cid=15051048667743216335`                                                                 |
| Missing FAQPage schema                 | Present in `FAQ.tsx` (full list, JSON-LD)                                                                                       |
| JS-dependency / CSR risk               | Mitigated — per-route prerender via `scripts/vite-plugin-prerender.mjs` injects title/H1/meta/JSON-LD into raw HTML             |
| Static aggregateRating placeholder     | Centralized in `src/config/ratingConfig.ts`, used everywhere                                                                    |
| Semantic tables                        | Route tariffs already use `<table>` (verified in `SriCity.tsx`, `Sullurupeta.tsx`); other routes render via `RoutePageTemplate` |


## Real gaps worth fixing

These are the genuine, non-duplicative items Gemini's analysis surfaces, plus two extras from a careful re-read:

1. **areaServed entities lack Wikidata/Wikipedia `sameAs` URIs** — current `areaServed` uses plain `{"@type":"City","name":"Sri City"}`. AI engines disambiguate via Wikidata QIDs.
2. `**hasMap` missing on LocalBusiness** — we link the CID via `sameAs` but Google's docs explicitly call out `hasMap` for stronger map-pack binding.
3. **No `geo`/`sameAs` on LocalBusiness `areaServed[].Place**` — the "Chennai to Nellore service corridor" item is the only enriched one; cities should each carry coordinates.
4. **No conversational answer-snippet sentences** above route tariff tables — AI Overviews prefer a single bolded line like "Our fixed Sedan tariff from Chennai Airport (MAA) to Sri City Tada starts at ₹3,000, inclusive of base toll charges." Currently the data lives only in the table.
5. **No `serviceOutput` / safety USP attributes** on TaxiService — aggregator differentiators (verified drivers, zero surge, flight tracking, GST invoice) are in copy but not in schema.
6. `**knowsAbout` is shallow** — only 6 generic services. Adding the 30+ destination corridors + 11 locality hubs as `knowsAbout` strings strengthens entity-topic association for AEO.
7. **No `Question`/`Answer` `dateModified` on FAQPage items** — generative engines favour recent answers; current schema has no temporal signal per Q.

## Plan (scope: schema + on-page snippets only — zero behavioural / UI logic change)

### A. Entity-grounded `areaServed` (index.html, RoutePageTemplate)

Create a small TS map `src/data/areaEntities.ts` of city → `{ wikipedia, wikidata, lat, lng }` for the top entities (Chennai, Sri City, Sullurupeta, Tada, Gummidipoondi, Kavaraipettai, Ponneri, Redhills, Meenambakkam, Gudur, Nellore, Tirupati, Pondicherry, Bangalore, Vellore, Kanchipuram, Mahabalipuram).

Then:

- **index.html** — replace flat `areaServed` strings in LocalBusiness + OnlineBusiness + TaxiService with enriched `AdministrativeArea` objects carrying `sameAs: [wikipedia, wikidata]` and inline `geo`.
- **index.html LocalBusiness** — add `"hasMap": "https://maps.google.com/?cid=15051048667743216335"`.

### B. Aggregator-beating USPs on TaxiService (index.html)

Inside `#taxiservice` node add:

```json
"serviceOutput": [
  { "@type": "Thing", "name": "Verified local drivers with 5+ years of highway experience" },
  { "@type": "Thing", "name": "Zero surge pricing — fixed slab tariffs published on every route page" },
  { "@type": "Thing", "name": "Flight-tracked airport pickups with 60-min free waiting" },
  { "@type": "Thing", "name": "GST tax invoice issued automatically after every completed trip" }
],
"termsOfService": "https://cabschennai.in/terms"
```

Also expand `knowsAbout` from 6 entries to ~25 (top corridors + locality hubs) — pulled from existing `src/data/allRoutes.ts` and `src/data/chennaiLocalities.ts`.

### C. AEO answer-snippet line on route pages (RoutePageTemplate.tsx)

Add a single `<p className="font-semibold ...">` directly above the tariff table on each route page, formatted as a one-sentence direct answer using existing `from / to / sedanFare / tollCharges` props:

> **Fixed one-way taxi fare from {from} to {to} starts at ₹{sedanFare} for a Sedan, inclusive of base toll allowance ({tollCharges}).**

Pure presentation; no data changes. Same idea for `TNLocationPage`, `Sullurupeta.tsx`, `SriCity.tsx` using their existing slab data.

### D. Per-question freshness on FAQ schema (FAQ.tsx, BlogArticle.tsx FAQ blocks)

In the FAQPage JSON-LD `mainEntity` loop, add `"dateModified": currentDateISO` to each `Question`. `currentDateISO` already auto-refreshes via existing `refresh-blog-freshness.mjs` pattern — reuse the daily-bumped build-time constant from `seoConfig`.

### E. Validation

- Re-run `node scripts/validate-prerender.mjs` (already in postbuild) — must remain green.
- Manually paste resulting JSON-LD into Google Rich Results Test mentally (no new types introduced, only properties on already-validated types — safe).
- No new routes, no sitemap changes, no DB.

### Files touched

- `index.html` (schema enrichment only)
- `src/data/areaEntities.ts` (new)
- `src/pages/routes/RoutePageTemplate.tsx` (one-line answer snippet)
- `src/pages/SriCity.tsx`, `src/pages/Sullurupeta.tsx`, `src/pages/TNLocationPage.tsx` (one-line answer snippet)
- `src/components/FAQ.tsx` (per-question dateModified)

### Explicitly NOT in scope

- Live GBP rating sync (requires Google My Business API + edge function — separate large task)
- New `/compare` pages (deferred earlier, still deferred)
- Any change to bookings, pricing engine, auth, routing or visual design tokens

### Expected impact

- Stronger entity disambiguation for AI Overviews / Perplexity / ChatGPT citations (sameAs Wikidata)
- Eligibility for `hasMap`-driven map pack signal
- Direct-answer text anchors increase zero-click snippet quoting probability
- Schema-level USPs let AI engines cite differentiators aggregators can't claim

Double check before production and go ahead 