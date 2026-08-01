# Gummidipoondi Knowledge Asset Engineering v3.0

Turn `/gummidipoondi-to-chennai-taxi` into the definitive transportation knowledge asset for Gummidipoondi — additive only. No URL, canonical, template redesign, or existing-copy changes. Every new block is an optional data field, so the other four reverse routes render exactly as they do today.

Target page: `/gummidipoondi-to-chennai-taxi` (the reverse hub, which already carries the TLDR, AI Citation Stack, airport section and Kavaraipettai/Elavur/Ponneri coverage). The forward page `/chennai-to-gummidipoondi-taxi` keeps its content and gains one contextual link into the new knowledge sections.

Built as six reusable modules (A–F) so the same framework can later be pointed at Sri City, Tada, Sullurupeta, Nellore, Ponneri, Chennai Airport and Pondicherry without rewriting anything.

---

## Module A — Information Gain Engine (on-page knowledge)

1. **Intent coverage with answer-first passages** — each new H2 opens with a 25–60 word self-contained answer, quotable without surrounding context: distance, travel time, tolls, highway choice, peak traffic, night travel, rain impact, railway alternative, bus alternative, airport connectivity.
2. **Industrial ecosystem** — SIPCOT Phase 1/2, SIDCO estate, logistics parks, warehouses, distribution centres; who travels and *why* (factory visitors, vendor audits, shift movement).
3. **Local landmark intelligence** — landmarks explained, not listed: why visitors go there, which companies operate there, which gates congest and when, best pickup points, nearby hotels and food stops, corporate visitor workflow.
4. **Route intelligence** — preferred NH-16 route, alternatives (GNT Road, ORR feeder), congestion windows, weekend and festival load, monsoon impact, evergreen roadworks guidance, recommended departure windows.
5. **Corporate transportation intelligence** — operational workflow for factory visitors, vendor visits, event attendees, employee shift transport, monthly contracts, executive airport transfers, GST billing cycle.
6. **Airport intelligence expansion** — extends `#airport-transfer`: T1/T2/T4 usage, meeting points, parking, waiting policy, flight-delay handling, late-night arrivals, luggage planning.
7. **Trust and policy grid** — hidden charges, GST invoice, corporate billing, payment modes, cancellation, waiting charges, driver verification, commercial and inter-state permits, ₹250 night surcharge, extra luggage, safety.
8. **Community knowledge layer** — Traveller, Corporate, Family, Night-travel, Airport, Festival, Senior-citizen and Foreign-visitor tips.
9. **Decision support tables** — Taxi vs Train, Taxi vs Bus, Taxi vs Self-drive, Sedan vs SUV vs Tempo, One-way vs Round-trip, Airport pickup vs Metro+taxi, Business vs Family. Each ends with a "choose X if…" verdict row.
10. **AI grounding facts** — every major section carries at least one verifiable anchor: distance, highway number, travel time, toll count, terminal, parking, luggage allowance, fare, permit, industrial zone, railway station, bus stand, taluk, district, coordinates.

## Module B — Evidence & Proprietary Data Engine

11. **Operational Evidence section** — first-party observations only, nothing fabricated, all values reviewed by you before publish: typical weekday travel observations, corporate pickup patterns, common airport pickup timings, experience-based route recommendations, rain-season observations, industrial shift timings.
12. **Operational Metrics block** — structured `operationalMetrics` field with a `basis` marker on every row (`observed` / `approximate`) so nothing reads as fake precision: average airport pickups, most-booked destination, most-booked vehicle, corporate vs family split, weekend demand, night-trip share, airport-transfer share, industrial-travel share. The structure is built to be fed by real analytics later without a redesign.

Any metric you cannot vouch for is left out rather than estimated.

## Module C — Knowledge Graph Engineering

13. **Relationship chain, rendered and in schema** — Gummidipoondi → Taluk → Tiruvallur District → Tamil Nadu → NH-16 → Chennai → MAA → Terminal → Taxi Service → City Cabs Chennai, shown as a readable hierarchy block and mirrored in JSON-LD.
14. **Schema strengthening (no duplication)** — extend the existing `@graph` in `ReverseRoutePage.tsx`; no second FAQPage, no second LocalBusiness, no on-page AggregateRating:
    - `Place` for Gummidipoondi with `geo`, `containedInPlace` → `AdministrativeArea` (Tiruvallur / Tamil Nadu), `sameAs` Wikipedia + Wikidata.
    - `knowsAbout` on the existing `TaxiService`: NH-16, SIPCOT Gummidipoondi, MAA (`iataCode`), Ennore Port, Kattupalli Port, Gummidipoondi railway station — with `sameAs` where a canonical URI exists.
    - `speakable` extended to the new answer-first passages; new FAQs merged into the existing `FAQPage`.
15. **Internal knowledge links** — contextual links to existing URLs only: Sri City, Tada, Sullurupeta, Nellore reverse routes, Ponneri/Minjur anchors, airport transfers, corporate cab, tariff, local rental. No new routes.

## Module D — Competitive Intelligence Engine

16. **Competitor gap audit** — script-driven comparison against HJ Cabs, Savaari, Gozo, Goibibo, MakeMyTrip, Ola Outstation, Chiku Cab, Bharat Taxi. Output three buckets per topic: they cover / we cover / **nobody covers**. The third bucket drives what gets written; the page ships only topics we can answer truthfully.

## Module E — AI Memory & Future-Proofing Architecture

17. **AI memory architecture** — distinct, stable section names, consistent terminology, one canonical name per entity, strict H2/H3 hierarchy, minimal pronoun ambiguity. Wikipedia structure, not blog structure.
18. **Advisory slots** — optional, initially static blocks that can later be driven by CMS/MCP without a redesign: Live Toll Updates, Road Closure, Festival Advisory, Airport Advisory, Industrial Shift Advisory, Corporate Notice, Weather Impact. Each renders only when data exists, so nothing shows empty today.

## Module F — AI Retrieval Validation Engine

19. **Per-section scoring** — every section scored for Retrieval Probability (High / Medium / Low) and Citation Probability (likelihood, reason, weakness, improvement). Effort goes only into Low-scoring sections.
20. **Knowledge Depth Scores** — Knowledge, Decision, Operational, Local, Corporate, Airport, Family-traveller and Industrial completeness, scored separately rather than one page score.
21. **Human Trust vs AI Trust** — scored as two distinct measures.
22. **Ultimate validation** — for each of Gemini, ChatGPT Search, Bing Copilot and Perplexity, run a question set and record whether the page alone answers it. Any miss is logged with the exact missing fact that would have caused another page to be retrieved; iterate until no major gap remains.

---

## Technical approach

- `src/data/reverseRouteContent.ts` — extend `ReverseRouteContent` with optional fields: `knowledgeSections`, `comparisons`, `industrialEcosystem`, `landmarkIntel`, `corporateIntel`, `routeIntel`, `trustPolicies`, `operationalEvidence`, `operationalMetrics`, `communityTips`, `entityChain`, `advisories`, `knowledgeGraphLinks`. Populate for Gummidipoondi only.
- `src/pages/routes/ReverseRoutePage.tsx` — conditional blocks reusing existing `Card` / `Table` / `Accordion` primitives, mounted below the current airport and nearby-coverage sections so the hero and LCP path are untouched. `PageStickyNav` anchors extended.
- New audit script `scripts/audit-knowledge-asset.mjs` — parameterised by slug (reusable for other locations), emits retrieval/citation/depth/trust scores and the competitor gap matrix. Wired into `scripts/audit-all.mjs`.
- Fares read from the existing entry (₹1,800 sedan / ₹2,800 SUV / ₹7,500 Tempo; MAA ₹2,100 / ₹3,200) so pricing audits stay green.
- Text-only additions, no new packages, no images, no client fetches → no performance regression.

## Deliverables — `audits/gummidipoondi-knowledge-asset-v3.0/`

`01-executive-report.md`, `02-gap-analysis.md`, `03-before-after.md`, `04-impact-and-risk.md`, `05-scores.csv` (information gain, entity graph, knowledge depth, human vs AI trust), `06-competitor-gap-matrix.csv`, `07-retrieval-and-citation-scores.csv`, `08-ai-grounding-validation.md` (the four-engine question set and residual gaps).

## Validation gates

- `scripts/audit-reverse-routes.mjs` before/after — Gummidipoondi must rise from 83/100, no other route may regress.
- `scripts/audit-pricing-consistency.mjs` and `scripts/audit-sri-city-content.mjs` stay clean.
- Typecheck plus in-browser render check.
- Final gate: if an assistant could cite only one page for any reasonable Gummidipoondi travel question, is this enough? Any unanswered intent is a defect.
