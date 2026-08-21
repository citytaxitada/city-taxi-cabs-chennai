# Verification & Test Plan (for future phases — not run as changes)

## 1. Lighthouse Agentic Browsing

Run mobile + desktop on `/`, `/airport-transfers`, `/chennai-to-pondicherry-taxi`.

| Audit | Today | After Phase D | After Phase E |
|---|---|---|---|
| llms.txt follows recommendations | PASS | PASS (must not regress) | PASS |
| Accessibility tree well-formed | PASS | PASS | PASS |
| CLS = 0 | PASS (0.0000) | PASS | **PASS — hard gate** |
| WebMCP tools registered | N/A | N/A | PASS |
| WebMCP schemas are valid | N/A | N/A | PASS |
| WebMCP form coverage | N/A | N/A | N/A (by design, not a failure) |

Honesty rule: a passing WebMCP row means a browser agent can read facts on an open page. It does
**not** mean improved visibility in Google, AI Overviews, ChatGPT or Gemini.

## 2. Server MCP protocol tests

```bash
# handshake
curl -sS -X POST $MCP -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"audit","version":"1.0"}}}'
# discovery
... "method":"tools/list"
# invocation
... "method":"tools/call","params":{"name":"get_route_fare","arguments":{"destination":"Pondicherry"}}
```

Assertions:
1. 18 tools returned; every one `readOnlyHint: true`.
2. No response contains a customer, booking, driver, payment or admin field.
3. No response contains a retired CID.
4. **Every `canonicalUrl` and `bookingUrl` returned resolves to a prerendered page whose
   `<link rel="canonical">` equals the returned URL** (this is the check that would have caught D-1).
5. Invalid arguments produce a validation error, not a 500 and not a stack trace.
6. POST without the dual `Accept` header returns 406 (spec behaviour preserved).

## 3. Fare consistency regression

For each of Pondicherry, Gummidipoondi, Sri City, Tirupati, Nellore, and then all routes:
compare `pricing.ts` output vs route-page visible price vs route-page JSON-LD offer vs
`llms.txt` vs MCP. Fail the build on any mismatch of fare, distance or vehicle label. Extend
the existing `scripts/audit-pricing-consistency.mjs` rather than adding a parallel script.

## 4. Performance regression gates

- `scripts/check-perf-budget.mjs` must pass (homepage HTML < 120,000 bytes).
- CLS must be exactly 0.0000 on mobile.
- Entry-bundle byte size must not grow for any agent-related change.
- Zero new render-blocking requests; zero new third-party origins.
- Route-page prerender count must not drop.

## 5. Security regression gates

- `rg -n "supabase|createClient|SERVICE_ROLE|Deno\.env|process\.env" src/lib/mcp/` → no matches
  in tools or entry.
- No write/mutation tool exists on either MCP surface.
- No WebMCP tool reads `localStorage`, cookies or session state.

## 6. Rollback

Every phase is a source-only change plus, for MCP phases, one function redeploy. Rollback =
revert the commit and redeploy the previous `mcp` function. No database migration, no schema
change and no destructive step appears anywhere in the roadmap.
