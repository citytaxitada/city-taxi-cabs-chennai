# Live AI Visibility / Citation / Mention Benchmark v1.0

Measurement only. No changes to `src/`, `public/`, `index.html`, content, URLs, schema, metadata, sitemaps, MCP, pricing, `airportFacts`, `businessFacts`. No new pages, no optimizations.

## Platform availability (verified this turn)

| Platform | Status | Basis |
|---|---|---|
| Gemini (web-enabled) | **TESTABLE LIVE** | `GEMINI_API_KEY` exists in the environment; Gemini API supports the Google Search grounding tool, which returns grounded answers with source URIs — this is the web-enabled Gemini experience available to this runtime |
| ChatGPT Search | **NOT AVAILABLE FOR AUTOMATED LIVE TEST** | No OpenAI credential and no ChatGPT connection in the workspace |
| Claude Web Search | **NOT AVAILABLE FOR AUTOMATED LIVE TEST** | No Anthropic credential/connection |
| Perplexity | **NOT AVAILABLE FOR AUTOMATED LIVE TEST** | No Perplexity connector connection linked (workspace has only Google Search Console and Google Maps) |

No credentials will be created, requested or hardcoded; no login/CAPTCHA/rate-limit bypass. Unavailable platforms get a ready-to-run prompt sheet, not fabricated rows.

Supplementary (clearly labelled non-platform): one neutral public web-retrieval baseline per prompt via the sandbox search gateway, recorded as retrieval-availability evidence only. It is excluded from all platform citation/mention rates.

## Prompt set

Sourced from the existing validated files (`13-airport-prompt-coverage.csv`, 586 harvested prompts / `13-airport-ai-retrieval-audit.csv`, 30 core rows). No new prompts or demand numbers invented.

- Primary benchmark: the 8 airport-hub-owned intents — AP-01, AP-03, AP-04, AP-06, AP-09, AP-10, AP-12, AP-13 (canonical normalized prompt per intent).
- Secondary benchmark: the remaining validated core prompts (route/locality/other airport intents), measured and reported separately.

Query rules enforced: exact same prompt text across platforms, fresh stateless session per prompt, no City Cabs URL/name/source material injected, no site: operators, MCP never connected or invoked.

## Scoring

Each platform × prompt row records: platform, prompt ID, prompt, UTC timestamp, web-search enabled, mentioned Y/N, cited Y/N, City Cabs URL cited, position, citation type, competitors + URLs, AAI cited, GBP cited, other authoritative sources, answer summary, City Cabs accuracy flag (CORRECT / WRONG_FACT / OUTDATED_FACT / UNSUPPORTED_CLAIM / NOT_ENOUGH_INFORMATION), citation quality (DIRECT_RELEVANT / DIRECT_BUT_GENERAL / INDIRECT / WRONG_PAGE / NON_CANONICAL / NONE), visibility status (CITED / MENTIONED_ONLY / NOT_VISIBLE / COMPETITOR_ONLY / MIXED / ERROR-UNAVAILABLE).

CITED requires a source/link attributable to `cabschennai.in` or another clearly identifiable first-party City Cabs URL; an unsourced name-drop is MENTIONED_ONLY. Accuracy checks use the verified baseline (4.8 / 76 Google reviews; T1 Domestic, T2 International, T4 Domestic; West MLCP pre-booked pickup with PRM/senior kerb exception; 24/7 pre-booked subject to confirmation; flight monitoring for applicable pre-booked bookings). No unsupported facts added.

Rates computed per platform over valid (non-ERROR) prompts: citation, mention, visibility, no-visibility, competitor-only, plus airport-hub citation and mention rates over the 8 owned intents only.

## Deliverables — `audits/ai-visibility-v1/`

- `00-execution-summary.md` — all 20 required sections
- `01-live-ai-visibility.csv` — one row per platform × prompt
- `02-platform-summary.csv` — per-platform rates
- `03-prompt-summary.csv` — per-prompt/intent outcomes
- `04-city-cabs-citation-pages.csv` — which City Cabs URLs get cited, correct/wrong/non-canonical/homepage-only
- `05-competitor-citations.csv` — competitor name, URL, retrieval advantage (no competitor copy reproduced)
- `06-failures-and-anomalies.md` — errors, refusals, unavailable platforms, ready-to-run prompt sheet for ChatGPT / Claude / Perplexity
- `07-mcp-vs-public-web.md` — records that MCP was deliberately not used; comparison marked as a separate future experiment

Interpretation follows the critical rule: absence of citation is attributed to a distinguished cause (retrieval failure, competitor authority, entity/reputation gap, citation availability, platform behaviour, intent mismatch, unavailable platform), and no success/failure verdict is drawn from a single result. No recommendations produced.
