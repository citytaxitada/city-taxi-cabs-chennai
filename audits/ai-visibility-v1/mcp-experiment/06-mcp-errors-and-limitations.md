# 06 · Errors, Constraints and Limitations

## 1. Platform constraint — web search and MCP cannot coexist (blocking)

A live probe returned:

```
400 INVALID_ARGUMENT
Built-in tools ({google_search}) and Function Calling cannot be combined in the same request.
Please choose one to continue.
```

The Gemini API therefore cannot run the brief's intended Condition B (same web search **plus** MCP). Per the approved decision, Condition B was run as **MCP tools only, no web search**. Consequence: the two conditions differ in two variables (MCP on/off *and* web search on/off), so every lift number in `03-mcp-lift-summary.csv` is marked **NOT LIKE-FOR-LIKE** and must not be read as proof that MCP improves public-web visibility.

## 2. Quota exhaustion

Free-tier limit: 20 `generateContent` requests per model per day (`GenerateRequestsPerDayPerProjectPerModel-FreeTier`).

- `gemini-2.5-flash` — exhausted before any prompt completed; unusable.
- `gemini-flash-latest` — 429 on probe.
- `gemini-2.0-flash`, `gemini-2.5-pro` — 404, no longer available to this key.
- `gemini-2.5-flash-lite` — used; exhausted after 8 Condition A runs (7 valid).

Result: Condition A has 7 valid responses (AP-01, AP-03, AP-04, AP-06, AP-09, AP-10, AP-12). AP-13 and all 22 secondary prompts are recorded `NOT_RUN` for Condition A. No values were estimated or fabricated for them.

## 3. Serving-path change in Condition B

After the Gemini API cap, Condition B ran on the **same model ID** (`gemini-2.5-flash-lite`) through the Lovable AI Gateway. Model identity is constant; the serving path and tool-calling wire format (OpenAI-style `tools`) differ from Condition A's native Gemini path. Paired comparisons are flagged accordingly and should not be treated as definitive.

## 4. Tooling errors encountered and resolved

- A first Condition B attempt failed with `Unknown name "exclusiveMinimum"` — the Gemini function-declaration schema dialect rejects several JSON Schema keywords present in the MCP input schemas. Fixed by stripping unsupported keywords **in the experiment client only**; the MCP server and its schemas were not modified.
- Zero MCP-side errors: all 29 tool invocations returned HTTP 200 with valid structured content.

## 5. Citation-path verification

Condition A grounding chunks are served behind `vertexaisearch.cloud.google.com` redirect URLs that return 403 to non-browser clients. Exact first-party paths and some competitor hostnames could not be resolved; citation detection relied on chunk domain/title matching.

## 6. Repeatability

No repeats were run (single stateless interaction per prompt per condition), per the approved plan. The 3× repeat of the 8 primary intents was not attempted because quota did not permit it. All findings are single-observation and carry no variance estimate; n=7 on the paired set is too small for statistical inference.

## 7. Scope discipline

Only files under `audits/ai-visibility-v1/mcp-experiment/` were written. No page, schema, sitemap, pricing, fact-module, MCP tool, MCP schema or deployment was touched, and no connector was created or modified.
