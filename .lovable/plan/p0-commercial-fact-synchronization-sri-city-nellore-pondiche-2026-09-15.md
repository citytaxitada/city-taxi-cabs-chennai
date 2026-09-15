# P0 Commercial Fact Synchronization — Sri City/Nellore + Pondicherry

Trace completed before planning. Findings and the resulting scope are below.

## 1. Sri City → Nellore — STOP, no authority exists

Two customer-visible statements, both live:

- `src/pages/SriCity.tsx` line 894 — "Sri City ↔ Nellore · 100 km · 2 hr 30 min" (regional connectivity table)
- `src/data/clusterQueryIntent.ts` line 40 — "Sri City → Nellore · 115 km · 2 hr · Sedan ₹3,500 · SUV ₹4,500", rendered on the Sri City page through `QueryIntentBlock`

Both render on the same page. Classification of every other hit:


| Occurrence                                                                                      | Class                       |
| ----------------------------------------------------------------------------------------------- | --------------------------- |
| `clusterLegFacts.ts` — Sri City → Tirupati Airport 115 km / 2 hr 30 min                         | RELATED BUT DIFFERENT ROUTE |
| `knowledgeEvidence.ts` — Krishnapatnam Port "100 km north of Sri City"                          | RELATED BUT DIFFERENT PLACE |
| `knowledgeEvidence.ts` — Nellore "180 km north of Chennai"; Gummidipoondi "110 km from Nellore" | UNRELATED LEG               |
| `vite-plugin-prerender.mjs` — Sullurupeta → Nellore 75 km / 1 h 30 m                            | RELATED BUT DIFFERENT ROUTE |
| `llms.txt` — Chennai to Nellore 180 km                                                          | UNRELATED LEG               |


`src/data/clusterLegFacts.ts` is the corridor source of truth and carries **no** Sri City → Nellore leg. `canonicalFacts.ts` has no `SRI_CITY_NELLORE` pin. No authoritative value exists, so per the stop condition **this correction is not implemented** until the owner confirms the distance and drive time. Nothing is guessed.

Once confirmed, the fix is a single leg added to `clusterLegFacts.ts` (Sri City → Nellore, owner value, `bidirectional` per owner), with `SriCity.tsx` and `clusterQueryIntent.ts` both reading it — no second literal anywhere.

## 2. Pondicherry — what is actually wrong

Authority already exists and is correct: `canonicalFacts.ts` pins `CHENNAI_PONDICHERRY` at 150 km / ₹3,200 / ₹4,800 / ₹5,500 in `ALL_INCLUSIVE_ROUTES`, and `commercialCopy.ts` derives `pondicherryForwardCopy` from it. `pricing.ts` is not touched.

Three defects, all downstream of that authority:

**A. Extra-charge copy on `/fare-from-chennai-to-pondicherry`.** `FareClusterPage.tsx` prints "Toll, parking and ₹{driverBata} driver bata are extra" (line 183) and "Toll, parking, inter-state permit and GST extra at actuals" (line 212) for every destination, including the all-inclusive pinned route.

**B. Per-km contradiction on the same page.** The page title, the vehicle table (line 202) and the related-fare cards (line 350) publish `perKm`, while the one-way column shows the pinned totals. 150 × ₹15 = ₹2,250 ≠ ₹3,200.

**C. Stale forward SUV ₹4,500 / sedan ₹3,000.** Exactly one direct-forward surface: `src/pages/OneWayCabChennai.tsx` line 137 — "Chennai to Pondicherry · 150 km · ₹3,000 · ₹4,500".

## 3. Classification of every ₹4,500 Pondicherry hit


| File                                                                 | Class                      | Action                                         |
| -------------------------------------------------------------------- | -------------------------- | ---------------------------------------------- |
| `OneWayCabChennai.tsx:137`                                           | DIRECT FORWARD             | sync to pinned copy                            |
| `PondicherryToChennaiTaxi.tsx` (desc, FAQ, Offer 4500, table, prose) | REVERSE — separate product | frozen, except the cross-direction claim below |
| `ChennaiAirportToPondicherryTaxi.tsx` (desc, FAQ, Offer 4500, table) | AIRPORT → PONDICHERRY      | frozen                                         |
| `pondyAiStacks.ts:115,121,128`                                       | AIRPORT → PONDICHERRY      | frozen                                         |
| `PondyAirportConnectivity.tsx` (3 rows + prose)                      | AIRPORT CONNECTIVITY       | frozen fares; wording fixed below              |
| `ChennaiToPondicherryTaxi.tsx:223` (Pichavaram day trip ₹4,500)      | UNRELATED PRODUCT          | frozen                                         |


**Unsupported reverse claims** (rule 6). Two surfaces state the ₹4,500 SUV fare applies "in both directions": `PondicherryToChennaiTaxi.tsx` (FAQ + prose) and `PondyAirportConnectivity.tsx` line 65. Forward is ₹4,800, so the bidirectional claim is false. No reverse fare is invented: the fares stay, the "both directions / either direction" wording is removed and the sentence scoped to the leg the page owns.

## 4. Changes

1. `**canonicalFacts.ts**` — extend the existing `InclusionPolicy` usage with an explicit published pricing model on pinned all-inclusive routes (`pricingModel: "PUBLISHED_FIXED_ONE_WAY"`), so "this route has no per-km presentation and no extras" is a fact, not a page decision. Additive; no fare or distance changes.
2. `**commercialCopy.ts**` — expose `pricingModel`, `showPerKm` and an `extrasSentence` (`null` for all-inclusive routes) on `PublishedRouteCopy`. Still defines no numbers.
3. `**fareDestinations.ts**` — the Pondicherry entry carries the published policy flag read from the copy layer; other destinations unchanged.
4. `**FareClusterPage.tsx**` — route-specific rendering: when the destination is a published all-inclusive route, the extras lines are replaced by the approved "published one-way fare, inclusive of all charges — no hidden charges" statement, the per-km column/badges and the `₹X/km` title are replaced with the published one-way presentation, and the JSON-LD `AggregateOffer` reflects the pinned figures. Every other destination keeps today's per-km and extras behaviour untouched.
5. `**OneWayCabChennai.tsx**` — the Chennai → Pondicherry row reads `pondicherryForwardCopy`.
6. `**PondicherryToChennaiTaxi.tsx`, `PondyAirportConnectivity.tsx**` — remove the "same fare in both directions" claims only. Fares, distances and offers untouched.
7. `**scripts/vite-plugin-prerender.mjs**` — the `/fare-from-chennai-to-pondicherry` block is aligned with the new hydrated copy (title without `₹/km`, no extras language). Other prerender blocks untouched.

## 5. Regression guards

- `**scripts/audit-pondy-commercial-facts.mjs**` (new): fails on stale direct-forward ₹3,000 / ₹4,500 / ₹5,000, on a forward distance other than 150 km, on extra-charge or "at actuals" wording on a published all-inclusive route, on per-km presentation for a pinned route, on visible↔JSON-LD price disagreement, and on prerender↔component disagreement for the three forward URLs plus the fare page. Sibling products (reverse, airport, round-trip, tour, tempo) are excluded by the same line-scoping rule the existing `audit-pondy-fact-sync.mjs` uses.
- `**scripts/audit-sri-city-nellore-facts.mjs**` (new): fails if more than one Sri City → Nellore distance or drive time exists across source, prerender, JSON-LD and AI/FAQ content. Registered immediately; it stays red-free today only because the blocking owner answer is pending — until then it runs in report mode and is switched to blocking in the same commit that adds the confirmed leg.
- Both registered in `scripts/audit-all.mjs`; vitest cases added alongside the existing pricing tests.

## 6. Validation

`npx vitest run`, `npx tsgo --noEmit -p tsconfig.app.json`, `npx vite build`, `node scripts/audit-all.mjs`, plus a repository rescan for the retired forward values and a prerender/hydrated parity diff on the four Pondicherry URLs. A written report covers root causes, every file changed, every frozen surface with its reason, and any stale value left in the repository with its classification.

## 7. Not touched

`pricing.ts`, booking, payments, Razorpay, analytics, MCP, auth, database, URLs, slugs, canonicals, robots, hreflang, sitemap, performance providers, and every unrelated route or fare product. No new pages.

## Blocking question

Sri City → Nellore: is it **100 km / 2 hr 30 min** or **115 km / 2 hr**? Until you confirm, that correction stays unimplemented and both values remain as-is. Everything in sections 2–7 proceeds on approval.  
  
SRI CITY → NELLORE

Distance: 100 km

Drive time: 2 hr 30 min

Status: OWNER-CONFIRMED / FINAL / FIXED

Direction: Sri City → Nellore