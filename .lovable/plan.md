## Phase A — Single Source of Truth Pricing Engine

Goal: every fare quoted anywhere on the site (booking, admin, invoice, WhatsApp, MCP, tariff page, schema.org) is computed by one function that reads one database table. No hardcoded rates anywhere.

---

### 1. Database changes (one migration)

**a. Extend `vehicle_type` enum:** add `crysta` alongside `sedan`, `suv`, `maxi_cab`.

**b. Rebuild `outstation_pricing` table** to match the new formula shape:


| column           | type    | purpose                           |
| ---------------- | ------- | --------------------------------- |
| vehicle_type     | enum    | sedan / suv / crysta / maxi_cab   |
| trip_type        | text    | `one_way` / `round_trip`          |
| per_km           | numeric | ₹/km                              |
| driver_bata      | numeric | flat ₹ per day                    |
| margin           | numeric | operational charge ₹              |
| garage_buffer_km | integer | dead-mileage added to distance    |
| min_km_per_day   | integer | 0 for one-way, 250 for round-trip |
| force_round_trip | boolean | true for Tempo one-way row        |
| is_active        | boolean | admin toggle                      |


Seed with exact values from your brief:

```
sedan  one_way    15  500  150   0  0   false
sedan  round_trip 14  500  200   8  250 false
suv    one_way    22  600  200   0  0   false
suv    round_trip 18  700  200  10  250 false
crysta one_way    27  600  200  10  0   false
crysta round_trip 23  700  300  20  250 false
tempo  round_trip 23 1000  500  15  250 false   (used for BOTH searches)
tempo  one_way    23 1000  500  30  0   true    (force_round_trip flag; kept for lookup)
```

**c. Add `vehicle_category_meta` table** (name/slug/seat range/bag copy/image/is_premium) so booking cards show "Sedan — Aura / Swift Dzire / Etios / Similar" instead of a single model name.

**d. Backfill:** existing `vehicles` rows keep their type; new `crysta` rows added for scheduling.

Existing bookings (CC2607091 etc.) are not touched.

---

### 2. Central engine — `src/lib/pricing.ts`

Replace the current constants-based engine with a DB-driven one:

- `loadTariff()` — fetches all `outstation_pricing` rows once per session (React Query, 5 min cache) and exposes a typed map.
- `calculateFare({ serviceType, vehicleType, distanceKm, days, pickup, drop })` returns:
  ```
  { total, lineItems: [ {label, value} ], effectiveTripType, autoRoundTrip: boolean, interstate: boolean, formula }
  ```
  - Handles the Tempo one-way → round-trip auto-switch (sets `autoRoundTrip: true`, `effectiveTripType: 'round_trip'`).
  - Never returns a "Toll Estimate" line (removed per brief).
  - Builds the human-readable breakdown the customer sees:
    ```
    Base Distance      201 km
    Rate               ₹15/km
    Distance Charges   ₹3,015
    Driver Allowance   ₹500
    Operational Charges ₹150
    Total              ₹3,665
    ```
  - Crysta hides the "Operational Charges" label and shows "Premium Vehicle Charges" instead.
- `isInterstate(pickup, drop)` retained; returns the standard interstate notice text.
- Rewrite `src/lib/__tests__/pricing.test.ts` with every worked example from the brief (Sedan/SUV/Crysta/Tempo × one-way + 1/2/3-day round-trip).

---

### 3. Customer booking flow

- `src/components/booking/QuotationModal.tsx` — remove any remaining inline math, call `calculateFare()`, render the new line-item breakdown, show:
  - Category card title = category label ("Premium SUV") + subtitle ("Toyota Innova Crysta / Similar"), never the specific model.
  - "Round Trip Pricing Applicable" badge on Tempo when the user picked one-way, with a small explanatory line in the breakdown.
  - Interstate notice banner (already built) auto-mounted when applicable.
  - Expandable "How this fare is calculated" panel.
- `src/components/HeroBookingPanel.tsx` — already passes pickup/drop; no change beyond category labels.
- Vehicle card copy pulled from `vehicle_category_meta`.

---

### 4. Admin dashboard

- `src/components/admin/pricing/OutstationPricingManager.tsx` — rewrite to match the new schema (per_km / driver_bata / margin / garage_buffer_km / min_km_per_day / force_round_trip / is_active). Live sample-fare preview uses the same `calculateFare()`.
- `src/components/admin/BookingDetailsDialog.tsx` — on distance/vehicle/service/days change, call `calculateFare()`, prefill `base_fare` / `total_fare`, keep manual override, flag override in audit log.
- `src/components/admin/BookingDrawer.tsx` Fare tab — render the same line-item breakdown for staff.

---

### 5. Static/SEO surfaces (all read from the engine)

- `src/pages/Tariff.tsx` — rebuild with 4 vehicle columns × 2 trip types, formula explanation block, Tempo round-trip policy, interstate policy, night/waiting/driver-allowance sections. All numbers pulled from the DB tariff at build time.
- `src/data/fareDestinations.ts` `mk()` — replaced by a synchronous helper that mirrors the engine (so build-time prerender stays fast); values re-derived from the same rate constants exported by `pricing.ts` for build-time use.
- Route landing pages (`ChennaiToTrichyLanding`, all Pondicherry variants, `FareClusterPage`, `sriCityHubPages`, `routeContent`, `routeDetails`, `reverseRouteContent`) — updated by regeneration script `scripts/regenerate-route-fares.mjs` so every quoted price and JSON-LD `Offer` matches.
- `src/data/fleetSchemas.ts` — `pricePerKm` set to 15/22/27/23, add a 4th `Car` node for Crysta.
- `src/lib/mcp/tools/get-tariff.ts` and `get-route-fare.ts` — return values from the DB engine (via a small server-side loader for the edge function).

---

### 6. Interstate & policy surfaces

Mount the existing `<InterstateNoticeBanner />` on: QuotationModal, Tariff page (static section), Bangalore/Tirupati/Pondicherry route pages, and Admin BookingDetailsDialog when pickup/drop cross states.

---

### 7. Governance

- `scripts/audit-pricing-consistency.mjs` — parses every price in `dist/` after build; fails if any number diverges from `calculateFare()`.
- Extend `scripts/audit-all.mjs` to require the new script green; must stay 15/15.
- Vitest suite covers every worked example.

---

### 8. Out of scope for Phase A (queued for Phase B)

AI transparency pages, image rebrand + WebP + descriptive filenames, expanded structured data (HowTo/Speakable/ImageObject), "Best Value" badges, trust-signal banners, WhatsApp/Call persistent CTAs, invoice PDF redesign, night-charge admin UI.

---

### Rollout order

1. Migration (enum + tariff table rebuild + category meta) — awaits your approval.
2. Rewrite `pricing.ts` + tests.
3. Wire QuotationModal + booking cards.
4. Wire Admin editor + BookingDetailsDialog + Drawer.
5. Rebuild Tariff page + regenerate route pages + fleetSchemas + MCP.
6. Run full audit suite; deploy.

Confirm and I'll begin with the migration.  
One improtant i missed. One way service mandatory of 130km for Sedan SUV Crysta booking pricing calculation.