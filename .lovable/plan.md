## Context

Phase A shipped the engine, DB, QuotationModal, admin editor, MCP, and tests. Five items remain, plus two governance additions from your review.

| Item | Status | Evidence |
|---|---|---|
| `fareDestinations.ts` re-derive from engine | ❌ Hardcoded 14/18/20/24 | L24-27 |
| `fleetSchemas.ts` pricePerKm 15/22/27/23 + Crysta node | ❌ Still 14/20/25, no Crysta | L44-73 |
| `/tariff` rebuilt (4-vehicle × 2-trip + Crysta column) | ❌ 3-column table, Maxi ₹24/km | Tariff.tsx L30, L57-60 |
| `<InterstateNoticeBanner />` on Tariff + interstate route pages + Admin dialog | ❌ Only in QuotationModal | grep |
| `audit-pricing-consistency.mjs` + `audits/pricing-map.csv` | ❌ Missing | `ls` |

## Plan — close Phase A

### 1. `src/data/fareDestinations.ts`
- Replace local `mk(d)` with a helper that imports `ONEWAY_RATES` / `ROUNDTRIP_RATES` from `@/lib/pricing`.
- Rename `innova` → `crysta` in the type; keep `innova` as an alias returning the crysta values so no prerendered consumer breaks.
- Enforce 130 km one-way minimum via the engine's `minBillableKm`.
- All inline `₹` copy in `highlights`, `stops`, `faqs` regenerated systematically from the engine — no hand-edited literals.

### 2. `src/data/fleetSchemas.ts`
- Import `ONEWAY_RATES` from `@/lib/pricing`; set `pricePerKm` to `String(ONEWAY_RATES[cat].perKm)` (15/22/27/23).
- Add a 4th entry: Crysta (Toyota Innova Crysta / Similar, 7 seats, 300L cargo).
- Widen `FleetCategory` to include `crysta`.

### 3. `src/pages/Tariff.tsx` — 4-column rebuild (product-page treatment)
Preserve current SEO strength (top GSC page). Section order per review: **Hero → Calculator (existing) → Tariff Tables → Worked Examples → FAQ → Policies → Interstate → Why Choose Us → Booking CTA**.
- One-way table: Sedan ₹15 (min 130 km ₹2,450), SUV ₹22 (min 130 km ₹3,300), **Crysta ₹27** (min 130 km ₹3,710), Tempo — "Auto Round-Trip" badge with explainer.
- Round-trip table: 14/18/23/23 with 250 km/day minimum, driver bata + margin + garage buffer per vehicle.
- Formula explainer (Crysta labelled "Premium Vehicle Charges", others "Operational Charges").
- Every ₹ pulled from `ONEWAY_RATES` / `ROUNDTRIP_RATES` — zero literals.
- FAQ, hero cards, meta description, and JSON-LD `Offer` regenerated from the same constants.

### 4. Mount `<InterstateNoticeBanner />`
- Bottom of `src/pages/Tariff.tsx` (Interstate section).
- Top of `ChennaiToTirupatiLanding`, Bangalore route page, all Pondicherry variants (UT), Vijayawada, Sri City hub pages.
- `src/components/admin/BookingDetailsDialog.tsx` — shown when `isInterstate(pickup, drop)` is true.

### 5. `scripts/audit-pricing-consistency.mjs` (extended per review)
Walk every `.html` under `dist/` after build and validate against `calculateFare()`:

| Surface | Check |
|---|---|
| Human-visible prices | Every `₹<number>` matches engine for the route's canonical distance |
| JSON-LD `Offer.price` / `priceSpecification.price` | Matches engine |
| FAQPage `acceptedAnswer` prices | Matches engine |
| AI Citation Stack blocks | Matches engine |
| `<meta name="description">` — if `₹` present | Matches engine |
| `og:description` / `twitter:description` — if `₹` present | Matches engine |
| MCP tool fixtures (`get-route-fare.ts`, `get-tariff.ts`) | Matches engine |
| Blog posts (`src/data/blogPosts.ts`) — if `₹` present | Matches engine |

Import `calculateFare` from `src/lib/pricing.ts` via `tsx` (already a dev dep). Tolerance ±₹1 for rounding. Wire into `scripts/audit-all.mjs` (becomes 16/16).

### 6. `audits/pricing-map.csv` — governance report
Emitted by the same audit run:

```
source, file, uses_engine, prices_found, prices_matched
Tariff Page,          src/pages/Tariff.tsx,                             yes, 42, 42
Route Pages,          src/data/fareDestinations.ts,                     yes, 84, 84
FAQ,                  src/pages/Tariff.tsx,                             yes, 12, 12
JSON-LD Offers,       dist/**/index.html,                               yes, 158, 158
AI Citation Stack,    src/components/AICitationStack.tsx,               yes,  9,  9
MCP get-route-fare,   src/lib/mcp/tools/get-route-fare.ts,              yes, 30, 30
Quotation Modal,      src/components/booking/QuotationModal.tsx,        yes, live, live
Admin Editor,         src/components/admin/OutstationPricingManager.tsx,yes, live, live
Blog articles,        src/data/blogPosts.ts,                            yes,  4,  4
```

Any row with `uses_engine=no` or `prices_matched < prices_found` fails the audit. Linked from `audits/engineering-governance-dashboard.md` as the single pricing-governance artifact.

### 7. Verification
- `npm test` → 8/8 pricing tests still pass.
- `npm run build && node scripts/audit-all.mjs` → 16/16 including new audit.
- `audits/pricing-map.csv` — all rows green.
- Manual spot-check `/tariff`, `/chennai-to-pondicherry-taxi`, `/chennai-to-tirupati-taxi`: prices match `calculateFare()`.

## Out of scope
Phase B — AI transparency, WebP rebrand, HowTo/Speakable schema, Best Value badges, WhatsApp/Call persistent CTAs, invoice PDF redesign, night-charge admin UI. Starts only after this closure is green.

## Technical notes
- `pricing.ts` already exports `ONEWAY_RATES` / `ROUNDTRIP_RATES`. Every rewritten file imports from there — never redeclare the numbers.
- DB, admin editor, MCP tools, and QuotationModal are already on the engine — do not touch them.
- Governance dashboard (`scripts/generate-governance-dashboard.mjs`) will pick up `audits/pricing-map.csv` automatically once written to `audits/`.
