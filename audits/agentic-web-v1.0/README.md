# Agentic Web & WebMCP Audit v1.0 — Audit Only

Date: 2026-08-21 · Scope: production `https://cabschennai.in` + this repository
Mode: **READ ONLY**. No src, public, schema, database, dependency or MCP change was made.
No registry publication, registration or submission was performed.

## Files

| File | Contents |
|---|---|
| `executive-summary.md` | Top findings, final classification, three recommendations |
| `current-mcp.md` | Server MCP reachability matrix, all 18 tools, defects |
| `webmcp-audit.md` | Why Lighthouse reports WebMCP as N/A, API surface, architecture options |
| `fact-consistency.md` | Five-route fare comparison across every published surface |
| `ai-discovery.md` | Three discovery channels, kept strictly separate |
| `security.md` | Auth, CORS, CSP, exposure review |
| `performance-impact.md` | Protected baseline + cost of every proposed change |
| `recommended-architecture.md` | Canonical-facts architecture; declarative vs imperative |
| `implementation-roadmap.md` | Phased, gated sequence (not executed) |
| `test-plan.md` | Lighthouse Agentic Browsing verification + regression gates |

## Evidence method

- Live JSON-RPC probes against the deployed MCP endpoint (initialize, tools/list, tools/call).
- Live HTTP fetches of production pages, headers, `llms.txt`, `.well-known/*`, `ai-catalog.json`.
- Static reads of `src/lib/mcp/**`, `src/lib/pricing.ts`, `src/data/allRoutes.ts`,
  `src/data/fareDestinations.ts`, `src/data/businessFacts.ts`, `vite.config.ts`, `index.html`.
- Existing budget artifacts (`audits/perf-budget.csv`) used as the performance baseline; no
  build or audit script was run in a mode that rewrites production artifacts.

## Hard constraint honoured

Every defect below — the retired Google CID in MCP provenance, the malformed MCP `bookingUrl`,
the fare divergences, the `llms.txt` gaps — is recorded as a **finding for the next decision
phase**. Nothing was fixed in this phase.
