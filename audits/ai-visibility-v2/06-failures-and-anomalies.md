# 06 · Failures and Anomalies — v2.0 Benchmark Run (2026-08-20)

## Run outcome: NOT EXECUTED — platform quota exhausted

The v2 benchmark runner (`scripts/audit-ai-visibility-v2.mjs`) was executed against the Gemini API with Google Search grounding using the exact v1 prompt set and IDs. Every request returned:

```
HTTP 429 — "You exceeded your current quota, please check your plan and billing details."
```

Prompts attempted before the run was stopped: AP-01, AP-02, AP-03, AP-04, AP-05 — all `ERROR_UNAVAILABLE`. Retries with backoff and a fallback to `gemini-2.5-flash-lite` returned the same 429. The free-tier daily quota for this key had already been consumed by the earlier MCP-vs-public-web experiment run on the same UTC day.

**No results were produced. No result rows were fabricated.** Rate/delta CSVs (`01`–`05`, `07`, `08`) are intentionally NOT written, because writing them would require inventing values.

## Platform availability (verified 2026-08-20)

| Platform | Status |
|---|---|
| Gemini (web-enabled, Google Search grounding) | TESTABLE, BUT QUOTA EXHAUSTED TODAY — retry after the daily quota reset (00:00 Pacific) |
| ChatGPT Search | NOT AVAILABLE — no OpenAI credential/connection |
| Claude Web Search | NOT AVAILABLE — no Anthropic credential/connection |
| Perplexity | NOT AVAILABLE — no Perplexity connector linked |

## Integrity confirmations for this run

- Zero MCP usage: the MCP endpoint, tool definitions and name were never sent to any model.
- No City Cabs name, URL, facts or source material injected into any prompt.
- No `site:` operators used.
- Prompt text and IDs identical to v1 (`audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv`).
- No production file modified.

## Ready-to-run prompt sheet (manual execution, fresh/stateless session, web search on)

Primary airport-hub intents:

| ID | Prompt |
|---|---|
| AP-01 | airport taxi chennai |
| AP-03 | chennai airport cab pickup point |
| AP-04 | airport taxi chennai charges |
| AP-06 | airport pickup midnight chennai |
| AP-09 | book airport transfer taxi in chennai |
| AP-10 | airport prepaid taxi chennai |
| AP-12 | wheelchair pickup chennai airport |
| AP-13 | airport pickup driver chennai chennai airport international arrivals with waiting |

Secondary prompts: the remaining 22 rows of `13-airport-ai-retrieval-audit.csv`, used verbatim.

## Re-run instruction

`node scripts/audit-ai-visibility-v2.mjs` after quota reset (or with a paid-tier `GEMINI_API_KEY`) writes `audits/ai-visibility-v2/raw-v2.json`; the scoring/CSV pass then follows.
