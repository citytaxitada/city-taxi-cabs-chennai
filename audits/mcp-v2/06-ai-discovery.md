# MCP v2 — AI Discovery and Platform Readiness

## Server metadata

| Field | Value |
| --- | --- |
| Server name | `cabs-chennai-mcp` |
| Title | CabsChennai.in MCP |
| Version | 2.0.0 |
| Transport | Streamable HTTP (MCP 2025-06-18), single endpoint |
| Endpoint path | `/functions/v1/mcp` on the project backend host |
| Authentication | none (public, read-only) |
| Tool discovery | standard `tools/list` plus `/.mcp/list-tools` |
| Input schemas | JSON Schema generated from `zod` validators |
| Output schemas | not declared; every response ships `structuredContent` with a provenance envelope |
| Health | `/.mcp/list-tools` responds without side effects |
| Manifest | `.lovable/mcp/manifest.json` |

Tool descriptions are written for agents ("Use this tool when the user asks…"), are neutral,
and contain no promotional language — verified by an automated assertion.

## Platform readiness

| Platform | Remote MCP support | Transport | Auth | Notes / how to test |
| --- | --- | --- | --- | --- |
| ChatGPT | Custom MCP connectors are available on supported plans/workspaces | Streamable HTTP | none required | Add the endpoint as a connector in a workspace that permits custom MCP apps; publishing a server does not make it discoverable to all ChatGPT users |
| Claude | Remote MCP connectors supported | Streamable HTTP | none required | Add as a custom connector by URL; verify `tools/list` returns 18 tools |
| Gemini | MCP-capable agent tooling; Streamable HTTP required | Streamable HTTP (no SSE-only fallback used) | none required | Register the endpoint in the agent/tool configuration and call `get_airport_terminals` |
| Perplexity | Support varies by product surface and plan | Streamable HTTP | none required | Test only where a custom MCP/connector surface is exposed |
| Microsoft Copilot / agent ecosystems | MCP support varies by product and tenant policy | Streamable HTTP | none required | Tenant admin must allow custom MCP tools |
| Other MCP-capable agents | Standard client | Streamable HTTP | none required | Any spec-compliant client works; no platform-specific branching exists in the server |

No platform-specific code paths exist. Nothing in the implementation trades MCP standard
compliance for one vendor's behaviour.

## Local test

```bash
supabase functions serve mcp --no-verify-jwt
```

Then point any MCP client at the local endpoint, or run
`node scripts/audit-mcp-fact-consistency.mjs` and `npx vitest run src/lib/mcp` to exercise the
handlers directly.

## Honest limits

- Connecting this MCP server does **not** guarantee that ChatGPT, Gemini, Claude or Perplexity
  will cite City Cabs Chennai. The server supplies strong source/provenance metadata; whether a
  citation is rendered is the platform's decision.
- MCP gives a connected agent **runtime** access to this data. No model permanently learns or
  stores City Cabs facts because the server exists.
- Each platform connection is a separate, manual step and is not performed automatically by
  deploying the function.
