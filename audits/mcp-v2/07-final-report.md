# City Cabs Chennai MCP v2 — Final Report

## Executive summary

The MCP server was upgraded from a 4-tool convenience interface into an 18-tool, read-only,
provenance-aware AI service interface. Every response is derived from an existing authoritative
module in the codebase; no fact was re-declared, invented or hardcoded inside the MCP layer.
Unknown values are returned as `NEEDS SOURCE` rather than guessed.

## What changed

| Area | Before | After |
| --- | --- | --- |
| Tools | 4 | 18 (4 preserved unchanged in name/schema) |
| Provenance | none | source, verifiedAt, lastUpdated, scope, confidence, freshnessStatus, canonicalUrl on every fact response |
| Airport coverage | none | terminals, pickup guidance, service scope, operating policy — all from `src/data/airportFacts.ts` |
| Entity coverage | contact only | profile, branch/service locations, service area, reputation |
| Policy coverage | none | booking, availability, flight monitoring, fare policy |
| Route entry point | exact destination noun | natural-language `search_routes` + `compare_vehicle_options` |
| Guardrails | none | 75-check consistency audit + 36 automated tests |
| Documentation | none | `src/lib/mcp/README.md` + this audit set |

## Verification

| Check | Result |
| --- | --- |
| `node scripts/audit-mcp-fact-consistency.mjs` | 75 / 75 passed |
| `npx vitest run src/lib/mcp` | 36 / 36 passed |
| Typecheck | clean |
| Manifest extraction | 18 tools registered |
| Terminal mapping (T1/T4 domestic, T2 international) | matches `airportFacts.ts` and the live site |
| Pickup guidance (West MLCP, PRM kerb exception) | matches; obsolete Flag Pole / opposite-T1 / ₹185 strings absent |
| Reputation (4.8, 76 Google reviews, general scope) | matches `ratingConfig.ts`; not presented as airport-specific |
| Fares vs. site fare engine | `search_routes` and `get_route_fare` agree; tariff values come from `src/lib/pricing.ts` |
| No write tools, no DB access, no credential leakage | asserted in both the audit script and the test suite |

## Correctness and safety posture

- Read-only, public endpoint over already-published information; no per-user or RLS-protected
  data is reachable, so no OAuth boundary is required at this scope.
- No `SUPABASE_SERVICE_ROLE_KEY` or any Supabase client is referenced under `src/lib/mcp/`.
- Bounded, synchronous handlers — no long-running work behind a tool call.
- Airport facts carry a 90-day freshness window and downgrade to `needs_review` automatically.

## Honest limitations

- Connecting this server does not guarantee AI citation on any platform; citation rendering is
  each platform's decision.
- MCP grants a connected agent runtime access only — no model permanently learns these facts.
- Airport facts are periodically verified, not live; `verifiedAt` is the honest signal.
- Each platform connection (ChatGPT, Claude, Gemini) is a separate manual step.

## Recommended next steps

1. Re-verify `MAA_FACTS_VERIFIED_AT` every 90 days; the freshness status flips to
   `needs_review` automatically if it lapses.
2. Resolve the `NEEDS SOURCE` items (cancellation policy, payment conditions, GST treatment,
   legal status of the four service locations) by publishing them on the site first, then
   wiring the MCP tool to that module.
3. Keep `scripts/audit-mcp-fact-consistency.mjs` in the audit rotation so any site fact change
   that diverges from the MCP fails loudly.
4. If a future phase needs booking creation or customer data, move the server to the Supabase
   OAuth 2.1 resource-server path before adding that tool.
