## Objective

Replace the site-wide fare calculator with the exact per-km formula the user just defined, apply it consistently to the customer booking flow, the admin CRM booking editor, and every static tariff / route page, and add an interstate permit-tax caution wherever a cross-state booking is being made.

## New pricing formulas (single source of truth)

Create `src/lib/pricing.ts` exporting one function `calculateFare({ serviceType, vehicleType, distanceKm, days, packageKey })`. All UI reads from this file — no more inline pricing tables.

### Outstation One-Way (`distance × perKm + driverBata + tollEstimate`)


| Vehicle | perKm | driverBata | buffer margin |
| ------- | ----- | ---------- | ------------- |
| Sedan   | ₹15   | ₹500       | ₹150          |
| SUV     | ₹22   | ₹600       | ₹220          |
| Tempo   | ₹23   | ₹1000      | ₹400          |


Tempo has a **dead-mileage buffer of 30 km** added to the billable distance (`billableKm = distance + 30`), per user brief.

### Outstation Round-Trip

Per-vehicle dead-mileage buffer added to one-way distance before doubling on **Day 1**:

- Sedan buffer 8 km, perKm ₹14, bata ₹500, toll ₹200
- SUV buffer 10 km, perKm ₹18, bata ₹700, toll ₹300
- Tempo buffer 15 km, perKm ₹23, bata ₹1000, toll ₹500

Formulas:

- **1 day:** `(distance + buffer) × 2 × perKm + bata + buffer margin (`(minimum 250 km/day enforced)
- **N ≥ 2 days:** `N × 250 × perKm + bata × N + buffer margin` (minimum 250 km/day enforced)

### Airport Transfer & Local Rental Packages

Left unchanged (slab-based) — user's brief only redefined outstation. They will remain sourced from the same `pricing.ts` module for consistency.

### Extras applied on top (unchanged)

Night charge, waiting charges, interstate permit — shown as exclusions, not auto-added.

## Files to change

### Core engine (new)

- `src/lib/pricing.ts` — the formulas above, plus rate constants and `getInterstateNotice(pickup, drop)` helper.

### Customer booking flow

- `src/components/booking/QuotationModal.tsx` — delete the four inline pricing tables (`OUTSTATION_ONEWAY_PRICING`, `OUTSTATION_ROUNDTRIP_PRICING`, `LOCAL_PACKAGE_PRICING`, `AIRPORT_TRANSFER_PRICING`) and their four calculator functions. Call `calculateFare(...)` instead. Add a small amber caution banner "Interstate trip — verify permit & border tax charges before confirming" when pickup/drop cross Tamil Nadu boundary (Andhra, Karnataka, Kerala, Puducherry).

### Admin CRM editor

- `src/components/admin/BookingDetailsDialog.tsx` — replace whatever fare logic (or free-form total) is used today with the same `calculateFare(...)` call so admin edits match customer quotes. Recompute on distance/vehicle/service/days change; keep the manual override field but pre-fill with computed value and flag "manual override" in audit log.
- `src/components/admin/BookingDrawer.tsx` Fare tab — show the formula breakdown line-by-line (base × km + bata + toll = total) so staff can explain the number.

### Static / SEO pages that quote fares

Re-derive prices from `pricing.ts` at build time (or convert to compile-time constants importing the engine):

- `src/pages/Tariff.tsx` — rewrite the outstation table with the new numbers and add a "How we calculate" block showing the formula.
- `src/data/fareDestinations.ts` — replace `mk(d)` (the hardcoded ₹14/₹18/₹20/₹24 table) with per-vehicle formula that matches the new engine, so all 7 FareCluster pages recompute automatically.
- `src/pages/FareClusterPage.tsx` — render the new breakdown.
- `src/pages/ChennaiToTrichyLanding.tsx`, `src/pages/ChennaiToPondicherryTaxi.tsx`, `src/pages/ChennaiToPondicherryOneWay.tsx`, `src/pages/ChennaiToPondicherryRoundTrip.tsx`, `src/pages/ChennaiAirportToPondicherryTaxi.tsx` — replace hardcoded fare strings with values pulled through `pricing.ts` helper.
- `src/data/routeContent.ts`, `src/data/routeDetails.ts`, `src/data/sriCityHubPages.ts`, `src/data/reverseRouteContent.ts` — update any inline sedan/suv/tempo fare numbers via a small script (`scripts/regenerate-route-fares.mjs`) so all route pages, sitemaps, and JSON-LD Offers stay in sync.
- `src/data/fleetSchemas.ts` — update `pricePerKm` fields (sedan 15, suv 22, tempo 23) so schema.org Offers match.
- `src/lib/mcp/tools/get-tariff.ts` and `src/lib/mcp/tools/get-route-fare.ts` — return the same numbers; AI assistants must never quote the old values.

### Interstate caution

Add a shared `<InterstateNoticeBanner />` component and render it on:

- QuotationModal (when route crosses state)
- Tariff page (static note in Outstation section)
- All AP/KA/KL/Pondy route pages (Bangalore, Tirupati, Pondicherry, etc.)
- Admin BookingDetailsDialog when pickup/drop crosses states — as a soft warning above the Save button.

## Governance & validation

1. `scripts/audit-pricing-consistency.mjs` (new) — parses every price shown in the dist bundle after build and asserts it matches `calculateFare(...)`. Fails CI if any hardcoded number drifts.
2. Vitest: `src/lib/__tests__/pricing.test.ts` covering all six user-supplied worked examples (193 km × 3 vehicles × 2 service types + multi-day round-trip).
3. Regenerate sitemaps and re-run `scripts/audit-all.mjs` — must remain 15/15 green.

## Booking data — no back-fill

Existing bookings keep their stored fare (CC2607091 stays at ₹5,400). Only **new quotes and edits after deploy** use the new engine.

## Out of scope

- Airport transfer slabs, local package slabs, night charge %, waiting charge — untouched unless the user asks.
- No database schema changes.
- No change to seasonal pricing manager logic beyond it reading from the shared engine.

## Rollout order

1. Land `src/lib/pricing.ts` + tests.
2. Switch QuotationModal → verify screenshot scenario now shows Sedan ₹3,545 / SUV ₹5,066 / Tempo ₹10,968 for 193 km one-way.
3. Switch admin editor.
4. Update static SEO/tariff pages via regeneration script.
5. Update MCP tariff tools + fleetSchemas.
6. Run full audit suite; deploy.