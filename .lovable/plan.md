# Controlled MCP vs Public-Web AI Retrieval Experiment v1.0

Measurement-only. Nothing outside `audits/ai-visibility-v1/mcp-experiment/` is written. No site, data, schema or MCP change.

## Platform constraint (verified before planning)

A live test request confirmed the Gemini API rejects web grounding plus tool calling in one request:
`Built-in tools ({google_search}) and Function Calling cannot be combined in the same request.`

Therefore a like-for-like "web search + MCP" Condition B is impossible on this API. Per your decision:

- Condition A = Gemini + Google Search grounding, no MCP.
- Condition B = Gemini + City Cabs MCP tools only, no web search.

This breaks the web-search control in section 10 of the brief. Every derived lift number is reported as **NOT LIKE-FOR-LIKE** and the constraint is stated in the summary and in `06-mcp-errors-and-limitations.md`. No conclusion of "MCP improves AI visibility" will be drawn from tool calls alone.

## Endpoint

The URL in the brief (`ihgybpoknhzdaqcbayt1`) contains a typo; the live, verified endpoint is
`https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/mcp` (confirmed reachable, `tools/list` responds). That endpoint is used unchanged, with no auth added.

## Prompt set

Reduced, fully paired set per your decision, drawn verbatim from `audits/fact-register-v1.0/13-airport-ai-retrieval-audit.csv`:

- Primary: AP-01, AP-03, AP-04, AP-06, AP-09, AP-10, AP-12, AP-13 (8 prompts, run in both conditions).
- Secondary prompts: attempted in paired order only while quota remains; any not run are recorded as `NOT_RUN` rather than estimated.
- No repeats (single stateless run per prompt per condition).

## Execution

1. Harvest the 8 primary prompts + remaining core prompts from the audit CSV.
2. Condition A: one stateless `generateContent` call per prompt, `google_search` tool, temperature fixed, no City Cabs name or URL injected. Capture grounding chunks, cited domains and answer text.
3. Condition B: one stateless agent loop per prompt. The 18 live MCP tools are fetched from the deployed server via `tools/list` and converted to Gemini `function_declarations` under server name `cabs_chennai_mcp`. The model decides whether to call; calls are proxied to the live MCP over Streamable HTTP and results returned for a final answer. No forced tool use, no allow-list narrowing, max 4 tool round-trips.
4. Same model ID for both halves of each pair. If quota forces a switch, the pair is re-run on one model or flagged contaminated.
5. Raw JSON (requests, tool telemetry, responses) kept in `/tmp` and summarised into the artifacts.

## Classification and scoring

- Per response: condition, promptId, prompt, timestampUTC, model, webSearchEnabled, mcpEnabled, mcpCalled, mcpToolsCalled, mcpCallCount, mcpSuccessful, mcpError, cityCabsMentioned, cityCabsCited, cityCabsURL, citationType, citationQuality, citationPosition, competitors, competitorURLs, AAI/GBP/other authoritative sources, answerSummary, cityCabsAccuracy, visibility class.
- MCP tool-use class A–E (called+used / called+unused / available-not-called / error / no response), taken from actual tool-call telemetry, never inferred from answer text.
- Attribution split: WEB_CITATION / MCP_ATTRIBUTION / BOTH / NEITHER. MCP use alone never counts as a web citation.
- Provenance check: whether the answer surfaces `source`, `verifiedAt`, `scope`, `confidence`, `freshnessStatus`, `canonicalUrl`.
- Accuracy against the approved baseline (T1/T4 Domestic, T2 International, West MLCP pickup, PRM kerb exception, 24/7 pre-booked subject to confirmation, flight monitoring for applicable pre-booked bookings, 4.8/76 general-business rating): CORRECT / WRONG_FACT / OUTDATED_FACT / UNSUPPORTED_CLAIM / NOT_ENOUGH_INFORMATION. Facts are flagged, never corrected.
- Paired change class: NO_CHANGE, MCP_ADDED_CITY_CABS, MCP_REPLACED_COMPETITOR, MCP_ADDED_FACT_ONLY, MCP_CALLED_BUT_NO_EFFECT, MCP_NOT_CALLED, INCONCLUSIVE.

## Output files

`audits/ai-visibility-v1/mcp-experiment/`

- `00-mcp-experiment-summary.md` — all 26 required sections, including the like-for-like caveat.
- `01-mcp-vs-public-web.csv` — paired per-prompt rows for both conditions.
- `02-mcp-tool-usage.csv` — tool-call telemetry per response.
- `03-mcp-lift-summary.csv` — citation/mention/visibility/competitor-only/no-visibility rates per condition plus lift deltas.
- `04-mcp-airport-intents.csv` — the 8 primary airport-hub intents.
- `05-mcp-attribution.csv` — WEB_CITATION / MCP_ATTRIBUTION / BOTH / NEITHER plus provenance-field usage.
- `06-mcp-errors-and-limitations.md` — the search/tool mutual-exclusivity constraint, quota limits, unrun prompts, errors.

## Stop condition

Stop after the paired benchmark and artifacts are written. No recommendations, no deployments, no connector changes.
