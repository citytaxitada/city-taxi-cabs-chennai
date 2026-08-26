# AI Citation & Retrieval Benchmark v1.0 — Audit Only

Run date: 2026-08-26 (UTC). Measurement only. No `src/`, `public/`, schema, database, MCP, metadata, content, link, route, dependency, performance or booking change was made in this task. `canonicalFacts.ts`, `regionalAuthority.ts`, `businessFacts.ts` and the deployed public site were treated as the frozen evidence baseline.

## Platform availability

| Platform | Status | Basis |
|---|---|---|
| Gemini with Google Search grounding | TESTED LIVE | `GEMINI_API_KEY` present; same API + `google_search` grounding path used in `audits/ai-visibility-v1` and `audits/ai-visibility-v2` |
| ChatGPT Search | NOT AVAILABLE | No OpenAI credential/connection in this environment |
| Claude Web Search | NOT AVAILABLE | No Anthropic credential/connection |
| Perplexity | NOT AVAILABLE | No Perplexity connector linked |

No results are reported for unavailable platforms. The ready-to-run prompt sheet is the `query` column of `query-results.csv`.

## Method

- 24 queries: 5 CORE, 3 DESTINATION, 4 REVERSE, 4 LOCAL, 5 CONTROL, 2 WORDING variants, 1 ENTITY probe.
- Query text exactly as supplied; no wording, language, location or intent change; no `site:` operators; no City Cabs name, URL or fact injected into any prompt.
- Fresh stateless request per query, grounding enabled, model `gemini-2.5-flash` (23 queries) with `gemini-2.5-flash-lite` fallback (3 queries: W1, W2, E1) after transient limits.
- MCP was never connected, declared or invoked. This benchmark measures the **public web surface only**; it says nothing about MCP AI-agent access, which is a separate channel (see `audits/ai-citation-mcp-health-v1.0/mcp-health.md`).
- Evidence recorded from the answer text plus the grounding metadata (`groundingChunks`) returned with each response.

## Headline result

| Group | Queries | City Cabs cited | City Cabs mentioned |
|---|---:|---:|---:|
| CORE | 5 | 0 | 0 |
| DESTINATION | 3 | 0 | 0 |
| REVERSE | 4 | **1** (Sri City → Chennai) | 0 |
| LOCAL | 4 | 0 | 0 |
| CONTROL | 5 | 0 (expected — non-service areas) | 0 |
| WORDING | 2 | 0 | 0 |
| ENTITY | 1 | 0 | 0 |
| **Total** | **24** | **1 (4.2%)** | **0 (0%)** |

Comparable v1 baseline (30 airport prompts): 10.0% citation, 3.3% mention. The prompt sets differ, so this is context, not a like-for-like delta.

## Deliverables

- `query-results.csv` — one row per query with every field required by §6
- `core-service-analysis.md` · `reverse-route-analysis.md` · `local-intent-analysis.md`
- `competitor-observations.md` · `entity-recognition-analysis.md` · `citation-gap-analysis.md`
- `recommendations.md` — split A / B / C, nothing implemented

## Limits of this evidence

Gemini grounding URIs are Vertex redirect links; the exact cited path on `cabschennai.in` is not resolvable to non-browser clients, so citation is verified at domain level only. Single-run results carry retrieval variability; no proprietary Google/Gemini ranking or citation factor is asserted anywhere in this report.
