# Implementation Decision Record — v1.1

Generated: 2026-08-23

| # | Decision | Implementation |
|---|---|---|
| 1 | Telangana removed | `REGIONAL_STATE_SEEDS` no longer seeds Telangana; validator asserts its absence |
| 2 | Pondicherry stays SUPPORTED_DESTINATION | no corridor seed; validator asserts non-promotion |
| 3 | Nellore stays SUPPORTED_DESTINATION | no corridor seed; validator asserts non-promotion |
| 4 | CORE_CORRIDOR = 4 | validator pins the count |
| 5 | Intent layer internal only | `src/data/regionalIntents.ts`; validator blocks any `src/lib/mcp` reference |
| 6 | Eight candidates NOT_CLAIMED | `unclaimedIntentCandidates`; validator asserts no intents are emitted for them |
| 7 | Knowledge-pack drift deferred | no change |

Not changed: `src/lib/pricing.ts`, commercial values in `src/data/canonicalFacts.ts`,
`src/data/allRoutes.ts`, any booking/UI/page/router file, `index.html`,
`vite.config.ts`, `src/lib/mcp/tools/get-service-area.ts`, the generated MCP
edge bundle. No new dependencies.
