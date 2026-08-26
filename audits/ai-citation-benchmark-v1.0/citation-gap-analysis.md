# Citation Gap Analysis

Scope: §17 classification roll-up, §18 pattern detection.

## Classification distribution (24 queries)

| Class | Count | Queries |
|---|---:|---|
| CITED | 1 | R4 Sri City → Chennai |
| MENTIONED-NOT-CITED | 0 | — |
| CORRECT-BUT-NOT-SURFACED | 0 | (not used; see note) |
| INCORRECTLY-SURFACED | 0 | — |
| COMPETITOR-DOMINANT | 21 | all CORE, DESTINATION, R1–R3, L1–L2, CONTROL, WORDING, ENTITY |
| NO-RELEVANT-RESULT | 2 | L3 Kavaraipettai, L4 Karanodai |
| UNDETERMINED | 0 | — |

Note: every non-cited query technically also satisfies CORRECT-BUT-NOT-SURFACED (a correct, live, crawlable City Cabs page exists for the intent). The dominant, more informative class was recorded to keep one class per row; the underlying fact — page exists, page correct, page not retrieved — holds for all 21 COMPETITOR-DOMINANT rows in the service area.

## Pattern testing (§18)

| Candidate correlation | Verdict from this run |
|---|---|
| Location | **Weak/none.** All six core areas behaved the same (0 citations). The one citation was Sri City, which also failed on its core-service phrasing — so location alone does not predict outcome. |
| Query wording | **No effect observed.** Four Ponneri phrasings returned near-identical source sets. |
| Forward vs reverse direction | **Weak signal.** The only citation was on a reverse query (1/4 reverse vs 0/8 forward core+destination). One observation; not sufficient to call a pattern. |
| Local intent ("near me") | **No differentiation observed** in the grounded API surface. |
| Route page availability | **Ruled out.** Every tested intent has a live HTTP 200 canonical page and crawlers are permitted. |
| Entity recognition | **Consistent with a gap.** Zero brand mentions in 24 answers, including the query where the domain was cited as a source. |
| First-party vs third-party evidence | **Strongest observable correlation.** The retrieval sets are filled by domains with heavy third-party/aggregator reference mass; first-party operator sites appear mainly where a local operator has broad external presence (hjcabs, fasttrackcalltaxi). |
| No identifiable pattern | Partly applicable — single-run variability is real; the v1 baseline produced 3 citations on a different prompt set. |

## What is ruled out by evidence

- **Not** a page-availability, routing or robots problem — all seven representative canonical URLs returned 200 and are crawlable.
- **Not** an MCP problem — MCP was not in scope for public-web retrieval and is independently healthy (`audits/ai-citation-mcp-health-v1.0/mcp-health.md`).
- **Not** a factual-content defect surfacing wrong data — no query produced an incorrect City Cabs claim (0 INCORRECTLY-SURFACED).
- **Not** a City Cabs-specific suppression — the control queries show the same aggregator-dominant shape in unrelated regions.

## What remains open

Whether the shortfall is primarily external authority (third-party reference mass), entity resolution (brand never named), or ordinary retrieval variability cannot be separated by a single-run, single-platform benchmark.
