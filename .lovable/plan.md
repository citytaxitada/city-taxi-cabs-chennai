# Gummidipoondi Knowledge Asset Engineering v3.0

Turn `/gummidipoondi-to-chennai-taxi` into the definitive transportation knowledge asset for Gummidipoondi — additive only. No URL, canonical, template redesign, or existing-copy changes. Every new block is an optional data field, so the other four reverse routes render exactly as they do today.

Target page: `/gummidipoondi-to-chennai-taxi` (the reverse hub, which already carries the TLDR, AI Citation Stack, airport section and Kavaraipettai/Elavur/Ponneri coverage). The forward page `/chennai-to-gummidipoondi-taxi` keeps its current content and gains one contextual link into the new knowledge sections.

## What gets added to the page

1. **Intent navigation + answer-first passages** — each new H2 opens with a 25–60 word, self-contained answer (independently quotable for AI retrieval), covering: distance and travel time, tolls, highway/route choice, peak traffic, night travel, rain impact, railway alternative, bus alternative, airport connectivity.

2. **Industrial ecosystem section** — SIPCOT Phase 1/2, SIDCO estate, logistics parks, warehouses and distribution centres; who travels and *why* (factory visitors, vendor audits, shift movement, corporate transport), written as an operations handbook, not marketing.

3. **Decision support tables** — Taxi vs Train (Chennai Suburban), Taxi vs Bus, Taxi vs Self-drive, Sedan vs SUV vs Tempo, One-way vs Round-trip, Airport pickup vs Metro+taxi, Business vs Family travel. Each table has a one-line "choose X if…" verdict row.

4. **Corporate transportation intelligence** — operational workflow for factory visitors, vendor visits, conference/event attendees, employee shift transport, monthly contracts, executive airport transfers, GST/corporate billing cycle.

5. **Airport intelligence expansion** — extends the existing `#airport-transfer` block: T1/T2/T4 usage, meeting points, parking and waiting policy, flight-delay handling, late-night arrivals, luggage planning, executive-travel guidance.

6. **Route intelligence** — preferred NH-16 route, alternatives (GNT Road, ORR feeder), congestion windows, weekend and festival load, monsoon impact, evergreen roadworks guidance, recommended departure windows.

7. **Trust and policy grid** — hidden charges, GST invoice, corporate billing, payment modes, cancellation, waiting charges, driver verification, commercial and inter-state permits, night surcharge (₹250), extra luggage, safety.

8. **Local knowledge graph section** — contextual relationships and internal links: Chennai, Ponneri, Minjur, Tada, Sri City, Sullurupeta, Nellore, Ennore Port, Kattupalli Port, MAA, Kilambakkam bus terminus, Gummidipoondi railway station, NH-16 corridor. Links point to existing URLs only (Sri City, Tada, Sullurupeta, Nellore reverse routes, airport transfers, corporate cab, tariff, local rental) — no new routes created.

9. **FAQ expansion** — new questions only for intents not already answered on the page; existing seven FAQs untouched, and every new question string is checked against the site-wide FAQ set for collisions.

## Structured data (strengthen, do not duplicate)

Extend the existing `@graph` inside `ReverseRoutePage.tsx` — no second FAQPage, no second LocalBusiness, no `AggregateRating` on-page:

- `Place` node for Gummidipoondi with `geo` (GeoCoordinates), `containedInPlace` → `AdministrativeArea` Tiruvallur / Tamil Nadu, and `sameAs` Wikipedia + Wikidata.
- `knowsAbout` on the existing `TaxiService`: NH-16, SIPCOT Gummidipoondi, MAA (with `iataCode`), Ennore Port, Kattupalli Port, Gummidipoondi railway station — each with `sameAs` where a canonical URI exists.
- `speakable` selector extended to the new answer-first passages.
- New FAQ entries merge into the **existing** `FAQPage` node.
- All new schema is emitted only when the new optional data field is present, so other routes are untouched.

## Technical approach

- `src/data/reverseRouteContent.ts` — extend `ReverseRouteContent` with optional fields: `knowledgeSections`, `comparisons`, `industrialEcosystem`, `corporateIntel`, `routeIntel`, `trustPolicies`, `knowledgeGraphLinks`. Populate for Gummidipoondi only.
- `src/pages/routes/ReverseRoutePage.tsx` — conditional render blocks reusing existing `Card`, `Table`, `Accordion` primitives; new sections mount below the existing airport/nearby blocks so hero and LCP are unchanged. Extend `PageStickyNav` anchors.
- No new npm packages, no images, no client-side data fetching → zero performance regression. Text-only additions.
- Fares sourced from the existing entry (₹1,800 sedan / ₹2,800 SUV / ₹7,500 Tempo; MAA ₹2,100 / ₹3,200) so pricing audits stay green.

## Deliverables (written to `audits/gummidipoondi-knowledge-asset-v3.0/`)

`01-executive-report.md`, `02-gap-analysis.md`, `03-before-after.md`, `04-impact-and-risk.md`, `05-scores.csv` (information gain, entity graph, knowledge completeness, citation readiness, before vs after).

## Validation

- `scripts/audit-reverse-routes.mjs` re-run before/after — Gummidipoondi score must rise from 83/100 and no other route may regress.
- `scripts/audit-pricing-consistency.mjs` and `scripts/audit-sri-city-content.mjs` must stay clean.
- Typecheck + in-browser render check of the page.
- Final gate: "If an assistant could cite only one page for any reasonable Gummidipoondi travel question, is this enough?" — any unanswered intent from section 1 is a defect.
