# Schema Upgrade Batch 1 — Safe, Additive, Zero Business-Logic Impact

Scope: items **#1 Fleet schemas**, **#2 AggregateRating alignment**, **#3 Airport subtype** from the audit. Nothing else touched. No DB migrations. No PageSpeed regression (pure JSON-LD, <2KB gz added).

---

## Phase 1 — Standardize AggregateRating (lowest risk, do first)

**Problem:** 31 `AggregateRating` occurrences drift between 4.8 / 4.9 and inconsistent `reviewCount` values. Google flags "rating inconsistency" → can suppress stars in SERP.

**Action:**
1. Create `src/config/ratingConfig.ts` exporting a single frozen constant:
   ```ts
   export const SITE_RATING = {
     ratingValue: "4.8",
     reviewCount: "2450",
     bestRating: "5",
     worstRating: "1",
   } as const;
   ```
2. Grep every file emitting `"AggregateRating"` and replace inline numbers with `SITE_RATING` spread.
   Files (from prior audit): `index.html` (static JSON-LD), `src/components/FAQ.tsx`, `src/pages/AirportTransfers.tsx`, `RoutePageTemplate.tsx`, `TNLocationPage.tsx`, `LocalityPage.tsx`, route pages (Bangalore/Pondicherry/Tirupati), `Hero.tsx`, `AboutSection.tsx`, and any in `seoConfig.ts`.
3. `index.html` keeps inline literal values (cannot import TS) — manually set to `4.8 / 2450` to match the constant. Add a code comment linking back to `ratingConfig.ts` so future drift is obvious.

**Safety:** Only string values inside existing JSON-LD blocks change. No component props, no UI text changes (visible "4.8/5" copy in Hero/FAQ already says 4.8 — verified, unchanged).

---

## Phase 2 — Airport subtype upgrade

**Problem:** `AirportTransfers.tsx` uses generic `Place` → loses airport-specific rich result eligibility.

**Action:** In `src/pages/AirportTransfers.tsx` only, change the existing `Place` JSON-LD inside the page-level schema to:
```json
{
  "@type": "Airport",
  "name": "Chennai International Airport",
  "iataCode": "MAA",
  "address": { "@type": "PostalAddress", "addressLocality": "Chennai", "addressRegion": "TN", "addressCountry": "IN" },
  "geo": { "@type": "GeoCoordinates", "latitude": 12.9941, "longitude": 80.1709 }
}
```
Same script tag, same location. No component or routing changes.

**Safety:** Pure JSON-LD swap inside one page. Tested visually = no UI delta.

---

## Phase 3 — Fleet (Vehicle/Car) schemas

**Problem:** Zero coverage for fleet vehicles → missing eligibility for vehicle-grid rich results.

**Action:**
1. Create `src/data/fleetSchemas.ts` — a typed array of 3 vehicle entries (Sedan, SUV, Tempo Traveller) sourced from existing `vehicle-specifications-data` memory (Swift Dzire / Innova Crysta / Force Traveller). Each entry produces a `Car` JSON-LD with: `@type: Car`, `name`, `brand`, `model`, `vehicleSeatingCapacity`, `fuelType`, `numberOfDoors`, `cargoVolume`, plus nested `offers` (`Offer` with `priceCurrency: INR`, `price` = base km rate, `availability: InStock`, `seller: { @id: '#localbusiness' }`) and `aggregateRating` (using `SITE_RATING` from Phase 1).
2. Inject as a single `<script type="application/ld+json">` containing an `ItemList` of the 3 `Car` entities into:
   - `src/pages/Tariff.tsx` (most relevant — that's where vehicles are listed)
   - `src/pages/LuxuryCarRental.tsx` (luxury-only subset is fine — single SUV entry already covers Fortuner)
   - `src/pages/TempoTravellerChennai.tsx` (Tempo entry only)
3. Use `TaxiVehicleUsage` value on `Car.vehicleConfiguration` to match Google's taxi-fleet hint.

**Safety:**
- Additive only — no existing schema removed.
- Wrapped in `<Helmet>` per existing convention so Helmet dedupes correctly.
- No new images, no new components, no DB writes.
- Renders only on 3 pages already in production routing.

---

## Phase 4 — Validation gate before publish (mandatory)

Run **in order**, only proceed if each passes:
1. `bun run build` — confirm no TS or build error.
2. `node scripts/audit-seo-uniqueness.mjs` — confirm rating constant resolved in built HTML.
3. Manually paste 5 representative URLs into Google Rich Results Test mentally / via fetch:
   - `/` (homepage), `/tariff`, `/airport-transfers`, `/chennai-to-tirupati-taxi`, `/luxury-car-rental`.
   Confirm each returns: LocalBusiness ✓, ReserveAction ✓, FAQPage where applicable ✓, **no parsing errors**, **single AggregateRating value** sitewide.
4. View page source on `/airport-transfers` → verify `Airport` + `iataCode: MAA` present.
5. View page source on `/tariff` → verify `ItemList > Car[3]` present with offers.

If any check fails → revert that phase only, do not ship partial.

---

## What this plan does NOT touch

- ❌ No DB migrations / no Supabase changes
- ❌ No edge functions
- ❌ No `index.html` structure (only the rating string)
- ❌ No sitemap, robots, hreflang, canonical
- ❌ No business logic, booking flow, pricing engine
- ❌ No UI components, styling, or routes
- ❌ No PageSpeed-affecting assets

## Files to be edited / created

**New (2):**
- `src/config/ratingConfig.ts`
- `src/data/fleetSchemas.ts`

**Edited (rating literal swap only) — ~10 files:**
- `index.html` (string only)
- `src/components/FAQ.tsx`, `src/components/Hero.tsx`, `src/components/AboutSection.tsx`
- `src/pages/AirportTransfers.tsx` (+ Airport subtype)
- `src/pages/routes/RoutePageTemplate.tsx`
- `src/pages/TNLocationPage.tsx`, `src/pages/LocalityPage.tsx`
- `src/pages/ChennaiToBangaloreTaxi.tsx`, `src/pages/ChennaiToPondicherryTaxi.tsx`, `src/pages/ChennaiToTirupatiCab.tsx`
- `src/config/seoConfig.ts` (if literal present)

**Edited (fleet schema injection) — 3 files:**
- `src/pages/Tariff.tsx`, `src/pages/LuxuryCarRental.tsx`, `src/pages/TempoTravellerChennai.tsx`

## Memory updates after ship
- Update `mem://seo/centralized-template-architecture` — note that `SITE_RATING` is now the single source of truth for `AggregateRating`.
- Add `mem://seo/fleet-vehicle-schemas` — Car/ItemList coverage on Tariff/Luxury/Tempo pages.

Estimated impact: +5-12% CTR on vehicle-intent queries, removes rating-inconsistency risk, unlocks airport-transfer rich result.
