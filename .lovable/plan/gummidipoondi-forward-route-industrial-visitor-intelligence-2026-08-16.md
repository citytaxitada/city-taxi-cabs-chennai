# Gummidipoondi Forward Route — Industrial Visitor Intelligence (Additive Only)

Enhance only `/chennai-to-gummidipoondi-taxi`. No redesign, no rewrite, no new URL, no new schema types, no pricing or booking changes.

## Step 1 — Comparative gap analysis (before any code)

Compare the current Gummidipoondi forward page against the live `/tariff`, `/chennai-to-pondicherry-taxi` and `/sri-city` pages and record, in an audit note, which answer-layer assets those stronger pages carry that Gummidipoondi does not. Confirmed structural differences to measure:

- Gummidipoondi forward page renders only the generic `RoutePageTemplate` path: quick facts, fares, highlights, popular stops, generic destination knowledge pack, comparison table, FAQs.
- Sri City and the Pondicherry cluster additionally carry named-entity blocks (employers, institutions, terminal-level airport connectivity, reverse-intent matrices, curated citation stacks).
- The Gummidipoondi *reverse* page (`/gummidipoondi-to-chennai-taxi`) already carries the full v3.1 knowledge framework (entity definitions, misconceptions, timelines, traveller chain, intent matrix, accommodation, evidence register) — the forward page carries none of it.

Output: `audits/gummidipoondi-forward-gap-v1.0.md` with a before/after coverage table.

## Step 2 — What gets added to the page

An optional, data-driven "Industrial Visitor Intelligence" layer rendered only when a slug has data. Question-led headings, answer-first passages (25–60 word opening answer, then short standalone facts):

1. Gummidipoondi identity and alternate names/spellings.
2. Chennai and MAA connectivity (route, corridor, typical journey behaviour — no invented figures).
3. NH-16 corridor description.
4. SIPCOT Gummidipoondi industrial areas and expansion phases.
5. Relevant industrial villages in the taluk.
6. Verified factories/industries only (each individually sourced).
7. Railway connectivity (suburban/EMU line, station role).
8. Relationships with Sri City, Tada and Ponneri.
9. Industrial visitor travel patterns (shift, vendor visit, audit visit).
10. Verified nearby accommodation only.
11. Visitor journeys: airport → hotel → factory → hotel → airport, including early reporting and multi-day/multi-factory days.
12. First-party City Cabs operational experience, clearly labelled as such.

Anything not confidently verified as of the verification date is excluded and logged as an open gap, not published.

## Step 3 — Verification protocol (blocking)

- Two independent current signals per fact where possible; official source preferred.
- Search-result snippets alone are not verification.
- If current operating status or location cannot be confirmed, the item is treated as unverified and excluded even if older directories list it.
- Every published fact is appended to the shared register in `src/data/knowledgeEvidence.ts` with source, source URL and verification date.
- No invented companies, distances, statistics, customer counts, contracts, hotels, prices or claims.

## Technical notes

- Reuse the existing v3.1 framework — no new component system. `KnowledgeModuleShell`, `EntityDefinitionsModule`, `TravellerChainModule`, `AccommodationModule`, `EvidenceRegisterModule` in `src/components/knowledge/KnowledgeModules.tsx` are already generic.
- New data file `src/data/forwardRouteKnowledge.ts` keyed by slug, typed with existing interfaces from `src/data/knowledgeModules.ts`; only `chennai-to-gummidipoondi-taxi` populated.
- Mount in `src/pages/routes/RoutePageTemplate.tsx` behind a `getForwardRouteKnowledge(slug)` presence guard, placed after the existing destination-knowledge block so all current sections, order and headings are untouched. Every other route renders exactly as today.
- Lazy/inline consistent with sibling blocks; nothing added to the LCP path.
- Evidence facts appended to `src/data/knowledgeEvidence.ts` (shared, reusable for later corridors).
- No changes to canonical, sitemap, prerender metadata, JSON-LD graph, fares, pricing engine, booking flow or internal-link maps.

## Validation

- `scripts/audit-pricing-consistency.mjs` — zero pricing change.
- `scripts/audit-knowledge-crosscompare.mjs` — no duplicate prose against the reverse page or Sri City.
- `scripts/audit-knowledge-asset-v31.mjs` — no route regresses.
- Full build + the existing 21-audit suite, plus perf budget check on `index.html`.
- Headless check of `/chennai-to-gummidipoondi-taxi`: one title, one meta description, canonical unchanged, CLS 0, booking panel intact.

## Reporting on completion

Exactly what was added, the verified source and date for every fact, every candidate fact excluded for failing verification, and a before/after coverage table versus `/tariff`, `/chennai-to-pondicherry-taxi` and `/sri-city`.

One additive pass only.
