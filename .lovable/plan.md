# Phase 14 — AI Authority Engineering & Gap Remediation v1.0

Goal: bring the five core knowledge assets (Sri City, Gummidipoondi, Sullurpeta, Tada, Ponneri, plus Nellore in the same corridor) to one consistent v3.1 authority standard, and close the framework-level gaps the existing audits already surface. Additive, reversible, no URL/canonical/pricing/routing changes.

## Verified current state

- `src/data/reverseRouteContent.ts` holds all reverse routes. Sri City (~745 lines), Gummidipoondi and Sullurpeta carry the full v3.1 pack with `knowledgeVersion: KP-2026-08`.
- **Tada and Nellore have no v3.1 pack at all** — ~180 lines each, legacy fields only (pickup zones, highlights, prose). No evidence register links, no gap engine, no proprietary dataset, no knowledge versioning.
- **Ponneri has no reverse-route entry.** It appears only as a mention inside Sri City/Gummidipoondi content, in `keepTnSlugs.ts` as `thiruvallur/ponneri`, and in `AirportTransfers.tsx` nearby coverage.
- `scripts/audit-knowledge-asset-v31.mjs` currently scores **only** `sullurupeta-to-chennai-taxi` (94/100), so Sri City and Gummidipoondi are unmeasured by the main scorecard.
- Cross-comparison run reports: **6 verbatim repeats** across pages, **10 intent labels covered on only one page**, 23 single-use evidence facts.
- Earlier reverse-route audit flagged: no `dateModified` on some WebPage nodes, no MAA `Airport`/Terminal sub-nodes in `knowsAbout`, thin inbound linking, FAQ collision between Sri City and Sullurpeta.

## What gets built

### 1. Tada v3.1 upgrade
Extend the `tada-to-chennai-taxi` entry with the same reusable modules the flagship pages use: TLDR answer block, AI citation stack (quick facts / takeaways / summary / checklist), decision table, canonical entity definition, local knowledge graph (Tada mandal, Tada Falls, NH-16, Sri City adjacency, AP-TN border), operational guidance, misconception corrections, traveller personas, evidence-register references, gap-discovery entries and `knowledgeVersion`. All facts sourced from existing project knowledge — no invented statistics.

### 2. Nellore v3.1 upgrade
Same module set, grounded on knowledge already in the project: Krishnapatnam Port, Nellore railway/bus hubs, medical college, SPSR district hierarchy, NH-16 corridor, existing fares (₹4,000 / ₹6,500 / ₹15,700 unchanged).

### 3. Ponneri authority coverage (no new URL)
Ponneri gets a first-class entity treatment on the surfaces that already exist: locality knowledge, anchored nearby-coverage block on the airport-transfer page, and entity relationships from Gummidipoondi/Sri City (Ponneri checkpost, Ponneri railway, Thiruvallur district hierarchy, Kattupalli port access). A dedicated `ponneri-to-chennai-taxi` page is listed as future work rather than created, so no new URL enters the sitemap in this phase.

### 4. Framework-level remediation
- De-duplicate the 6 verbatim repeats — rewrite one side of each so every retrieval chunk is unique.
- Break the Sri City ↔ Sullurpeta FAQ collision and any new collision introduced by Tada/Nellore.
- Promote single-page intents (border rules, permit rules, port access, alternate airport, industrial pickup) into shared reusable snippets so each corridor page answers them in its own words.
- Register new grounding facts in `src/data/knowledgeEvidence.ts` instead of inlining them.

### 5. Entity & schema hardening (additive)
- MAA `Airport` node with `iataCode` + Terminal 1 / Terminal 4 `Place` sub-nodes, wired through `knowsAbout`.
- `Place` + `GeoCoordinates` + `containedInPlace` (mandal → district → state) for each origin.
- `dateModified` / `datePublished` on every reverse-route WebPage node.
- All additions reference existing `@id`s from `src/lib/entityGraph.ts` — no node redeclaration, no rating duplication.

### 6. Audit coverage + deliverables
- Extend `scripts/audit-knowledge-asset-v31.mjs` to score all five corridor routes, not just Sullurpeta.
- Regenerate the v3.1 scorecard, gap report and cross-comparison.
- Write `audits/ai-authority-v1.0/` with: executive project status, AI authority score, citation readiness, knowledge completeness, remaining weaknesses, changes implemented, before/after table, zero-regression confirmation, and the answer to the closing question (what still blocks City Cabs Chennai from being the single chosen source).

## Validation before completion

TypeScript check, production build, `audit-knowledge-asset-v31`, `audit-knowledge-crosscompare`, `audit-pricing-consistency`, `audit-schema-rating-duplication`, `audit-sitemap-canonicals`, `validate-prerender`. Any failure is fixed before the phase is reported complete.

## Explicitly out of scope

No visual redesign, no new routes or URLs, no pricing edits, no metadata rewrites unless objectively wrong, no refactor of working components.
