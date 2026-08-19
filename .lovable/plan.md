# Chennai Airport AI/AIO Retrieval Audit — Existing Hub Only

Audit-only. No production source changes, no new pages, no URL/schema/nav edits. Output is two files under `audits/fact-register-v1.0/`.

## What exists today (confirmed by reading the repo)

- Airport hub: `src/pages/AirportTransfers.tsx` (622 lines), plus `ChennaiAirportDropTaxi.tsx`, `ChennaiAirportToPondicherryTaxi.tsx`, `DropTaxiChennai.tsx`, `OneWayCabChennai.tsx`.
- Verified airport fact source of truth: `src/data/airportFacts.ts` (T1/T4 Domestic, T2 International, West MLCP pickup, PRM kerb exception, scoped flight monitoring, scoped 24/7, neutral charge disclosure).
- Prior evidence to reuse instead of re-deriving: `audits/fact-register-v1.0/11-*` airport register, `12-airport-p0-p1-implementation-report.md`, `audits/ai-citation-ctr-v1.0/` (GSC query/page data, cannibalisation map, passage ranking), `audits/ai-recommendation-trust-v2026/` (prompt coverage, competitor gap, recommendation simulation).
- Guardrail script already in place: `scripts/audit-airport-regression.mjs`.

## Method

1. Build the prompt set (30 prompts) covering all 18 required intent clusters, sourced from the existing GSC query data in `ai-citation-ctr-v1.0/gsc-page-query.json` and the prompt coverage sheet in `ai-recommendation-trust-v2026/10-prompt-coverage.csv`. No invented demand figures.
2. Determine query-to-URL ownership deterministically from the router inventory (`scripts/lib/route-inventory.mjs`) plus the built `dist/` HTML, so each prompt maps to one primary URL and its supporting URLs.
3. Score answerability per prompt (0–2) against the prerendered HTML of the owning URL: does an extractable passage answer the question in the first screen of relevant content, with a number/entity where the intent demands one.
4. Score evidence separately: factual support (airportFacts constants), operational evidence (first-party procedure), customer evidence (only 4.8 / 76 Google reviews baseline, and flagged as non-airport-specific).
5. Classify each gap as A content, B evidence, C entity/authority, D retrieval/extractability, or E no gap. Recommendation defaults to enhancing an existing URL; a new URL is proposed only where no existing URL can own the intent, and each such case is justified.
6. Competitor mapping reuses competitor references already captured in `audits/reverse-route-ai-search-engineering-v1.0/11-competitive-gap.md` and `ai-recommendation-trust-v2026/26-competitor-vs-authority-gap.md` — stating the specific retrieval advantage, not mere citation.
7. Run the existing airport regression checks read-only to confirm the audit's factual baseline still holds, and assert that no forbidden claim (obsolete terminals, unsupported pickup spots, ₹185, universal live tracking, unrestricted on-demand 24/7, airport-specific review claims) enters the audit text.

## Deliverables

- `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv` — one row per prompt with the requested columns (Prompt, Intent, City Cabs URL, Answerability, Evidence, Competitor, Competitor URL, Gap type, Priority, Recommendation), backed by extended internal columns for supporting URLs, scores and missing element.
- `audits/fact-register-v1.0/13-airport-ai-retrieval-report.md` — the 12 required sections, ending with an explicit verdict on whether `/airport-transfers` is ready to be the primary airport authority page, and a list of URLs that should NOT be created.

## Technical notes

- New script `scripts/audit-airport-ai-retrieval.mjs`, read-only: parses `dist/**/index.html` for the airport URL set, extracts headings, passages, JSON-LD types and numeric facts, then joins against the prompt set and prior audit CSVs.
- A production build is required only if `dist/` is stale; the script reads generated HTML, never rewrites it.
- No changes to `src/`, `public/`, `index.html`, sitemaps, or schema. The only files written are the two audit artifacts plus the new audit script.
