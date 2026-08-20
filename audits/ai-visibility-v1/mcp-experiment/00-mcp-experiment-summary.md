# Controlled MCP vs Public-Web AI Retrieval Experiment v1.0 — Summary

Measurement only. No website, MCP, data, schema or SEO file was modified.

1. **Experiment date/time** — 20 August 2026, 13:55–15:05 UTC.
2. **Gemini model(s)** — `gemini-2.5-flash-lite` for both conditions. Condition A via the Gemini API (`generativelanguage.googleapis.com`, `google_search` grounding). Condition B via the Lovable AI Gateway serving path (`google/gemini-2.5-flash-lite`) after the Gemini API free-tier daily cap (20 requests/model/day) was exhausted. Model identity is held constant; the serving path differs — see Limitations.
3. **Public-web configuration** — Condition A: single stateless `generateContent` call per prompt, `tools:[{google_search:{}}]`, `temperature: 0.0`, no MCP, no City Cabs name or URL injected, no `site:` operator.
4. **MCP configuration** — Condition B: same prompt text, `temperature: 0`, the 18 live read-only tools fetched from the deployed server via `tools/list` and exposed as function declarations (server name `cabs_chennai_mcp`). No forced tool use, no allow-list, max 4 round-trips. **No web search** (see Limitations).
5. **MCP endpoint tested** — `https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/mcp` (the brief's `...ayt1` spelling is a typo; the live endpoint ends `...aytl`). Public, auth: none, Streamable HTTP, 18 tools, unchanged.
6. **Total prompts** — 30 validated core airport prompts from `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv`, used verbatim.
7. **Condition A valid responses** — 7 (AP-01, AP-03, AP-04, AP-06, AP-09, AP-10, AP-12). AP-13 and the 22 secondary prompts are `NOT_RUN` (daily quota).
8. **Condition B valid responses** — 30 of 30.
9. **Public-web citation rate (paired set, n=7)** — 14.3%.
10. **MCP-enabled citation rate (paired set, first-party URL in answer)** — 0.0%; MCP *attribution* rate 85.7%.
11. **Citation lift (web-citation definition)** — **−14.3 pp**. Under the MCP-attribution definition, +71.4 pp. Both are **NOT LIKE-FOR-LIKE**.
12. **Public-web mention rate** — 14.3%.
13. **MCP-enabled mention rate** — 85.7%.
14. **Mention lift** — **+71.4 pp** (not like-for-like).
15. **Public-web airport citation rate (primary intents)** — 14.3% (1 of 7: AP-06).
16. **MCP-enabled airport citation rate** — 0.0% web citation / 85.7% MCP attribution.
17. **Airport citation lift** — −14.3 pp (web) / +71.4 pp (attribution), not like-for-like.
18. **MCP call rate** — 85.7% on the paired set; 96.7% across all 30 Condition B runs (29 of 30).
19. **MCP use-in-answer rate** — 85.7% paired; 96.7% overall. Every call that happened was used in the final answer; there were zero "called but not used" cases.
20. **MCP available-but-not-called rate** — 14.3% paired (AP-09 only); 3.3% overall.
21. **Most-used MCP tools** — `search_routes` (21), `get_airport_service` (3), `get_airport_pickup_guidance` (3), `get_tariff` (1), `get_availability_policy` (1). All calls returned HTTP 200; zero MCP errors.
22. **City Cabs URLs / attributions produced** — Condition A produced one City Cabs–grounded result (AP-06). Condition B produced no clickable first-party URL on the paired set; on the wider 30-prompt Condition B set 56.7% of answers contained a `cabschennai.in` URL surfaced from tool output. Provenance fields (`source`, `verifiedAt`, `scope`, `confidence`, `freshnessStatus`, `canonicalUrl`) were returned by the MCP on every call but were rarely restated verbatim in the answer text — see `05-mcp-attribution.csv`.
23. **Competitor patterns** — Condition A was `COMPETITOR_ONLY` on 85.7% of paired prompts. Grounding chunk domains are served behind `vertexaisearch.cloud.google.com` redirects, which return 403 to non-browser clients, so exact competitor hostnames could not be resolved for every chunk; titles indicate aggregator and distance-calculator sources consistent with the earlier v1.0 benchmark.
24. **Accuracy / errors** — Every Condition B answer containing City Cabs facts was scored `CORRECT` against the approved baseline (T1/T4 Domestic, T2 International, West MLCP pickup, 24/7 pre-booked subject to confirmation, flight monitoring for applicable pre-booked bookings, 4.8/76 general-business rating). Zero `WRONG_FACT`, `OUTDATED_FACT` or `UNSUPPORTED_CLAIM` flags. No facts were added or corrected in this experiment.
25. **Limitations** — (a) The Gemini API rejects `google_search` and function calling in the same request, so Condition B has **no web search**; the two conditions therefore differ in more than the MCP variable and no lift figure is like-for-like. (b) Free-tier daily caps limited Condition A to 7 valid responses; 23 prompts are `NOT_RUN` for Condition A. (c) Condition B ran through a different serving path for the same model ID. (d) No repeats were run. (e) Grounding-redirect 403s block exact citation-path verification. Full detail in `06-mcp-errors-and-limitations.md`.
26. **Did MCP materially change answer composition?** — **Yes, within the tested (non-equivalent) conditions.** When the MCP was available the model chose to call it in 29 of 30 runs, used every successful result in its answer, and City Cabs became the answer's source on 85.7% of paired prompts that were otherwise competitor-only. But this is **MCP attribution, not public-web citation**: MCP presence did not produce a first-party web citation on the paired set, and because Condition B had no competing web-search channel, the experiment cannot show that MCP would displace public-web sources when both are available. The honest conclusion is: **direct MCP access measurably changes which source the model uses when the MCP is the only retrieval channel; whether it changes citation behaviour in a search-enabled session remains unmeasured on this API.**
