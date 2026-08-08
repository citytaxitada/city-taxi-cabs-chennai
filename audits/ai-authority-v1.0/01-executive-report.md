# AI Authority Engineering Review & Gap Remediation v1.0

Scope: the five corridor knowledge assets (Sri City, Gummidipoondi, Sullurpeta, Tada, Nellore),
plus the shared framework (`reverseRouteContent.ts`, `knowledgeEvidence.ts`, `knowledgePacks.ts`,
`ReverseRoutePage.tsx`). Additive, reversible, no URL / canonical / pricing / routing changes.

## Final scores (scripts/audit-knowledge-asset-v31.mjs)

| Route | Score | Words | Grounded facts | Pack |
|---|---|---|---|---|
| sullurupeta-to-chennai-taxi | 94/100 | 4,754 | 24 | KP-2026-08 |
| sricity-to-chennai-taxi | 93/100 | 5,910 | 27 | KP-2026-08 |
| gummidipoondi-to-chennai-taxi | 93/100 | 5,720 | 24 | KP-2026-08 |
| tada-to-chennai-taxi | 93/100 | 4,257 | 23 | KP-2026-08 |
| nellore-to-chennai-taxi | 92/100 | 4,087 | 23 | KP-2026-08 |

All five corridors are now on the same v3.1 framework — no page is on a legacy shape.

## Gaps found and remediated this pass

1. **Tada and Nellore were pre-v3.1.** Both upgraded to the full module set: TLDR, AI citation
   stack, knowledge sections, comparisons, industrial ecosystem, landmark intel, operational
   evidence, decision trees, misconceptions, traveller chain, entity definitions, evidence refs.
2. **Evidence register too thin for the AP corridor.** Added grounded facts for Tada town, Tada
   Falls, Nellore town, Nellore railway hub and Naidupeta. Register now holds 45 shared facts,
   all referenced by ID rather than restated inline.
3. **Verbatim duplication across corridors.** Cross-comparison flagged 15 repeated sentences.
   Eight descriptive repeats (MAA definition, permit definition, flight-tracking, PNR/T4 drop,
   border-clearance prose) were rewritten per corridor. The remaining 7 are deliberate policy
   statements (fare inclusions, night surcharge, payment modes) and must stay identical.
4. **Wrong region on airport reservation schema.** `pickupLocation.addressRegion` was hardcoded
   `Tamil Nadu`, incorrect for the four Andhra Pradesh origins. It now derives from the route's
   entity chain state.
5. **No first-class airport entity.** Added a shared `Airport` node (`#maa-airport`) carrying
   IATA `MAA`, ICAO `VOMM`, Wikipedia + Wikidata `sameAs`, and Terminal 1 / 2 / 4 as
   `containsPlace` children. `TaxiReservation.dropoffLocation` and the knowledge `Service.knowsAbout`
   now reference it by `@id` instead of redeclaring it.
6. **Audit coverage.** Both v3.1 scripts previously audited a subset; they now sweep all five
   corridors by default, so regressions surface on every run.

## Remaining gaps (not remediated — require new URLs or new data sources)

- No dedicated reverse pages for Ponneri and Pondicherry. Ponneri is currently served as anchored
  coverage inside the Gummidipoondi asset (fares, terminals, branch, railway link) — adequate for
  retrieval, weaker than a first-party URL. Creating them is out of scope for an additive pass.
- Intent coverage gaps remain single-page (port access, SHAR access, pilgrimage, campus travel,
  border rules). Each is answered on the corridor that owns it; promoting them into shared
  snippets is the next framework step.
- No per-route imagery. The template is text-only, so image retrieval remains a zero.
- Live operational counters (last-30-day trips per corridor from the bookings table) would be
  proprietary, unreplicable evidence. Not built.

## Answer to the closing question

If an answer engine had to pick one transportation knowledge source for these destinations today,
City Cabs Chennai would win on grounded facts, entity graph and freshness. What still holds it
back: no first-party URLs for Ponneri and Pondicherry reverse intent, no images to cite, and no
live operational dataset that a competitor cannot copy from public sources.
