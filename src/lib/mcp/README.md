# City Cabs Chennai MCP (v2)

Read-only, provenance-aware MCP server exposing published City Cabs Chennai business, Chennai
Airport (MAA), route, tariff and policy facts to AI agents.

## Layout

```
src/lib/mcp/
  index.ts            defineMcp entry — registers all 18 tools
  provenance.ts       withProvenance(), source registry, freshness rules
  serviceLocations.ts branch / operations point / service location registry
  tools/*.ts          one defineTool per file
```

The Vite plugin (`mcpPlugin()` in `vite.config.ts`) bundles this into
`supabase/functions/mcp/index.ts`. Never edit that generated file.

## Rules for adding or changing a tool

1. **Never declare a fact here.** Import it from its authoritative module
   (`src/data/businessFacts.ts`, `src/data/airportFacts.ts`, `src/config/ratingConfig.ts`,
   `src/data/allRoutes.ts`, `src/lib/pricing.ts`, `src/data/editorialPolicy.ts`).
2. **Wrap every fact response in `withProvenance`.** Supply the correct source key, a real
   `verifiedAt` date from the source module, and an explicit `scope`.
3. **Return `NEEDS SOURCE`** for anything not backed by an authoritative module. Do not guess.
4. **Read-only only.** Annotate `readOnlyHint: true`. No write, booking, cancellation or
   database tool may be added while the server is public — that requires the OAuth path first.
5. **Keep the entry import-safe.** No env reads, I/O or throws at module top level.
6. **Never widen the data surface** to bookings, customers, drivers, payments or credentials.

## After any MCP change

```bash
node scripts/audit-mcp-fact-consistency.mjs   # website facts vs. MCP responses
npx vitest run src/lib/mcp                    # behaviour, provenance, safety
```

Then regenerate the manifest and redeploy the `mcp` edge function — the live endpoint only
reflects a change after deployment.

## Freshness

`verifiedAt` always comes from the source module. Airport facts go `needs_review` after 90
days; other facts after 365. Bump `MAA_FACTS_VERIFIED_AT` and `lastVerified` only when a real
re-verification happens.
