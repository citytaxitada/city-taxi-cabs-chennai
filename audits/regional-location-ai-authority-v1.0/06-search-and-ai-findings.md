# 06 — Search and AI surface findings

Every row states the platform, the retrieval mode, the date, and whether it was **directly observed in this audit**. Nothing is inferred from a different platform, a different date, or from source code.

## Measurement status

| Platform | Retrieval mode | Status this audit | Date | Evidence |
|---|---|---|---|---|
| Google organic web | crawled index | **MEASURED** | 2026-08-15 → 09-11 | GSC, see `05` |
| Google — homepage indexing | URL Inspection | **MEASURED** | last crawl 2026-09-13 | GSC diagnose |
| Google rich results / enhancements | — | **UNMEASURED** | — | GSC API exposes no history |
| Google AI Overview | AI surface | **UNMEASURED** | — | not observable via any connected tool |
| Gemini (web-grounded) | AI surface | **UNMEASURED** | — | no observation performed |
| ChatGPT Search | AI surface | **UNMEASURED** | — | no observation performed |
| Perplexity | AI surface | **UNMEASURED** | — | no observation performed |
| Copilot / Bing | crawled index | **UNMEASURED** | — | Bing Webmaster Tools not connected |
| MCP (18-tool system) | first-party tool retrieval | **MEASURED (static)** | this audit | `10-mcp-coverage-matrix.csv` |
| Semrush | third-party estimate | **MEASURED (estimated)** | this audit | `13` |

**Rule applied:** an UNMEASURED platform stays UNMEASURED. No conclusion in this report depends on an unmeasured AI surface, and no recommendation is justified by one.

## What the audit can say about AI retrievability without measuring AI systems

Retrievability by any grounded AI system depends on the first-party surfaces it can fetch. Those surfaces **were** measured, statically:

| Surface | State |
|---|---|
| `index.html` site-wide entity graph | contains coverage claims not backed by authority (P0 — see `08`) |
| `public/llms.txt` | no Kerala-origin leakage; corridor description consistent |
| MCP `get-service-area` | no Kerala-origin leakage; **Ponneri conflict** (P0) |
| Prerendered route/locality HTML | consistent with `canonicalFacts` |

So the defensible statement is: *if* an AI system grounds on this site today, the location story it can retrieve is internally inconsistent for Ponneri, Kavaraipettai and Gudur, and over-broad for "South India". Whether any specific AI system currently does so is **unmeasured**.

## To move any platform from UNMEASURED to MEASURED

1. **Bing / Copilot** — connect Bing Webmaster Tools; that yields measured crawl and query data on the same footing as GSC.
2. **AI Overview, Gemini, ChatGPT Search, Perplexity** — require dated, per-query manual observation with the platform, query set, retrieval mode and limitations recorded. Owner-supplied observations are acceptable if they carry those five fields.
