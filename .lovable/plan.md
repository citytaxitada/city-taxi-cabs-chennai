# Publish City Cabs Chennai MCP v2 (edge function only)

Deploy the already-verified MCP v2 server. No website, schema, content or tool-definition changes.

## Steps

1. Regenerate and validate the MCP manifest from the current entry so the deployed function matches the committed tool set (18 tools).
2. Deploy only the `mcp` edge function. No other function is touched.
3. Reachability check: call the deployed endpoint's tool-listing surface and confirm HTTP 200.
4. Discovery check: assert exactly 18 tool names, matching the current manifest — no renames, no added write tools.
5. Smoke test 8 tools live against the deployed endpoint:
   - `get_business_info`, `list_routes`, `get_route_fare` (destination: Pondicherry), `get_tariff`
   - `get_airport_service`, `get_airport_terminals`, `get_airport_pickup_guidance`, `get_business_reputation`
6. Provenance check: for each smoke-tested response, confirm `source`, `verifiedAt`, `scope`, `confidence` and `freshnessStatus` are present.
7. Exposure check: confirm responses contain no booking rows, customer names, phone numbers of customers, driver data, payment or invoice data — only published business/route/tariff/airport facts.
8. Report the exact endpoint URL and pass/fail per check.

## Guardrails

- No edits to `src/lib/mcp/**`, website pages, SEO data or schema files.
- No new tools, no schema changes, no write/mutation tools.
- No connector registration to ChatGPT/Claude/Gemini/Perplexity/Copilot.
- Stop after deployment + smoke tests.

## Technical notes

- Endpoint form: `https://<project-ref>.supabase.co/functions/v1/mcp`.
- Auth is currently `none` per the committed manifest; the reachability and smoke calls therefore need no bearer token. If a check fails, report it rather than changing the auth mode.
- Tool invocation for smoke tests uses the SDK's `/.mcp/list-tools` and `/.mcp/invoke-tool/<tool>` suffixes on the deployed function.
- Note: the edge function deploys immediately; frontend publish is not required for the MCP endpoint to be live.
