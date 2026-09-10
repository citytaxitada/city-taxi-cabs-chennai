# P0 Commercial Fact Synchronization — Chennai → Pondicherry (owner-confirmed only)

Make the **final owner-confirmed** Chennai → Pondicherry forward-leg facts the single published authority across every surface, and eliminate every direct-forward representation that contradicts them. Directional siblings (reverse, airport, round-trip, tour, Tempo) are separate commercial products and are audited but not changed.

## FINAL authority — not disputed, not re-derived

| Fact | Value | Source |
|---|---|---|
| Sedan one-way | ₹3,200 | `PUBLISHED_PINS.CHENNAI_PONDICHERRY`, owner-confirmed |
| SUV one-way | ₹4,800 | same pin |
| Innova Crysta one-way | ₹5,500 | same pin |
| Distance | 150 km | `PUBLISHED_DISTANCES.CHENNAI_PONDICHERRY` |
| Basis | one-way, all-inclusive / no hidden charges | `ALL_INCLUSIVE_ROUTES` |

No second pricing authority is created. `pricing.ts` is not modified; if the pinned figures turn out to be unrepresentable through the existing authority, work stops and the defect is reported instead.

MAA → Sri City stays pinned as-is and is not part of this pass.

## Pre-edit global trace (mandatory first step)

Before any file is touched, every repository occurrence of `3200`, `4800`, `5500`, `4500`, `5000`, `2240`, `2880`, `3000`, `150`, `155`, `160`, `165`, `Chennai to Pondicherry`, `Pondicherry fare`, `Pondicherry distance` is enumerated and classified into one of four buckets:

1. **DIRECT FORWARD** — a Chennai → Pondicherry one-way commercial fact. Synchronized.
2. **DIRECTIONAL SIBLING** — reverse, airport, round-trip, tour, Tempo. Reported, not changed.
3. **UNRELATED** — another route, package, hotel band, boat tariff, business fact, editorial number. Untouched.
4. **AMBIGUOUS** — cannot be safely classified. **Hard stop**: reported with file, line, value and context; no guess is made.

No numeric global replace is performed under any circumstance.

## A. Exact files and functions to modify

**New — one file only**

`src/data/commercialCopy.ts`
- `getPublishedRouteCopy(routeId)` — reads `canonicalFacts.ts` (which already derives from `pricing.ts`) and returns a frozen object: `{ sedan, suv, crysta, distanceKm, allInclusive, fareSentence, distanceSentence, faqPairs, offers }`.
- `pondicherryForwardCopy` — the single exported constant for `CHENNAI_PONDICHERRY`, consumed by pages, prerender and llms.txt generation.
- Deliberately **read-only**: no new prices are defined here; if a value is not pinned in `canonicalFacts.ts`, the helper returns `null` and callers keep their existing literal.

**Modified — forward-leg surfaces only**

| File | Function / region | Change |
|---|---|---|
| `scripts/vite-plugin-prerender.mjs` | `STATIC_PAGE_META['/chennai-to-pondicherry-taxi']`, `['/chennai-to-pondicherry-one-way-taxi']`, `['/fare-from-chennai-to-pondicherry']` | Replace hardcoded fare/distance substrings inside `title`, `description`, `intro`, `highlights`, `faqs` with the pinned values. Key names, ordering, title *structure* and length budgets unchanged. |
| `src/pages/ChennaiToPondicherryTaxi.tsx` | `pageTitle`, `pageDescription`, FAQ array, `HowToStep` text, speakable answer block, `PriceSpecification` nodes | SUV `4500 → 4800`; Crysta `5000 → 5500` where it describes the forward one-way leg. |
| `src/pages/ChennaiToPondicherryOneWay.tsx` | FAQ array, hero chips, fare table cells, `buildTripSchema` price, `HowToStep` | Same SUV/Crysta correction; distance already 150 km — left alone. |
| `src/data/pondyAiStacks.ts` | `chennai-to-pondicherry-one-way-taxi` and `chennai-to-pondicherry-taxi` entries | SUV `₹4,800` is already correct there; only the `chennai-to-pondicherry-taxi` `quickFacts`/`summary` strings are re-sourced from the helper so they cannot drift again. |
| `src/data/fareDestinations.ts` | `pondicherry` entry | `mk(150)`-derived answers replaced by the pinned figures so `/fare-from-chennai-to-pondicherry` stops publishing ₹2,240 / ₹2,880 / ₹3,200. |
| `public/llms.txt` | lines 31–32 | Make the hub line and the one-way line state the same sedan/SUV/Crysta set. |
| `scripts/audit-all.mjs` | registry array | Register the new audit (below). |

**New audit**

`scripts/audit-pondy-fact-sync.mjs`, modelled on `scripts/audit-cluster-fare-sync.mjs`: blocking, exit 1 on drift. It checks, for the forward leg only, that (a) no retired literal (`₹2,240`, `₹2,880`, `₹3,000 sedan` on a Pondicherry surface, `160 km`, `165 km` on the cluster pages) survives, (b) prerender `STATIC_PAGE_META`, page source, FAQ text, FAQ JSON-LD and every `Offer`/`PriceSpecification` on the three forward URLs carry the identical pinned set, and (c) `llms.txt` agrees.

## B. Exact values to synchronize

| Surface | Before | After |
|---|---|---|
| prerender `/chennai-to-pondicherry-taxi` title | `₹3,000` | `₹3,200` |
| prerender `/chennai-to-pondicherry-taxi` desc + intro + highlights + FAQ | `₹3,000 / ₹4,500 / ₹5,000`, `160 km` | `₹3,200 / ₹4,800 / ₹5,500`, `150 km` |
| prerender `/chennai-to-pondicherry-one-way-taxi` | `₹3,000 / ₹4,500 / ₹5,000`, `160 km` | `₹3,200 / ₹4,800 / ₹5,500`, `150 km` |
| prerender `/fare-from-chennai-to-pondicherry` | `₹2,240 / ₹2,880 / ₹3,200`, `160 km` | `₹3,200 / ₹4,800 / ₹5,500`, `150 km` |
| hub page rendered fare + FAQ + HowTo + PriceSpecification | SUV `₹4,500`, Crysta `₹5,000` | SUV `₹4,800`, Crysta `₹5,500` |
| one-way page table, chips, FAQ, Trip/Offer schema | SUV `₹4,500` | SUV `₹4,800` |
| `fareDestinations.pondicherry` FAQ answers | engine-derived | pinned set |
| `llms.txt` hub line vs one-way line | ₹4,800 on one line only | ₹4,800 on both |

Everything above is a *forward-leg, owner-confirmed* value. Nothing else moves.

## C. Separate commercial products — audited and reported, NOT changed

These are different directional or product facts, not alternative versions of the forward fare. Each is checked and any remaining contradiction is listed in the final report without being edited.

- `/pondicherry-to-chennai-taxi` — every fare, distance and FAQ. No reverse value is inferred from the forward pin.
- `/chennai-airport-to-pondicherry-taxi` — fares and the 145 / 150 / 155 km disagreement; not rewritten with the 150 km city figure.
- Destination → MAA drop fares on the reverse page.
- Round-trip matrix: 1D ₹5,680 · 2D ₹8,900 · 3D ₹12,400 · 4D ₹16,200 and the SUV ladder.
- `/chennai-to-pondicherry-tour-package` package prices.
- Tempo Traveller ₹11,600 and `maxiCabFare` in `allRoutes.ts`.
- `canonicalFacts.CHENNAI_AIRPORT_PONDICHERRY.distanceKm` — separate airport authority, left as-is.
- Unrelated numbers that merely contain 150/155/160/165 (hotel bands, boat tariffs, other routes).

**Blog exception:** `/blog/best-time-to-visit-pondicherry-from-chennai` states "165 km, 3 hours" as a direct claim about this exact route, so it is a DIRECT FORWARD occurrence and is corrected to 150 km. Contextual editorial numbers elsewhere in the same posts are untouched.

Also unchanged: URLs, canonicals, title structure, meta architecture, hreflang, robots, redirects, sitemap structure, headings, page count, booking flow/UX, database, payments, auth, analytics, MCP transport and tool contracts, hydration architecture, critical rendering path, client bundle architecture, `pricing.ts`, `schemaSerializer.ts` / entity-graph architecture.

## D. Data flow

Before:
```text
pricing.ts ─► canonicalFacts.ts ─► allRoutes / pondyAiStacks     (₹3,200 / ₹4,800 / 150 km)
prerender STATIC_PAGE_META (literals)                            (₹3,000 / ₹4,500 / 160 km)
page components (literals)                                       (₹3,200 / ₹4,500 / 150 km)
fareDestinations.ts mk(150)                                      (₹2,240 / ₹2,880 / 160 km)
llms.txt (literals)                                              (mixed)
```

After:
```text
pricing.ts
   └─► canonicalFacts.ts  (PUBLISHED_PINS + PUBLISHED_DISTANCES = authority)
          └─► commercialCopy.ts  (getPublishedRouteCopy → frozen strings + offers)
                 ├─► scripts/vite-plugin-prerender.mjs   (3 forward keys)
                 ├─► page components: hub + one-way      (text, FAQ, HowTo, Offer)
                 ├─► pondyAiStacks.ts                    (quickFacts, summary)
                 ├─► fareDestinations.pondicherry        (FAQ answers)
                 └─► public/llms.txt                     (2 lines)

audit-pondy-fact-sync.mjs ── blocking gate over all of the above
reverse / airport / round-trip / tour surfaces ── untouched, no edge into the new path
```

## E. Regression risks

| Risk | Likelihood | Mitigation |
|---|---|---|
| Snippet change on an indexed page (`/fare-from-chennai-to-pondicherry` carries traffic) | Certain — it is the point | Single pass, no URL/canonical/title-structure change; price correction only |
| Perceived price increase (₹2,240 → ₹3,200 on the fare page) | Certain | The ₹2,240 card is a retired engine derivation, not an owner price; correcting it removes a contradiction rather than raising a real fare |
| Prerender/hydration mismatch introduced by partial edits | Medium | Audit compares prerender literal against page literal for the same URL |
| Title exceeding 60 chars after `₹3,000 → ₹3,200` | Low | Same character count; audit-snippet-length re-run |
| Accidental reverse-leg edit while search-replacing `₹4,500` | Medium | Edits scoped by file; reverse and airport pages excluded from the change set and asserted unchanged by `git diff --stat` |
| Bundle/perf impact | Very low | `commercialCopy.ts` is a small pure module already in the data graph; measured against current build output |

## F. Validation gates (all must pass before the change is considered done)

1. `npm test` — 103/103 vitest.
2. `node scripts/audit-pondy-fact-sync.mjs` — new blocking gate, zero drift.
3. `node scripts/audit-commercial-facts.mjs`.
4. `node scripts/audit-route-content.mjs`.
5. `node scripts/audit-reverse-routes.mjs` — must report **no change** for Pondicherry.
6. `node scripts/audit-schema-validation.mjs` + `audit-schema-rating-duplication.mjs`.
7. FAQ text ↔ FAQ JSON-LD parity for the three forward URLs (asserted inside the new audit).
8. Prerender ↔ hydrated-DOM parity: build, then headless-browser read of the three URLs comparing rendered fare/distance against the prerendered HTML.
9. `npx tsgo --noEmit -p tsconfig.app.json`, then production build clean.
10. `node scripts/audit-perf-budget.mjs` and bundle-size diff vs the pre-change build.
11. `node scripts/audit-sitemap-canonicals.mjs` + `audit-https.mjs` — canonical, hreflang, robots and sitemap entries byte-identical.
12. `git diff --stat` reviewed: no file outside section A appears, and no reverse/airport/round-trip surface is in the diff.

13. `node scripts/audit-regional-authority.mjs` and a global stale-value rescan of the classification buckets.

Gate 5 and gate 12 together are what guarantee the section C products stayed untouched.

## G. Acceptance criteria

Exactly one published answer exists for "Chennai to Pondicherry taxi fare": **Sedan ₹3,200 · SUV ₹4,800 · Innova Crysta ₹5,500 · 150 km · one-way · all-inclusive, no hidden charges.** No direct-forward public page, prerendered HTML, JSON-LD node, FAQ answer, AI/GEO data file or llms.txt line may contradict it.

## H. Final report delivered after implementation

A. every file changed · B. every forward surface synchronized · C. confirmation of the four final figures · D. every obsolete forward value removed · E. remaining reverse/airport/round-trip/tour discrepancies listed but unchanged · F. test, audit and build results · G. bundle/performance comparison · H. confirmation `pricing.ts` untouched · I. confirmation booking/DB/analytics/MCP/auth/payments untouched · J. confirmation `schemaSerializer`/entity graph preserved (no duplicate Organization, LocalBusiness, WebSite, BreadcrumbList or anonymous commercial entity) · K. per-file diff justification.

## Not in this pass

AI/Gemini/ChatGPT/Perplexity/Copilot enhancements, the measurement phase, new pages, hub-page splitting, internal-link additions, ImageObject metadata, inclusion-transparency copy — all deferred to their own approved runs.
