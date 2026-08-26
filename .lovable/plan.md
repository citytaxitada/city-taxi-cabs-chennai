# AI Citation & Retrieval Benchmark v1.0 — Audit Only

Measurement only. No changes to `src/`, `public/`, `index.html`, schema, metadata, sitemaps, MCP, database, pricing, dependencies or booking logic. Current `canonicalFacts.ts`, `regionalAuthority.ts`, `businessFacts.ts` and the deployed site are the frozen evidence baseline.

## Platform availability (verified this turn)

| Platform | Status | Basis |
|---|---|---|
| Gemini with Google Search grounding | TESTABLE LIVE | `GEMINI_API_KEY` present — same API/grounding path used in the v1 and v2 benchmarks |
| ChatGPT Search | NOT AVAILABLE | No OpenAI credential/connection in this environment |
| Claude Web Search | NOT AVAILABLE | No Anthropic credential/connection |
| Perplexity | NOT AVAILABLE | No Perplexity connector linked |

Unavailable platforms get a ready-to-run prompt sheet, never fabricated rows.

## Query set (exactly as supplied, 16 queries + controls)

- CORE (5): cab service in Gummidipoondi · Tada · Sullurpeta · Sri City; cabs in Chennai
- DESTINATION (3): taxi service in Nellore; Tirupati cab service; Chennai Pondicherry taxi
- REVERSE (4): Gummidipoondi / Tada / Sullurpeta / Sri City → Chennai
- LOCAL (4): cabs in Ponneri; taxi near me Ponneri; cabs in Kavaraipettai; cabs in Karanodai
- CONTROL (5): unrelated Indian taxi/cab intents (e.g. cab service in Coimbatore, taxi service in Madurai, cabs in Vellore, Bangalore to Mysore taxi, airport taxi Hyderabad) — to distinguish site-specific absence from normal AI retrieval behaviour.

Also run the wording-variant probes needed for §13 on one locality (`cabs in` / `cab service in` / `taxi service in` / `near me`).

Controls on execution: fresh stateless request per query, grounding on, identical wording/language/intent, no `site:` operators, no City Cabs name/URL/fact injected, MCP never connected or invoked.

## Recorded per query

query, timestampUTC, platform, mentioned, cited, cited City Cabs URL, position/placement, competitors, competitor citation URLs, answer correctness vs the frozen baseline, whether City Cabs' service is described correctly, source type used, observed reason for presence/absence, and one classification: CITED / MENTIONED-NOT-CITED / CORRECT-BUT-NOT-SURFACED / INCORRECTLY-SURFACED / COMPETITOR-DOMINANT / NO-RELEVANT-RESULT / UNDETERMINED.

Observation and inference are kept in separate columns/sections. No claim about Gemini's private ranking or citation algorithm is stated as fact.

First-party verification: every City Cabs citation is checked against the current canonical surface list and the cited fact is checked against `canonicalFacts.ts` / `regionalAuthority.ts` / `businessFacts.ts` (Kerala drop-off only, Sri City physical presence + CORE_CORRIDOR, Hosur 305 km, Sri City 90 km, MAA terminal facts, 4.8 / 76 reviews).

Competitor evidence is limited to publicly observable signals (entity presence, service relevance, cited page, third-party references, profile/review visibility). No competitor copy reproduced.

## Deliverables — `audits/ai-citation-benchmark-v1.0/`

`README.md`, `query-results.csv`, `core-service-analysis.md`, `reverse-route-analysis.md`, `local-intent-analysis.md`, `competitor-observations.md`, `entity-recognition-analysis.md`, `citation-gap-analysis.md`, `recommendations.md` (split into A evidence-supported next action / B requires external verification / C insufficient evidence — do nothing).

Analyses cover the core-area test (Chennai, MAA, Gummidipoondi, Sri City, Tada, Sullurpeta), the reverse-direction test, the local-intent wording test, the entity-consistency test, pattern detection across location / wording / direction / intent / page availability / entity recognition / first- vs third-party evidence, and a comparison against the v1 and v2 baselines already in `audits/ai-visibility-v1/` and `audits/ai-visibility-v2/`.

## Final decision

The report closes with one explicit verdict: A website/public-fact problem · B entity/discovery problem · C external-authority problem · D query/retrieval variability · E mixed/undetermined — with the evidence supporting it.

## Technical note

One throwaway measurement script runs from `/tmp` (not `scripts/`) so no project file other than the new audit folder is created. No production build, no regenerated artifacts.

Stop after writing the artifacts. Nothing is implemented in this task.
