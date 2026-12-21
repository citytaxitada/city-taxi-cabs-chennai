# Truth Reconciliation Report — read-only audit (nothing changed)

Verdict: the 14-description plan must not be built as written. Its target pages are either redirected or hidden from search, and several planned figures conflict with published facts.

## 1. Canonical mapping of the 14 stored descriptions (BLOCKER)

Live check of cabschennai.in, `src/data/keepTnSlugs.ts`, `TNLocationPage.tsx` L625-635, `scripts/lib/tn-retired-slugs.mjs`.

| DB slug (`tn_locations`) | Live result at /tamil-nadu/{slug} | Real public page | Status |
| --- | --- | --- | --- |
| chennai/t-nagar, anna-nagar, guindy, mylapore, velachery | Redirect stub, noindex | /chennai/{same} (indexed, in sitemap) | CONFLICT: stored text never shown |
| chennai/fort-tondiarpet | Redirect, noindex | /tamil-nadu/chennai (noindex); a separate /chennai/tondiarpet exists | CONFLICT |
| cuddalore/virudhachalam | Redirect | /tamil-nadu/cuddalore (indexed) | CONFLICT |
| dindigul/palani | Redirect | /tamil-nadu/dindigul (indexed) | CONFLICT |
| mayiladuthurai/kuthalam | Redirect | /tamil-nadu/mayiladuthurai (noindex) | CONFLICT |
| nagapattinam/thirukkuvalai | Redirect | /tamil-nadu/nagapattinam (indexed) | CONFLICT |
| kanchipuram/sriperumbudur, madurai/madurai-west, ramanathapuram/rameswaram | 200, self-canonical, noindex,follow, not in sitemap | same | Stored text only after page loads; raw HTML uses a build formula |
| mayiladuthurai (district) | 200, noindex,follow | same | same |

No homepage fallback was found on any of the 14. None is indexable, so rewriting these 14 descriptions cannot change a search snippet. The stored titles also say "Chennai Airport to X", while the pages are headed "Chennai to X" (intent mismatch).

## 2. Distance and time

| Place | Planned | Published now | Source key | Status |
| --- | --- | --- | --- | --- |
| T. Nagar ↔ MAA | 14 km | 11 km, 28/39 min | `localityAirportFacts.ts` (centroid model, /chennai/t-nagar); DB FAQ 12-15 | CONFLICT |
| Anna Nagar ↔ MAA | 18 km | 14 km, 35/49 min | same; DB FAQ 17-20 | CONFLICT |
| Velachery ↔ MAA | 10.5 km | 8 km (locality page) vs 14 km (`vite-plugin-prerender.mjs` L94, L108, /airport-transfers) vs DB 10-12 | — | CONFLICT, two indexed pages disagree |
| Mylapore ↔ MAA | 16 km | 14 km (model) vs 15 km (`chennaiLocalities.ts` L684) vs DB 14-18 | — | CONFLICT |
| Guindy ↔ MAA | 7.5 km | 8 km (model and L268); DB FAQ 5-7 | — | CONFLICT |
| Fort Tondiarpet ↔ MAA | 22 km | Tondiarpet 24 km (model); DB 25-30 | — | UNVERIFIED (different place name) |
| Egmore ↔ MAA | 18 km | 16 km, sedan ₹1,000 / SUV ₹1,700 | model, `chennaiLocalities.ts` L718 | CONFLICT |
| Rameswaram | 560 km | 580 km / 9.5 h (`allRoutes.ts` chennai-rameswaram, route page, llms.txt L81) vs 560 km / 9 h (`destinationKnowledge.ts` L920, L957) | — | CONFLICT inside the site |
| Madurai West | — | Madurai 460 km / 7.5 h (`allRoutes.ts`); DB FAQ 455 km from MAA | no Madurai West endpoint source | UNVERIFIED |
| Palani 485, Virudhachalam 230, Kuthalam 290, Thirukkuvalai 320 | as listed | Only AI-written DB FAQs (Palani 485, Virudhachalam 215); Thirukkuvalai 320 equals the Nagapattinam town figure | none | UNVERIFIED |
| Mayiladuthurai | 280 km | DB 285 km, "ECR or NH36" | none in code | UNVERIFIED |
| Sriperumbudur | 45 km | City origin 45 km / 1 h (`allRoutes.ts`); from MAA 35 km (DB FAQ only) | — | PASS for city; MAA UNVERIFIED |

The locality airport distances are a straight-line model x 1.25, not measured road distance. No planned locality figure can be called exact.

## 3. Fares and inclusions

| Item | Values found | Status |
| --- | --- | --- |
| Rameswaram one-way sedan | Page ₹10,500-12,000 "Fixed fare" (`allRoutes.ts`); booking engine 580 x ₹15 + ₹500 + ₹150 = ₹9,350 (`pricing.ts` L53); FAQ "toll ₹800-1,000 and bata extra" (`routeContent.ts` L106); packages ₹22,000 "inclusive" (`destinationKnowledge.ts` L542, L963) vs ₹22,500 (`routeContent.ts` L108) vs ₹18,500 (L74) | CONFLICT |
| Madurai | Route and fare page agree on ₹8,500 / ₹12,000; engine ₹7,550; toll ₹600-800 (`routeContent.ts` L73) vs ~₹820 (`fareDestinations.ts` L269); route description says "Fixed fare", fare page says "Toll & bata extra"; night bata ₹400 (L75) vs ₹500/day | CONFLICT |
| Sriperumbudur from city | Page ₹1,500 "Fixed"; engine applies 130 km minimum = ₹2,600; payment floor ₹1,950 (`fareFloor.ts` L101); taluk page shows ₹2,200 (Kanchipuram fare) | CONFLICT, online payment at ₹1,500 would be refused |
| Sriperumbudur from MAA | Slab up to 35 km: sedan ₹1,500, SUV ₹1,800, only if 35 km is true | UNVERIFIED |
| Chennai → Sri City | ₹3,000 / 4,500 / 5,500 / 10,500, toll, permit, GST, parking, bata included (`canonicalFacts.ts` CHENNAI_SRI_CITY) | PASS |
| Sri City → Chennai | Same inclusions but parking not named (`reverseRouteContent.ts` L243) | Minor gap |
| MAA → Sri City | All-inclusive pin, 90 km, 2 h 30; general rule says airport pickup parking is extra (`airportFacts.ts` MAA_PICKUP_ACCESS_CHARGE) | CONFLICT, owner to confirm |
| MAA → Pondicherry | ₹3,200 / 4,800 / 5,500, airport parking, toll, permit included, owner-confirmed 6 Nov | PASS; general rule needs a stated exception |
| Airport floor | ₹800 sedan up to 15 km, ₹1,500 SUV up to 15 km (`pricing.ts` L68-82, `fareFloor.ts` L15) | PASS |
| Stored tariff rows | Sedan 10 km ₹700 (below floor); Crysta ₹27/km one-way vs ₹21 and 250 km minimum in code; Tempo ₹23 vs ₹24; waiting ₹100/h vs Pondicherry ₹150/h | CONFLICT; rows look unused by the site (UNVERIFIED) |
| Stored descriptions | "from ₹14/km" on one-way trips; one-way is ₹15, ₹14 is round trip | CONFLICT |
| Area route cards | Tirupati ₹3,400 (`chennaiLocalities.ts` L68, L682) vs owner ₹3,500; Tondiarpet airport "₹800-1,000" (L366) vs ₹1,200 | CONFLICT |

## 4. Airport policy

| Rule | Source | Finding | Status |
| --- | --- | --- | --- |
| "24/7 metered airport transfers" | `vite-plugin-prerender.mjs` L92 | Live in /airport-transfers raw HTML, once | CONFLICT |
| Flight monitoring, eligible pre-booked only | `airportFacts.ts` L64 | 13 of 14 stored rows promise "flight tracking" and "meet & greet" without condition; `routeContent.ts` L71 "Free flight tracking" | CONFLICT |
| Placard 6 hours ahead | `airportFacts.ts` L93 | Code pages correct; stored rows unconditional | CONFLICT (stored) |
| Waiting 30 / 60 min, West MLCP, T1/T4/T2 | `airportFacts.ts`, `airportAnswers.ts` | Consistent | PASS |
| Desk 05:00-22:00 | memory, `businessFacts` | Route descriptions say "Instant 24/7 confirm"; taluk formula "24/7 booking with drivers" | CONFLICT |

## 5. Heading, answer, FAQ, schema

- /tamil-nadu/chennai: title and heading read "Chennai to Chennai"; description ends "drivers, ." (broken formula, several district pages).
- Stored FAQs on the 4 live TN pages call a within-city airport ride an "outstation one-way cab".
- `TNLocationPage.tsx` L475-510 emits a LocalBusiness per location with the Anna Nagar office address and the town's coordinates; L578 emits FAQPage from stored AI-written FAQs. Both only on noindex pages. CONFLICT with the "no locality branches" rule.
- Not checked this turn: sitewide @id uniqueness and JSON validity. UNVERIFIED.

## 6. Metadata duplication and Search Console

- The five retired Chennai stubs carry the same title and description as their /chennai pages, correctly canonicalised and noindex. PASS.
- All /chennai/* descriptions share one template differing only by place name. Near-duplicate, out of scope.
- Full sitewide duplicate scan was not run (it needs a build). UNVERIFIED.
- Search Console, 21 Nov-18 Dec: 359 clicks, 36,312 impressions; AI Overviews and AI Mode combined 127 clicks, 7,391 impressions (already inside the totals). Top pages are /tariff, home, Kanchipuram route. None of the 14 URLs appears. No report was attached and no query-by-page data exists for these URLs, so no query-to-URL claim can be made.

## Corrected recommendation (for approval, not applied)

1. Drop the rewrite of the 10 redirected rows. Rewrite only the 4 live rows, with no distances, no ₹14/km, conditional flight monitoring and placard wording, outbound "Chennai to X" intent.
2. Fix indexed pages first: remove "metered" (prerender L92); settle Velachery 8 vs 14 km; settle Rameswaram 560 vs 580 km; replace "Fixed fare" and "Instant 24/7 confirm" in the route description formula in React and prerender together.
3. Owner decisions needed: Rameswaram and Madurai fare basis (page fare vs engine); Sriperumbudur ₹1,500 vs 130 km minimum; whether MAA → Sri City includes airport parking; Rameswaram package price.
4. Repair the "Chennai to Chennai" and "drivers, ." formula output.
5. Remove per-location LocalBusiness and stored-FAQ schema from `TNLocationPage.tsx`.
6. Align or retire the stored tariff rows after confirming they are unused.
7. Tests for each fix, `bun run test`, build. No publish.
