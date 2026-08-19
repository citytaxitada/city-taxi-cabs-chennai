# MCP v2 — Security Review

## Posture

- **Read-only.** All 18 tools are annotated `readOnlyHint: true`. No write, booking,
  cancellation, CRM or database-mutation tool exists.
- **No database access.** No tool imports `@supabase/supabase-js`, no service-role key is
  referenced anywhere under `src/lib/mcp/`, and no tool reads an application table. Every
  response is computed from typed, published data compiled into the function bundle.
- **Public endpoint by design.** Because the surface is limited to already-published
  business, airport, route, tariff and policy information, no OAuth boundary is required. The
  moment any tool needs per-user or RLS-protected data, the server must move to the Supabase
  OAuth 2.1 resource-server path before that tool ships.

## Data never exposed

customer names · customer phone numbers · booking records · corporate billing · GST documents ·
driver names · police-verification certificates · driver personal records · historical trip rows ·
internal margins · payment records · API keys or credentials.

Enforced by automated assertions in both `scripts/audit-mcp-fact-consistency.mjs` and
`src/lib/mcp/__tests__/mcp-v2.test.ts`, which serialize every tool response and fail on any of
the forbidden tokens, and fail on any tool whose name begins with a mutation verb.

## Error handling

- Tools return an MCP `isError` result with a short human message (for example, an unmatched
  route destination). No stack trace, no internal path, no environment value is returned.
- No upstream network calls are made at request time, so there is no upstream-failure or
  timeout surface inside a tool handler; the only failure mode is a cold start.

## Rate limiting, timeout and caching

- Rate limiting and request timeouts are enforced by the Supabase Edge Functions runtime in
  front of the handler; the MCP layer adds no bypass.
- Handlers are bounded, synchronous, in-memory computations (no OCR, model calls, scraping or
  long jobs), so every call returns well inside a client tool-call timeout.
- Responses are deterministic per deploy, so client-side and CDN caching are safe; no
  per-user data is cached.

## Prompt-injection considerations

- Tools accept only typed, validated inputs (`zod` enums, bounded numbers, short strings) and
  never execute, fetch or evaluate caller-supplied content.
- No tool reads external URLs or user-generated content, so there is no channel for injected
  instructions to enter a response.
- `search_routes` normalizes and matches the query against a fixed route dataset; unmatched
  input produces a fallback message, never an echo of arbitrary instructions into a privileged
  context.
- Consuming agents are told, via `instructions` and the provenance envelope, to treat
  `NEEDS SOURCE` as unknown rather than to guess.
