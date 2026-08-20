# 00 · Public AI Visibility / Citation Re-Benchmark v2.0 — Execution Summary

**Status: RUN NOT COMPLETED — NO MEASURED RESULTS. See `06-failures-and-anomalies.md`.**

1. **Objective** — Measure whether City Cabs Chennai's public-web AI visibility (citation / mention) changed after the published airport-hub work, independently of MCP, using the paired v1 prompt set.
2. **Test date/time** — 2026-08-20, ~18:35–19:00 UTC.
3. **Platform availability** — Gemini (Google Search grounding): testable in principle, but every request returned HTTP 429 quota-exhausted today. ChatGPT Search, Claude Web Search, Perplexity: NOT AVAILABLE (no credential/connection in this environment).
4. **Prompt-set provenance** — `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv` (30 core rows), IDs and text byte-identical to v1; provenance in `13-airport-prompt-coverage.csv`. No new prompts.
5. **Experimental controls** — fresh stateless request per prompt, public web/search grounding only, no `site:` operators, no City Cabs name/URL/facts/source material injected, backoff retries on 429/5xx.
6. **MCP exclusion confirmation** — the City Cabs MCP was not connected, declared, invoked or referenced at any point.
7. **Overall results** — NONE. 5 prompts attempted (AP-01…AP-05), all `ERROR_UNAVAILABLE` (429). No rates computable.
8. **Airport-hub results** — NONE measured.
9. **City Cabs citation pages** — NONE observed.
10. **Competitor citations** — NONE observed.
11. **Accuracy findings** — NONE; no AI answers were returned to fact-check.
12. **Pre/post deltas** — NOT COMPUTABLE. v1 baseline (10.0% citation, 3.3% mention, 12.5% airport-hub citation, 90% competitor-only) stands unchanged as the latest measured figure.
13. **Retrieval/citation causes** — not applicable; the single observable cause of every row is `PLATFORM_BEHAVIOUR` (API quota denial), not a City Cabs retrieval property.
14. **Platform-specific results** — Gemini: quota-blocked. Others: untestable.
15. **Errors / unavailable platforms** — documented in `06-failures-and-anomalies.md`, including the ready-to-run manual prompt sheet.
16. **Methodological limitations** — free-tier daily quota on the shared `GEMINI_API_KEY` was already consumed by the earlier MCP-vs-public-web experiment on the same UTC day; a single-platform benchmark cannot generalise to ChatGPT/Claude/Perplexity behaviour.
17. **What changed from v1** — nothing measurable; no v2 observation exists.
18. **What did not change** — the prompt set, IDs, scoring vocabulary, MCP exclusion and no-injection controls are identical to v1 and remain in force.
19. **Statistical / result caution** — no success or failure verdict about the airport-hub work may be drawn from this run. Absence of data is not absence of visibility.
20. **Final measured conclusion** — **PUBLIC-WEB AI VISIBILITY: unmeasured in v2; last measured value remains the v1 baseline (10.0% citation, 3.3% mention, 12.5% airport-hub citation).** **MCP AI-AGENT ACCESS: separately measured in the v1 MCP experiment (85.7% attribution when MCP is the retrieval channel) and is not combined with, and does not substitute for, the public-web score.** Re-run `node scripts/audit-ai-visibility-v2.mjs` after the Gemini quota resets to obtain v2 figures.
