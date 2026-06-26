## Goal

Make pricing uniform across the site with these canonical rates:

- **Sedan:** Airport from ₹800 · Outstation One-Way ₹15/km · Round Trip ₹14/km Driver allowance ₹500 for Sedan
- **SUV (unchanged per-km):** ₹20/km one-way, ₹17/km round trip (only confirming, please flag if you want these changed too) SUV one way ₹22/km round trip ₹18/km Driver allowance ₹700 for SUV
- **Airport Transfer Slabs (new):** Sedan and SUV tables exactly as supplied below.

### New Airport Slabs


| Up-to km | Sedan   | SUV  |
| -------- | ------- | ---- |
| 10       | 700     | 1500 |
| 15       | **800** | 1500 |
| 20       | 1000    | 1700 |
| 25       | 1200    | 1700 |
| 30       | 1300    | 1700 |
| 35       | 1500    | 1800 |
| 40       | 1500    | 1900 |
| 45       | 1600    | 2100 |
| 50       | 1700    | 2300 |
| 55       | 1800    | 2500 |
| 60       | 1900    | 2900 |
| 120      | 2300    | 5100 |


## Changes

### 1. Booking engine (price calc)

- `src/components/HeroBookingPanel.tsx` — replace inline airport ladder with new slabs; one-way sedan formula → base ₹2,450 for 130 km then **₹15/km**; round-trip sedan → base ₹4,000 for 250 km then **₹14/km**.
- `src/components/booking/QuotationModal.tsx` — update `airportSlabs` (sedan + SUV), `outstationPricing.sedan` to `{ baseKm: 130, basePrice: 2250, extraPerKm: 15 }`, round-trip block to ₹14/km.

### 2. Database (admin dashboard pricing — Lovable Cloud)

Migration to:

- Truncate & re-seed `airport_transfer_slabs` for sedan + suv with the table above (keep maxi_cab as-is).
- Update `outstation_pricing`: sedan one-way `base_price=2250, extra_per_km=15`; sedan round-trip `extra_per_km=14`.
- Update `pricing_rules.sedan_rate` where it currently equals 14 → 15 (one-way base routes).

Admin UIs (`AirportTransferSlabsManager`, `OutstationPricingManager`, `PricingRulesManager`) read from these tables so they update automatically.

### 3. Tariff page (`src/pages/Tariff.tsx`)

- Hero "Quick Pricing Summary" cards: Sedan one-way ₹15/km, round trip ₹14/km, airport min ₹800.
- One-way & round-trip rate tables: sedan extraKm ₹15/₹14.
- FAQ answers (₹14 → ₹15 one-way, ₹13 → ₹14 RT, airport ₹600 → ₹800).
- Schema description + meta title/description.
- All inline `₹14/km` / `₹13/km` / `From ₹14/km` cards.

### 4. SEO config + per-page metadata

Update `src/config/seoConfig.ts` and the inline titles/descriptions on:
`Index.tsx`, `OneWayCabChennai.tsx`, `RoundTripTaxiChennai.tsx`, `OutstationTaxiChennai.tsx`, `DropTaxiChennai.tsx`, `AirportTransfers.tsx`, `ChennaiAirportDropTaxi.tsx`, `BookReliableCab.tsx`, `BookReliableCabsAlias.tsx`, `Locations.tsx`, `Tariff.tsx`, `ChennaiToTrichyLanding.tsx`.

- Sedan rate: ₹14 → ₹15 (one-way contexts), ₹13 → ₹14 (RT contexts).
- Airport "from ₹599/₹600" → "from ₹800" in titles/descriptions where it refers to the sedan min slab. (Note: ₹599 currently anchors a marketing hook; if you want to keep ₹599 as a "from" price for sub-10 km zones, tell me and I'll preserve it — otherwise standardising to ₹800.)
- `index.html` `<meta description>` and prerender intro: "₹13/km" → "₹14/km".

### 5. Static SEO + content surfaces

- `public/llms.txt` — sedan ₹14 → ₹15, drop taxi "from ₹14/km" → "from ₹15/km", airport "from ₹599" → "from ₹800".
- `scripts/vite-plugin-prerender.mjs` — any hard-coded ₹14/₹13 in titles/descriptions.
- Route content / FAQs that quote per-km: `src/data/routeContent.ts`, `src/data/reverseRouteContent.ts`, `src/data/routeDetails.ts`, `src/data/sriCityHubPages.ts`.
- Pages with inline copy quoting old rates: `OneWayCabChennai`, `RoundTripTaxiChennai`, `DropTaxiChennai`, `OutstationTaxiChennai`, `AirportTransfers`, `ChennaiAirportDropTaxi`, `ChennaiToBangaloreTaxi`, `ChennaiToTirupatiCab`, `ChennaiToPondicherryOneWay/RoundTrip/TourPackage/Taxi`, `PondicherryToChennaiTaxi`, `ChennaiAirportToPondicherryTaxi`, `TempoTravellerChennai` (sedan refs only), `LuxuryCarRental`, `CorporateCabChennai`, `NightTaxiChennai`, `Blog.tsx`, `FAQPage.tsx`, `About.tsx`, `TravelGuide.tsx`, `Contact.tsx`, `HotelComparison.tsx`, `LocalityPage.tsx`, `TNLocationPage.tsx`, `TNLocationsIndex.tsx`, `Locations.tsx`, `TamilNaduDistrictHubs.tsx`, `internalLinksMap.ts`, `routes/RoutePageTemplate.tsx`, `routes/ReverseRoutePage.tsx`.

### 6. Assistants & support widgets

- `src/components/Chatbot.tsx` — pricing dict: `airport: "₹800 min"`, `oneway: "₹15/km"`, `roundtrip: "₹14/km"`.
- `supabase/functions/chatbot/index.ts` — knowledge-base block with same numbers + updated knowledge timestamp.
- `src/components/VoiceAssistant.tsx` — spoken/displayed rates (₹14 → ₹15, ₹13 → ₹14, airport min ₹800).
- `src/components/FAQ.tsx`, `src/components/HomepageQuickCallback.tsx`, `src/components/HeroBookingPanel.tsx` quote copy.

### 7. Verification

- Build + run `tsgo` and tests.
- `rg "₹13/km|₹14/km(?!.*SUV)"` to catch leftover sedan refs.
- Visual check `/tariff`, `/airport-transfers`, `/one-way-cab-chennai`, `/round-trip-taxi-chennai`, `/`.

## Open questions (please confirm before I build)

1. **SUV per-km rates** — leave at ₹20 one-way / ₹17 round trip, right? (Only airport slabs change for SUV.) change to **SUV per-km rates** — leave at ₹22 one-way / ₹18 round trip,
2. **Airport "₹599 from" marketing line** — replace with ₹800 everywhere, or keep ₹599 as the sub-10 km headline? Your new slab has 0–10 km at ₹700, so ₹599 is no longer accurate either way; safest is to retire it. okay
3. **Maxi cab / Tempo / Luxury** rates — no changes, correct? right