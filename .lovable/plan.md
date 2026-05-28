## Goal

Clear the 2 Schema.org validator warnings on the `OnlineBusiness` node and expand its coverage per request. Single file edit: `index.html` (lines 230–286). No code, no UI, no routing changes.

## Why the warnings exist

`currenciesAccepted` and `paymentAccepted` are defined by Schema.org **only on `LocalBusiness**`, not on `OnlineBusiness`/`Organization`. They are already present on our `LocalBusiness` node (`index.html:135-136`), so removing them from the `OnlineBusiness` node loses nothing — the data still ships sitewide on the valid type.

## Changes to `index.html` (OnlineBusiness node only)

1. **Remove invalid properties** (lines 242–243):
  - Delete `"currenciesAccepted": "INR"`
  - Delete `"paymentAccepted": "Cash, UPI, Credit Card, Debit Card, Net Banking"`
  - These remain intact on the `LocalBusiness` node — no data loss.
2. **Rename offer to plural** (line 279):
  - `"Chennai Airport Transfer"` → `"Chennai Airport Transfers"` (matches user wording and our `/airport-transfers` route).
3. **Expand `areaServed**` (lines 244–249) — add 8 hyper-local City entries above the existing State/Country entries:
  ```
   {"@type": "City", "name": "Sri City"},
   {"@type": "City", "name": "Sullurupeta"},
   {"@type": "City", "name": "Tada"},
   {"@type": "City", "name": "Gummidipoondi"},
   {"@type": "City", "name": "Kavaraipettai"},
   {"@type": "City", "name": "Ponneri"},
   {"@type": "City", "name": "Thatchoor"},
   {"@type": "City", "name": "Redhills"}
   {"@type": "City", "name": "Meenambakkam"}
   {"@type": "City", "name": "Gudur"}
   {"@type": "City", "name": "Nellore"}
  ```
   (Kept existing: Chennai, Tamil Nadu, South India, India.)

## Out of scope (do NOT touch)

- `LocalBusiness` node (lines 109–227) — keeps `currenciesAccepted`/`paymentAccepted` as valid.
- `TaxiService`, `TaxiReservation`, `ReserveAction`, `Car`, `Airport`, `AggregateRating`, `Review`, FAQ, Breadcrumb — unchanged.
- `SEOHead.tsx`, `fleetSchemas.ts`, `ratingConfig.ts` — unchanged.
- No routing, pricing, UI, or backend changes.

## Verification (before publish)

1. `rg "currenciesAccepted|paymentAccepted" index.html` → expect 1 hit each (LocalBusiness only).
2. `rg "Chennai Airport Transfers" index.html` → expect 1 hit in OnlineBusiness offer catalog.
3. `rg "Sri City|Sullurupeta|Tada|Gummidipoondi|Kavaraipettai|Ponneri|Thatchoor|Redhills" index.html` → 8 hits inside OnlineBusiness `areaServed`.
4. Paste full JSON-LD block into Google Rich Results Test / Schema.org validator → expect **0 errors, 0 warnings** on `OnlineBusiness`.
5. `LocalBusiness`, `TaxiService`, and all other types remain valid (regression check).

## Files touched

- `index.html` — surgical edit to one JSON-LD object (lines 242–284).

Approve to apply.