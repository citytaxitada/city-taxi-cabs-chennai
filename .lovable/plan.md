# Prerender Commercial Fare & Distance Authority Consolidation v1.0 — Audit & Architecture

Audit only. No files were changed. Everything below was verified this turn by reading the
files and by executing the actual pricing/canonical modules.

## A. Executive finding

The prerender pipeline is not the root problem. It is the **loudest symptom of four
parallel commercial authorities** that already disagree with each other inside `src/`:

```text
1. src/lib/pricing.ts          rate engine  (booking flow, quotations, MCP, canonical facts)
2. src/data/allRoutes.ts       49 routes with fixed sedan/suv/maxi fare bands
3. src/data/fareDestinations.ts  7 fare pages, correctly derived from pricing.ts
4. scripts/vite-plugin-prerender.mjs  68 hand-written STATIC_PAGE_META entries
   + src/data/routeContent.ts / reverseRouteContent.ts / clusterQueryIntent.ts literals
```

Measured, not estimated:

- `scripts/vite-plugin-prerender.mjs` — 1,157 lines, **453 `₹` occurrences**, 142 `km`
  occurrences. (The earlier "431" figure was of the same order; the exact count is 453.)
  All but a handful sit inside the 68-entry `STATIC_PAGE_META` literal map (lines 43–430).
- Route pages `/chennai-to-<x>-taxi`, locality pages, TN district pages and reverse routes
  are **already generated** from `allRoutes.ts` / `routeContent.ts` /
  `reverseRouteContent.ts` — they are not hand-written. Only **5 route pages** carry a
  hand-written override: Pondicherry (×3 variants), Tirupati, Kanchipuram.
- **Distance is healthy.** Canonical vs browse dataset: 51 canonical facts, 49 browse rows,
  **0 distance drift**.
- **Fare is not.** **48 of 49** routes disagree between `canonicalFacts.ts` (derived from
  `pricing.ts`, labelled `ESTIMATED`) and `allRoutes.ts` (fixed bands used by the prerender
  titles, the routes grid and the route pages). Examples:
  Gummidipoondi canon ₹2,600 / browse ₹1,800 · Sriperumbudur ₹2,600 / ₹1,500 ·
  Kanchipuram ₹2,600 / ₹2,200 · Tirupati ₹2,675 / ₹3,500 · Rameswaram ₹9,350 / ₹10,500.
  Only Pondicherry and the airport→Sri City leg agree, because they are owner-pinned.

This is the real blocker. Pointing the prerenderer at the canonical layer today would
rewrite ~48 publicly advertised fares in one build. That is a business decision, not a
refactor.

## B. Hardcoded commercial-value inventory

| Producer | ₹ literals | Feeds |
|---|---|---|
| `scripts/vite-plugin-prerender.mjs` (`STATIC_PAGE_META`, 68 entries) | 453 | prerendered title/desc/H1/intro/highlights/FAQ + FAQ JSON-LD |
| `src/data/reverseRouteContent.ts` | 266 | 5 reverse pages, prerender + React |
| `src/data/routeContent.ts` | 160 | route-page FAQ/highlights, prerender + React |
| `src/data/clusterQueryIntent.ts` | 124 | intent/answer blocks |
| `src/data/sriCityHubPages.ts` | 90 | Sri City hub cluster |
| `src/data/pondyAiStacks.ts` | 56 | Pondicherry AI stack |
| `src/data/fareDestinations.ts` | 40 | 7 fare pages — **derived, not literal** (₹ is formatting) |
| `src/data/allRoutes.ts` | 6 | label strings only; the fares are numeric fields |
| `public/llms.txt` | 8 | agent-facing summary |

## C. Classification matrix

- **A — must derive from canonical authority**
  - 5 hand-written route overrides in `STATIC_PAGE_META`
    (`/chennai-to-pondicherry-taxi`, `-one-way-`, `-round-trip-`, `/chennai-to-tirupati-taxi`,
    `/chennai-to-kanchipuram-taxi`) and `/pondicherry-to-chennai-taxi`.
  - 7 `/fare-from-chennai-to-*` entries (see conflict matrix — worst offenders).
  - Fare/distance strings in `routeContent.ts` `baseFaqs(...)` and
    `reverseRouteContent.ts` (`sedanFare`, `suvFare`, `distance`).
  - The single fare authority question: `allRoutes.ts` bands vs `pricing.ts` derivation.
- **B — legitimate package/local tariff** (not per-route): local rental slabs (₹1,300–₹3,300),
  airport slabs (₹700–₹2,300), tour packages (₹5,680 / ₹8,900 / ₹12,400), wedding ₹5,000,
  tempo ₹25/km, luxury ₹25/km. These already match `LOCAL_PACKAGES` / `AIRPORT_SLABS` or are
  product prices with no canonical route record.
- **C — third-party / reference**: airport prepaid-counter references, train/bus comparisons.
- **D — contextual non-commercial**: distances, durations, counts, ratings.
- **E — intentionally static business fact**: `₹15/km` and `₹22/km` headline rates (these do
  equal `ONEWAY_RATES.sedan.perKm` / `.suv.perKm`), phone number, GST wording.
- **F — requires owner verification**: the 48-route fare divergence, the Kanchipuram ₹1,400,
  and the 7 fare-page numbers.

## D. Canonical-source mapping

| Value class | Canonical source | Key |
|---|---|---|
| Per-km rate, bata, margin, minimum billable km | `src/lib/pricing.ts` `ONEWAY_RATES` / `ROUNDTRIP_RATES` | vehicle |
| Airport slab price | `pricing.ts` `AIRPORT_SLABS` | vehicle + km band |
| Local package price | `pricing.ts` `LOCAL_PACKAGES` | `"8hr-80km"` etc. |
| Route distance, canonical URL, inclusions, fare status | `src/data/canonicalFacts.ts` | `routeId` (`CHENNAI_PONDICHERRY`) |
| Owner-published fare | `canonicalFacts.ts` `PUBLISHED_PINS` | `routeId` + vehicle |
| Owner-published distance | `canonicalFacts.ts` `PUBLISHED_DISTANCES` | `routeId` |
| Route identity / display name / duration | `allRoutes.ts` | `id` (`chennai-pondicherry`) |

## E. Conflict / mismatch matrix (exact values)

| # | Surface | Value | Contradicts | Severity |
|---|---|---|---|---|
| 1 | prerender `/fare-from-chennai-to-pondicherry` (line 258) | 160 km, sedan ₹2,240, SUV ₹2,880, Innova ₹3,200 | hydrated page derives 150 km, ₹2,900 / ₹4,120 / ₹5,120; canonical 150 km, pinned sedan ₹3,200 | **P0** |
| 2 | prerender `/fare-from-chennai-to-tirupati` (259) | 140 km, ₹1,960 / ₹2,520 / ₹2,800 | hydrated ₹2,750 / ₹3,900 / ₹4,850; canonical 135 km | **P0** |
| 3 | prerender `/fare-from-chennai-to-vellore` (260) | 145 km, ₹2,030 | hydrated ₹2,830; canonical 140 km | **P0** |
| 4 | prerender `/fare-from-chennai-to-bangalore` (257) | ₹4,900 / ₹6,300 / ₹7,000 | hydrated ₹5,900 / ₹8,520 / ₹10,520 | **P0** |
| 5 | `/fare-from-chennai-to-coimbatore` / `-madurai` / `-trichy` (261–263) | ₹7,140 / ₹6,440 / ₹4,620 | hydrated ₹8,300 / ₹7,550 / ₹5,600 | **P0** |
| 6 | prerender `/chennai-to-kanchipuram-taxi` (388–398) | title "₹1,400 \| 75 km", SUV ₹2,100, Innova ₹2,400, airport leg ₹1,800 | `allRoutes` ₹2,200 sedan / ₹2,700 SUV; canonical derived ₹2,600 | **P0** |
| 7 | Sitewide | `allRoutes.ts` fixed bands | `canonicalFacts.ts` derivation on **48/49 routes** | **P0 (owner)** |
| 8 | `/drop-taxi-chennai`, `/routes` meta | Pondicherry ₹3,000, Tirupati ₹3,500, Bangalore ₹4,900, Vellore ₹2,600 | canonical Pondicherry pinned **₹3,200**; Bangalore browse ₹6,500 | **P1** |
| 9 | Reverse routes | `sedanFareToChennai` ₹3,000 vs `sedanFareToMAA` ₹3,200 (Sri City) | no canonical reverse record exists to validate against | **P1** |

The 7 fare pages share one signature: every prerendered fare equals `distance × 14`, a rate
that exists nowhere in `pricing.ts` (one-way sedan is ₹15/km + ₹500 bata + ₹150 margin, min
130 km). They are a retired rate card frozen into the build script.

## F. Route-direction audit

| Direction | Canonical coverage | Authority today |
|---|---|---|
| Chennai → destination (outstation one-way) | 49 records | canonical + browse (in conflict) |
| destination → Chennai (reverse) | **none** | `reverseRouteContent.ts` literals only |
| Airport → destination | 2 records (`CHENNAI_AIRPORT_SRI_CITY`, `CHENNAI_AIRPORT_PONDICHERRY`), both owner-pinned | canonical |
| destination → airport | **none** | `sedanFareToMAA` literals |
| Local / rental | `LOCAL_PACKAGES` | canonical |
| Drop-only (Kerala) | `regionalAuthority.ts` | canonical |

Reverse and destination→airport legs are **not** equivalent to their forward direction in the
current data (Sri City: ₹3,000 to Chennai, ₹3,200 to MAA) and must not be auto-derived.

## G. Target architecture

```text
pricing.ts ──► canonicalFacts.ts ──► commercialCopy (new, pure, build-time)
                                       ├─► vite-plugin-prerender.mjs (via ssrLoadModule)
                                       ├─► routeContent / reverseRouteContent FAQ builders
                                       └─► JSON-LD offer builders
allRoutes.ts ──► identity only (id, from, to, duration, destinationType)
```

`src/data/commercialCopy.ts`: pure, no React, no I/O. Exposes
`fareText(routeId, vehicle)`, `distanceText(routeId)`, `routeFareLine(routeId)` returning
formatted strings plus the `PUBLISHED | ESTIMATED` label. The prerender plugin already boots
a Vite SSR server and `ssrLoadModule`s `.ts` data files, so it can consume this with zero
client-bundle impact.

## H. Exact change plan (for the later implementation phase)

Phase 1 — no public number changes (safe):
1. Add `src/data/commercialCopy.ts` (derives from `canonicalFacts.ts`).
2. `vite-plugin-prerender.mjs`: `ssrLoadModule('/src/data/commercialCopy.ts')`; delete the
   5 hand-written route overrides + `/pondicherry-to-chennai-taxi` so those pages fall
   through to the existing generated branch.
3. Extend `scripts/audit-commercial-facts.mjs` with a prerender-vs-canonical assertion over
   built HTML, and a FAQ-text ↔ FAQ-JSON-LD parity check.
4. Make `allRoutes.ts` fares read from `canonicalFacts` pins where a pin exists (today only
   Pondicherry / Sri City — already consistent), leaving unpinned bands untouched.

Phase 2 — gated on owner confirmation (Section "requires owner verification"):
5. Decide the single fare authority per route, record it in `PUBLISHED_PINS`, then rewrite
   the 7 `/fare-from-*` entries and Kanchipuram from the canonical layer.

## I. Risks and rollback

- Deleting a `STATIC_PAGE_META` override changes that page's title/description → title
  length and uniqueness must be re-asserted (`audit-live-titles.mjs`, `audit-snippet-length.mjs`).
- `commercialCopy.ts` must never be imported from `src/components` or `src/pages`, or it
  pulls `canonicalFacts` → `allRoutes` into the client bundle. Enforce with a lint/audit rule.
- Rollback is per-file and mechanical: the overrides are self-contained literal entries.

## J. Validation plan

103/103 vitest · `audit-commercial-facts.mjs` (blocking + `STRICT=1`) ·
`audit-pricing-consistency.mjs` · `audit-regional-authority.mjs` · `audit-schema-validation.mjs` ·
FAQ text ↔ FAQ JSON-LD parity · prerendered HTML vs hydrated DOM on
`/chennai-to-pondicherry-taxi`, `/fare-from-chennai-to-tirupati`, `/chennai-to-kanchipuram-taxi`,
`/sri-city`, `/sullurupeta-to-chennai-taxi` · production build ·
`audit-perf-budget.mjs` before/after · zero unexpected fare/distance drift.

---

## SAFE TO CONSOLIDATE NOW

- `src/data/commercialCopy.ts` derivation layer + prerender wiring.
- Removing the 5 route overrides + `/pondicherry-to-chennai-taxi` (their generated
  equivalents already exist and already use the same browse values).
- Distances everywhere — canonical and browse agree on all 49 routes, 0 drift.
- Pondicherry and airport→Sri City fares — owner-pinned and already consistent.
- Validator, parity tests, lint rule, reports.

## REQUIRES OWNER VERIFICATION

1. The fare authority itself: for 48 routes the advertised band (`allRoutes.ts`) is not what
   `pricing.ts` computes. Which one is the price a customer pays?
2. The 7 `/fare-from-*` pages priced at `distance × 14` (Pondicherry ₹2,240, Tirupati ₹1,960,
   Vellore ₹2,030, Bangalore ₹4,900, Coimbatore ₹7,140, Madurai ₹6,440, Trichy ₹4,620).
3. Kanchipuram: ₹1,400 (prerender) vs ₹2,200 (site) vs ₹2,600 (engine); and 65 km / ₹1,800
   for the airport leg, which has no canonical record.
4. Distance variants on the fare pages: Pondicherry 160 vs 150, Tirupati 140 vs 135,
   Vellore 145 vs 140.
5. Reverse and destination→airport fares — no canonical record exists for either direction.

## MUST REMAIN STATIC

Local rental slabs, airport slabs, tour/wedding/luxury/tempo package prices, `₹15/km` and
`₹22/km` headline rates, third-party reference prices, phone/GST/business facts.

## OUT OF SCOPE

Booking flow and calculations, the pricing engine's rate values, database, MCP transport or
tool schema, analytics, auth, payments, new pages, redirects, canonical URLs, hreflang,
headings, client bundle, hydration.
