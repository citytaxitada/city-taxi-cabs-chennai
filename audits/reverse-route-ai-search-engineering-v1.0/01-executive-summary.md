# 01 · Executive Summary — Reverse Route AI Search Engineering Audit v1.0

**Scope:** 5 existing reverse routes on cabschennai.in (`sricity-to-chennai-taxi`, `gummidipoondi-to-chennai-taxi`, `sullurupeta-to-chennai-taxi`, `nellore-to-chennai-taxi`, `tada-to-chennai-taxi`).
**Type:** Audit-only. No source-file changes. All 21 deliverables in this folder.

## Headline scores (avg across 5 routes)

| Dimension | Score |
|---|---|
| Overall AI Search | **76/100** |
| SEO | 72/100 |
| GEO | 72/100 |
| AEO | 99/100 |
| AI Overview readiness | 99/100 |
| AI Citation probability | 82/100 |
| Information Gain | 84/100 |
| Entity Strength | 56/100 |
| Schema Strength | 72/100 |
| Reverse-Intent Quality | 80/100 |

## Top 5 findings

1. **Zero `dateModified` on WebPage nodes** across all 5 routes → AI retrievers deprioritize.
2. **MAA airport disambiguation lives in prose only.** No `Airport` + Terminal 1/4 `Place` sub-nodes in JSON-LD.
3. **Forward-twin overlap** on 2 of 5 routes exceeds Google's soft-cluster threshold — see `03-reverse-vs-forward-uniqueness.csv`.
4. **Zero images rendered.** Template ships text-only. Full image-retrieval gap (`18-image-retrieval.csv`).
5. **Inbound internal links are thin.** 3 of 5 routes have < 5 inbound references outside the data file (`10-internal-linking.csv`) — forward twin is absorbing the link equity.

## Top 5 quick wins (all additive)

1. Add `dateModified` to every reverse-route WebPage node.
2. Extend `TaxiService.knowsAbout` with Airport (MAA, IATA) + NH-16 `sameAs` Wikidata.
3. Reword 1 FAQ per route to break the reverse↔forward twin overlap.
4. Wire 3 inbound links per reverse route (homepage ribbon, cluster hub, sibling stop-chip).
5. Add `<TLDR>` speakable answer block below H1 (component already exists).

## Deliverables index

- `02-scorecard.csv` — per-route scores.
- `03-reverse-vs-forward-uniqueness.csv` — cluster-risk detection.
- `04-intent-coverage.csv` — 6-intent matrix.
- `05-ai-overview-readiness.md` — AI Overview signals.
- `06-citation-readiness.md` — citable-fact inventory.
- `07-entity-graph-gaps.csv` — expected vs. present entities.
- `08-schema-audit.md` — JSON-LD graph review.
- `09-information-gain.csv` — 14-signal information gain.
- `10-internal-linking.csv` — inbound-link accounting.
- `11-competitive-gap.md` — feature parity vs. category leaders.
- `12-retrieval-and-freshness.csv` — chunk quality + freshness.
- `13-trust-signals.csv` — trust signal coverage.
- `14-indexability-diagnosis.md` — per-route "why Google under-serves it".
- `15-engineering-roadmap.md` — additive, reversible roadmap.
- `16-prompt-coverage.csv` — conversational-prompt coverage.
- `17-passage-ranking.csv` — per-passage retrieval scoring.
- `18-image-retrieval.csv` + `18b-image-gap-checklist.md` — image audit + gap list.
- `19-hallucination-risk.csv` — vague-adjective / grounding-fact ratio.
- `20-knowledge-graph-connectivity.md` + `20-knowledge-graph-edges.csv` — KG edges.
- `21-ai-citation-simulation.md` — deterministic head-to-head citation sim.
