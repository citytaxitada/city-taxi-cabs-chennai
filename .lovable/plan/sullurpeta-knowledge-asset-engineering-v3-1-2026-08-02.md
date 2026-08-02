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

**v3.1 — AI Citation Evidence Register:** every grounding fact becomes a registered row rather than loose prose. Columns: `fact` · `source` (NHAI, AAI, ISRO, IRCTC, APSRTC, Wikipedia/Wikidata, or `first-party`) · `verified` · `reviewDate` · `usedIn` (section count) · `inSchema` · `inFAQ` · `inQuickAnswer`. Stored in a shared `src/data/knowledgeEvidence.ts` register keyed by fact ID and referenced by slug, so the same verified fact is reused across routes instead of restated. Exported to `12-evidence-register.csv`; any fact without a source or with a stale review date fails the audit. This register is the long-term knowledge database — it grows past 500 facts as routes are added.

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

**v3.1 — heading stability contract:** section IDs and H2 text are frozen once shipped ("Airport Transfer Guide" stays "Airport Transfer Guide" forever — never "Airport Guide", "Airport Pickup" or "Airport Intelligence"). The audit script snapshots headings per slug and fails on any rename, so AI memory of the page stays stable.

**v3.1 — knowledge versioning:** the knowledge itself is versioned separately from the framework. Each page records `knowledgeAssetVersion` (3.1), `knowledgePack` (KP-2026-08) and per-domain pack versions — Airport A5, Industrial I2, Pilgrim P3, Port, Railway, Corporate, Temple, Tourism, Metro. Bumping a pack version signals a content refresh without touching the framework version, and the audit reports which pages lag behind the current pack.

## Module F — AI Retrieval Validation

Per-section Retrieval Probability and Citation Probability, plus separate depth scores for Knowledge Completeness, Decision Support, Operational, Airport, Industrial, Pilgrimage, Family-traveller and Corporate.

**v3.1 additions:**

- **Human Trust layer scored separately from AI Trust** — transparency, pricing clarity, safety, policies, driver verification, GST, corporate billing, waiting and cancellation each scored on their own.
- **AI citation quality checklist** — every section must satisfy all six: answers exactly one question, contains one verifiable fact, names one canonical entity, carries one standalone answer, states one internal relationship, contains no marketing language. Enforced by the audit script, not by eye.
- **AI retrieval test set** — 100+ real questions (SHAR access, airport before 6 AM, post-midnight taxi, best family vehicle, railway station pickup, temple trip, corporate billing, GST, night surcharge, airport waiting, Pulicat visit…) run against the page content. Every NO is logged as a defect with the exact missing fact.

## Module G — Knowledge Gap Discovery Engine (new in v3.1)

The completion test is not "can we write more" but "what remains unanswered". After the page is built, every question in the test set is scored on four columns — Answered? · Citation ready? · Needs more data? · Owner — and written to `09-knowledge-gap-report.csv`. Open rows are tracked defects, not backlog ideas, and they carry forward to the next iteration of this page and to the sibling routes.

Seed questions include: can I reach Chennai Airport before 6 AM, can tourists visit Sriharikota, is a taxi available after a launch, can foreign nationals enter SHAR, how much waiting time to expect, what is the nearest hotel.

## Reusable knowledge module framework

Every knowledge module is built once as a generic, data-driven component and reused across every route without rewriting anything: Airport, Industrial, Pilgrim/Temple, Port, Railway, Metro, Corporate, Tourism. A route composes the packs it needs — Ponneri 7, Sri City 8, Nellore 9, Chennai Airport 5 — purely by supplying data. Modules live under `src/components/knowledge/`; routes never carry module-specific JSX.

Sullurpeta is the second consumer of this framework, not a bespoke page: any Gummidipoondi block that is still route-shaped gets generalised while implementing Sullurpeta, and every subsequent destination costs less than the one before.

## Engineering contract

- Build reusable modules, not route-specific implementations; promote every reusable pattern into the shared framework.
- Prefer first-party operational knowledge over generic travel content.
- Every new section must improve at least one of: Information Gain, Retrieval Probability, Citation Probability, Decision Support, Knowledge Graph Completeness.
- Never introduce speculative, unverifiable or AI-generated facts. Every factual statement is attributable to first-party operational knowledge, a publicly verifiable source, or clearly marked observational guidance — and is registered in the Evidence Register.
- Preserve performance, indexability, schema integrity, URL structure and existing rankings.
- If a reusable framework enhancement is discovered during implementation, document it in the audit rather than silently introducing route-specific logic.

## Technical approach

- `src/data/reverseRouteContent.ts` — populate the existing optional v3.0 fields (`knowledgeSections`, `comparisons`, `industrialEcosystem`, `landmarkIntel`, `operationalEvidence`, `operationalMetrics`, `communityTips`, `entityChain`, `advisories`) for Sullurpeta only, plus new optional v3.1 fields: `entityDefinitions`, `decisionTrees`, `misconceptions`, `travelTimeline`, `travelPurposes`, `intentMatrix`, `travellerChain`, `knowledgePacks`, `evidenceRefs`.
- `src/data/knowledgeEvidence.ts` — new shared Evidence Register: fact ID → fact, source, verified flag, review date. Routes reference fact IDs; the register is the single source of truth.
- `src/components/knowledge/` — generic module components (Airport, Industrial, Pilgrim, Port, Railway, Metro, Corporate, Tourism, DecisionTree, Misconceptions, Timeline, EvidenceTable), each rendering only from data and each usable by any route.
- `src/pages/routes/ReverseRoutePage.tsx` — composes the modules conditionally with existing Cards, Tables and Accordions; sticky-nav anchors extended. Gummidipoondi and the other three routes are unaffected because every field is optional.
- `scripts/audit-knowledge-asset.mjs` — extended with the v3.1 gates (citation-quality checklist, heading-stability snapshot, retrieval test set, gap report, Human vs AI Trust, evidence-register completeness, pack-version lag) while staying slug-parameterised, so the same command can later score Sri City, Tada, Nellore, Ponneri, Chennai Airport and Pondicherry.
- No new packages, no images, no client fetches — text-only data additions below the hero, so LCP and bundle size are untouched.

## Deliverables — `audits/sullurupeta-knowledge-asset-v3.1/`

`01-executive-report.md`, `02-gap-analysis.md`, `03-before-after.md`, `04-impact-risk.md`, `05-scores.csv`, `06-competitor-gap.csv`, `07-retrieval-citation.csv`, `08-ai-grounding-validation.md`, `09-knowledge-gap-report.csv`, `10-intent-matrix.csv`, `11-citation-quality-checklist.csv`, `12-evidence-register.csv`, `13-reusable-module-registry.md` (which modules exist, which routes consume them, what was promoted this pass), plus the shared `nobody-covers-library.csv`.

## Validation gates

- `scripts/audit-reverse-routes.mjs` before/after — Sullurpeta must rise from 69/100, no other route may regress
- `scripts/audit-pricing-consistency.mjs` stays clean (fares unchanged)
- Knowledge-asset score ≥ 85/100; every section passes the six-point citation-quality checklist
- Every grounding fact resolves to a registered, sourced, verified evidence row
- Search intent matrix fully covered; every retrieval-test NO logged in the gap report
- No route-specific JSX added for anything a generic module could render
- TypeScript passes; in-browser render check; no duplicate schema nodes  
  
1. Avoid hardcoding audit targets
  You currently specify things like:
  > Knowledge-asset score ≥ 85/100
  Instead, I'd phrase it as:
  > "Knowledge-asset score must improve measurably over the previous audited version, with no regression in any existing production route."
  Why?
  Because your scoring rubric may evolve. You don't want implementation blocked by an arbitrary threshold if the rubric changes.
  ---
  ## 2. Treat competitor analysis as inspiration, not a specification
  In Module D, I'd add one sentence:
  > "Competitor analysis is used only to identify topical gaps. Implementation must be based on independently verified information and first-party knowledge."
  That keeps the project grounded and avoids accidental imitation.
  ---
  # One thing I would **not** change
  The Evidence Register references sources like Wikipedia, Wikidata, NHAI, AAI, IRCTC, APSRTC, and first-party observations. That's a sensible mix for grounding. Just ensure that when you publish operational guidance, it reflects current, verifiable information rather than assuming those sources never change.