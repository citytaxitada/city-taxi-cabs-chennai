# Phase 12 — Framework Consolidation

Adopt the v3.1 framework on Gummidipoondi, then consolidate the framework itself, then build Sri City as the flagship asset. No new modules are invented; this is adoption plus generalisation.

## Step 1 — Gummidipoondi v3.0 → v3.1 migration (highest priority)

The `gummidipoondi-to-chennai-taxi` entry in `src/data/reverseRouteContent.ts` currently carries no v3.1 fields (confirmed: all v3.1 keys appear only under the Sullurupeta entry). The v3.1 audit therefore scores it 64/100 with ten dimensions below threshold.

Populate, using the existing optional fields already on the interface:

- `entityDefinitions` — Gummidipoondi, SIPCOT Gummidipoondi, NH-16, Kavaraipettai, Ponneri, Minjur, Ennore/Kattupalli, MAA, with `alsoKnownAs` and `sameAs`.
- `decisionTrees` — SIPCOT employee, night-shift worker, airport flyer, family/relocation.
- `misconceptions` — suburban-train vs cab reality, app-cab availability, toll/permit inclusion, night surcharge.
- `travelTimeline` — hour-of-day (shift change, peak) and season (NE monsoon buffer) entries.
- `travelPurposes` and `intentMatrix` — one row per intent with the section that covers it.
- `travellerChain` — visitor → purpose → destination → vehicle → route → nearby entities → related pages.
- `evidenceRefs` — reference shared facts in `src/data/knowledgeEvidence.ts` instead of restating them.
- `knowledgePacks` — declare `KP-2026-08` plus the domain packs actually used (airport A5, industrial I2, railway R2, corporate C2, port PT1).
- `knowledgeGaps` — real open questions for this corridor, tracked as defects.

New shared evidence facts required for Gummidipoondi (added once to the register, reusable by Ponneri/Minjur/Ennore later): SIPCOT Gummidipoondi industrial estate, Kattupalli port, Ennore port, Gummidipoondi railway station, Kavaraipettai and Ponneri place facts, Minjur.

No page-level JSX changes: `ReverseRoutePage` already renders every v3.1 module conditionally.

## Step 2 — Cross-comparison and framework consolidation

Extend `scripts/audit-knowledge-asset-v31.mjs` (or add a sibling `scripts/audit-knowledge-crosscompare.mjs`) that diffs two or more route entries and writes `audits/knowledge-asset-v3.1/15-cross-comparison.md`:

- Retrieval questions / intents present on one page but absent on the other.
- Decision-tree personas that recur → candidates for a shared persona catalogue.
- Facts still inlined in route data instead of the shared register.
- Generic or template wording that repeats verbatim across routes (uniqueness defect).
- Modules drifting destination-specific.

Act on the output in the same phase: move recurring facts into `knowledgeEvidence.ts`, and lift any recurring persona/comparison shapes into `src/data/knowledgeModules.ts` as shared presets. Framework improvement is the deliverable, not just the two pages.

## Step 3 — Sri City v3.1 (flagship)

Apply the consolidated framework to `sricity-to-chennai-taxi` with the full industrial/institutional depth already researched: Kimberly-Clark, Daikin, LG, PepsiCo, Kellogg's, Panasonic, Havells, Blue Star, Thermax; KREA/IFMR/IIIT Sri City, Accord School, Chinmaya Vidyalaya; KREA head office at Alwarpet; Tirupati (Renigunta) airport as the alternate; Krishnapatnam and Kattupalli ports. No Foxconn. Travel-intent coverage spans employee, vendor, executive, airport, visitor, hotel, institution and logistics personas.

## Out of scope for this phase

Tada, Nellore, Ponneri, airport pages, Pondicherry, Vellore — they follow the roadmap order after Sri City. After Sri City ships, pause feature work and measure production signals (Search Console, Bing, AI Overview/Gemini/Perplexity citations, enquiries) before the next round.

## Technical notes

- Files touched: `src/data/reverseRouteContent.ts`, `src/data/knowledgeEvidence.ts`, possibly `src/data/knowledgeModules.ts`, `scripts/audit-knowledge-asset-v31.mjs`, plus generated `audits/knowledge-asset-v3.1/*`.
- Strictly additive: no URL, canonical, pricing, title or meta changes; existing sections untouched.
- Pricing stays sourced from the pricing engine; the pricing-consistency audit must stay green.
- Acceptance: Gummidipoondi and Sri City each score ≥ 90/100 on the v3.1 rubric with no dimension below 80, zero unregistered grounding facts, current knowledge pack declared, typecheck and build clean.
