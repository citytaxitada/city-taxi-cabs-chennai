# Public AI Visibility / Citation Re-Benchmark v2.0 — Measurement Only

Paired post-change re-run of the v1 public-web benchmark. No changes to `src/`, `public/`, `index.html`, content, URLs, schema, metadata, sitemaps, canonicals, pricing, `airportFacts.ts`, `businessFacts.ts`, MCP, edge functions, or GBP. No recommendations, no optimizations.

## Platform availability (verified this turn)

| Platform | Status | Basis |
|---|---|---|
| Gemini (web-enabled, Google Search grounding) | TESTABLE LIVE | `GEMINI_API_KEY` present; same API/grounding path used in v1 |
| ChatGPT Search | NOT AVAILABLE | No OpenAI credential or connection in this environment |
| Claude Web Search | NOT AVAILABLE | No Anthropic credential or connection |
| Perplexity | NOT AVAILABLE | No Perplexity connector linked |

Unavailable platforms get clearly marked empty rows plus a ready-to-run prompt sheet — never fabricated results.

## Prompt set

Exactly the v1 set, byte-identical prompt text and IDs, read from `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv` (30 core rows) with `13-airport-prompt-coverage.csv` as provenance. No new prompts.

- Primary: the 8 airport-hub-owned intents — AP-01, AP-03, AP-04, AP-06, AP-09, AP-10, AP-12, AP-13.
- Secondary: the remaining 22 validated core prompts.

## Controls

Fresh stateless request per prompt; web/search grounding on; MCP never connected, declared, invoked or referenced; no City Cabs name, URL, facts or source material injected; no `site:` operators. Rate-limited pacing with retry on 429/5xx; a prompt that still fails is recorded `ERROR_UNAVAILABLE`, never guessed.

## Scoring

Per platform × prompt: platform, promptId, prompt, timestampUTC, webSearchEnabled, mcpEnabled(false), mentioned, cited, cityCabsURL, citationPosition, citationType, citationQuality, competitors, competitorURLs, AAI cited, GBP cited, otherAuthoritativeSources, answerSummary, cityCabsAccuracy, visibilityStatus — using the exact class vocabularies given (visibility, citation quality, accuracy).

CITED requires a source/link attributable to `cabschennai.in` or another identifiable first-party City Cabs URL; a bare unsourced name is MENTIONED_ONLY; competitor citations never count.

Airport-hub accuracy is checked against the published baseline: T1/T4 Domestic, T2 International; West MLCP pre-booked pickup with PRM/senior kerb exception; pre-booked 24/7 subject to confirmation; flight monitoring for applicable pre-booked bookings; booking/contact procedure; no obsolete pickup or ₹185 entry-fee claims; no unsupported tracking/dispatch claims. Errors flagged only — no corrections authored.

Every non-citation gets a primary observable cause: RETRIEVAL_FAILURE, COMPETITOR_AUTHORITY, ENTITY_OR_REPUTATION_GAP, CITATION_AVAILABILITY, INTENT_MISMATCH, PLATFORM_BEHAVIOUR, OTHER, NOT_DETERMINABLE — no single-query causation claims.

## Deliverables — `audits/ai-visibility-v2/`

- `00-execution-summary.md` — all 20 required sections
- `01-live-ai-visibility.csv`
- `02-platform-summary.csv`
- `03-prompt-summary.csv`
- `04-city-cabs-citation-pages.csv`
- `05-competitor-citations.csv`
- `06-failures-and-anomalies.md` (incl. prompt sheet for ChatGPT / Claude / Perplexity)
- `07-v1-v2-comparison.csv` — v1 vs v2 rates and percentage-point deltas
- `08-airport-hub-delta.csv` — per-intent old/new status, citation, mention, URL, quality, competitors, accuracy, changeClass

v1 figures for the paired comparison are read from `audits/ai-visibility-v1/01-live-ai-visibility.csv` and `02-platform-summary.csv` (baseline: 10.0% citation, 3.3% mention, 12.5% airport-hub citation, 90% competitor-only).

## Integrity gate before finalizing

Confirm: zero MCP usage; no production file changed; prompt text and IDs identical to v1; no source injection; no `site:` operators; unavailable platforms marked; every recorded citation URL actually present in the observed grounding metadata; CSV row counts reconcile with executed prompts.

## Technical notes

A single Node script under `scripts/` (new, non-production, measurement-only) drives the Gemini API with the Google Search grounding tool and writes the CSV/MD artifacts; if you prefer zero new files in `scripts/`, it can run from `/tmp` instead — say the word.

Stop after writing artifacts. The final statement will report PUBLIC-WEB AI VISIBILITY separately from MCP AI-AGENT ACCESS, never combined.
