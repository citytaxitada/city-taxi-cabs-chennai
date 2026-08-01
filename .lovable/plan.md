# Sullurpeta Knowledge Asset Engineering v3.1

**Primary objective:** transform this page from a taxi booking landing page into the most comprehensive transportation knowledge asset for this destination. Every addition must increase information gain, retrieval value, decision-support quality and citation potential while preserving performance, URL structure, pricing integrity and existing SEO signals.

Apply the proven Gummidipoondi Modules A–F framework to `/sullurupeta-to-chennai-taxi`, extended with Module G, engineered around its own retrieval profile: Sriharikota/ISRO access, Sri City workforce, Pulicat Lake, Chengalamma pilgrimage, Chennai Airport and AP–TN border logistics.

Additive only. URL, canonical, hero, fares (₹3,200 sedan / ₹5,500 SUV / ₹11,500 tempo, MAA ₹3,400 / ₹5,800), metadata, existing copy and template stay exactly as they are. Every new block is an optional data field, so the other four reverse routes render unchanged.

## Module A — Information Gain Engine

Answer-first `knowledgeSections` (each opens with a 25–60 word self-contained, quotable answer plus grounding facts):

1. Distance and realistic travel time (80 km, NH-16)
2. NH-16 route intelligence — departure windows, truck movement, weekend load, festival traffic, rain and fog, night driving
3. Chennai Airport transfer workflow — T1 / T2 / T4, arrivals meeting points, parking, waiting policy, flight delays, late-night arrivals, luggage, executive and corporate pickup, foreign visitors
4. Early-morning airport departures and pre-dawn planning
5. Railway connectivity — Sullurpeta railway station vs taxi
6. APSRTC bus stand, Kilambakkam Bus Terminus and long-distance options
7. Sriharikota transportation intelligence — public approach road, security perimeter, visitor and contractor procedures, official visit logistics, gate pickup planning. Factual operational guidance only, no speculation about restricted-zone procedures we cannot verify
8. Pilgrimage intelligence — Chengalamma Parameswari Temple, nearby temples, family and elderly passenger planning, best pickup points
9. Pulicat Lake and border corridor travel (Tada, Sri City, Nellore, Ponneri, Gummidipoondi)
10. Night travel, monsoon travel and weekend congestion
11. Chennai city drop planning — airport, OMR, T-Nagar, Anna Nagar, Central/Egmore
12. Trust and policy grid — GST, corporate billing, waiting policy, ₹250 night surcharge, driver verification, commercial and AP/TN inter-state permits, airport parking, extra luggage, payment modes, cancellation

`industrialEcosystem` covers Sri City SEZ tenants, ISRO SHAR contractors and vendor movement, with who travels and why. `landmarkIntel` explains each landmark (railway station, APSRTC bus stand, SHAR approach road, Pulicat Lake, Chengalamma Temple, Tada) rather than listing it. `communityTips` splits advice by Families, Corporate, Foreign travellers, Senior citizens, Airport passengers, Pilgrims, ISRO visitors, Industrial visitors and Night travellers.

`comparisons` — decision tables, each ending in a "Choose X if…" verdict row: Taxi vs Train, Taxi vs APSRTC, Taxi vs Self-drive, Sedan vs SUV, One-way vs Round-trip, Airport pickup vs Metro, Business vs Family, Senior-citizen travel.

### v3.1 additions to Module A

- **Retrieval snippets** — every section closes with a 40–60 word standalone "Quick answer" block, quotable with zero surrounding context.
- **Canonical entity definitions** — each entity defined once, in one canonical form, and reused verbatim: Sriharikota, SDSC SHAR, Pulicat Lake, APSRTC, NH-16, MAA, Chengalamma Temple, Sri City, SIPCOT, Tirupati District.
- **Decision trees** — "If… then choose…" flows for Airport, Family, Corporate, Pilgrim, Foreign visitor, Senior citizen and Factory visitor, replacing paragraph advice.
- **Common misconceptions** — corrected plainly: Sullurpeta is not Sriharikota, app-cabs are not reliably available for this corridor, general visitors cannot enter SHAR, the railway station is not the launch-viewing point.
- **Transportation timeline** — hour-of-day and season-of-year load: morning airport peak, factory shift movement, school traffic, temple crowds, weekend peak, publicly announced launch-day traffic, festival season, monsoon.
- **Why people travel here** — travel purpose as semantic intent: SHAR contractors, Sri City employees, pilgrims, airport passengers, Pulicat tourism, family visits, government inspections.
- **Search intent matrix** — coverage checklist across Airport, Pilgrim, Tourist, Corporate, Family, Industrial, Railway, Hotel, Night, Monsoon, Weekend and Emergency intents; any uncovered intent is a defect.

## Module B — Evidence & Operational Knowledge

`operationalEvidence` — first-party observations only: common airport pickup windows, frequent Chennai destinations, ISRO/Sri City corporate pickup patterns, monsoon-season observations, weekend demand shape.

`operationalMetrics` — every row carries a `basis` marker (`observed` / `approximate`): most-used MAA terminal, airport-transfer share, corporate vs family split, night-trip share, industrial-travel share. Anything not vouchable is omitted rather than estimated.

**v3.1 — proprietary knowledge:** only things City Cabs actually knows — most common pickup requests, most common airport requests, the corporate booking workflow, rain detours drivers actually take, driver recommendations, and the pickup mistakes customers repeatedly make. Nothing fabricated; anything uncertain is omitted.

## Module C — Knowledge Graph Engineering

Extend the existing `@graph` in `ReverseRoutePage.tsx` — no second FAQPage, no second LocalBusiness, no on-page AggregateRating.

- `Place` for Sullurpeta with `geo`, `containedInPlace` → Tirupati District → Andhra Pradesh, `sameAs` Wikipedia + Wikidata
- `knowsAbout` on the existing `TaxiService`: Sullurpeta Railway Station, APSRTC, Satish Dhawan Space Centre SHAR, Pulicat Lake, NH-16, Chennai International Airport (`iataCode` MAA), Sri City, Tada
- `entityChain` rendered as a readable hierarchy and mirrored in JSON-LD: Sullurpeta → Tirupati District → Andhra Pradesh → NH-16 → Chennai → MAA → City Cabs Chennai
- **v3.1 — traveller relationship chain** alongside the place chain: Visitor → Purpose → Destination → Vehicle → Travel time → Route → Nearby entities → Related pages, rendered and mirrored in schema
- New FAQs merged into the existing `FAQPage`; `speakable` extended to the new answer passages

Internal links point only at existing URLs: Sri City, Tada, Nellore, Gummidipoondi reverse routes, Ponneri anchors, airport transfers, corporate cab, tariff, local rental.

## Module D — Competitive Intelligence

Deterministic gap comparison against HJ Cabs, Gozo, Savaari, Goibibo, MakeMyTrip, Bharat Taxi, Chiku Cab, Ola Outstation. Output three buckets per topic — They cover / We cover / Nobody covers — and write only from the third bucket where we can be truthful.

**v3.1 — "Nobody covers this" library:** the third bucket is stored as reusable, slug-tagged data (`audits/knowledge-asset-v3.0/nobody-covers-library.csv`) rather than a one-off report, so the moat accumulates across Gummidipoondi, Sullurpeta, Sri City, Tada, Nellore, Ponneri, Chennai Airport and Pondicherry.

## Module E — AI Memory Architecture

Stable section IDs and headings, one canonical name per entity, strict H2/H3 hierarchy, Wikipedia-style organisation. `advisories` slots (Airport, Weather, Festival, Road Closure, Traffic, ISRO, Corporate) render only when populated, so nothing shows empty today.

## Module F — AI Retrieval Validation

Per-section Retrieval Probability and Citation Probability, plus separate depth scores for Knowledge Completeness, Decision Support, Operational, Airport, Industrial, Pilgrimage, Family-traveller, Corporate, Human Trust and AI Trust.

## Technical approach

- `src/data/reverseRouteContent.ts` — populate the existing optional v3.0 fields (`knowledgeSections`, `comparisons`, `industrialEcosystem`, `landmarkIntel`, `operationalEvidence`, `operationalMetrics`, `communityTips`, `entityChain`, `advisories`) for Sullurpeta only. Pilgrimage, airport, corporate, route and trust intelligence ride on `knowledgeSections` — the same shape Gummidipoondi uses — so no new interface variants and no template redesign.
- `src/pages/routes/ReverseRoutePage.tsx` — already renders every module conditionally; only the `Place`/`knowsAbout` schema values are parameterised per route if not already generic. Existing Cards, Tables, Accordions and sticky nav reused.
- `scripts/audit-knowledge-asset.mjs` — already slug-parameterised; run it for `sullurupeta-to-chennai-taxi` and emit deliverables into `audits/sullurupeta-knowledge-asset-v3.0/`.
- No new packages, no images, no client fetches — text-only data additions below the hero, so LCP and bundle size are untouched.

## Deliverables — `audits/sullurupeta-knowledge-asset-v3.0/`

`01-executive-report.md`, `02-gap-analysis.md`, `03-before-after.md`, `04-impact-risk.md`, `05-scores.csv`, `06-competitor-gap.csv`, `07-retrieval-citation.csv`, `08-ai-grounding-validation.md`.

## Validation gates

- `scripts/audit-reverse-routes.mjs` before/after — Sullurpeta must rise from 69/100, no other route may regress
- `scripts/audit-pricing-consistency.mjs` stays clean (fares unchanged)
- Knowledge-asset score ≥ 85/100
- TypeScript passes; in-browser render check; no duplicate schema nodes
