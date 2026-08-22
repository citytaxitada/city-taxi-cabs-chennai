# Agentic Commercial Data Integrity v1.0 — implementation record

Repairs the commercial-fact and MCP integrity defects recorded in
`audits/agentic-web-v1.0/`. Server-side and data-layer only: no new UI, no new
client bundle, no WebMCP.

## What changed

| # | Change | File |
|---|---|---|
| 1 | Single canonical commercial fact registry (route identity, distance, fares derived from the rate engine, canonical URL, inclusions, provenance dates, PUBLISHED/ESTIMATED status) | `src/data/canonicalFacts.ts` (new) |
| 2 | `get_route_fare` resolves identity, fare and URL from the registry — no string-built URLs | `src/lib/mcp/tools/get-route-fare.ts` |
| 3 | `list_routes` / `search_routes` emit registry fares and registry URLs | `src/lib/mcp/tools/list-routes.ts`, `search-routes.ts` |
| 4 | Retired Google CID `15051048667743216335` replaced with `13392160875195607514` | `src/lib/mcp/provenance.ts` |
| 5 | Build-time consistency guard, wired into `prebuild` | `scripts/audit-commercial-facts.mjs` (new) |
| 6 | Fare assertions re-pointed from `allRoutes.ts` bands to the canonical layer | `scripts/audit-mcp-fact-consistency.mjs` |

## Defects closed

- **D-1 non-canonical URLs.** `get_route_fare` previously emitted
  `https://cabschennai.in/chennai-to-chennai-pondicherry-taxi` (SPA fallback,
  HTTP 200, no canonical link). Every MCP-emitted URL is now asserted against
  the route table actually registered in `src/App.tsx`; a double-origin URL
  fails the build.
- **D-2 retired CID in MCP provenance.** Removed; asserted absent across all 18
  tool responses.
- **Fare authority split.** `src/lib/pricing.ts` is now the only fare
  arithmetic. `allRoutes.ts` bands are no longer read by any MCP tool.

## Two-tier validation (deliberate)

`scripts/audit-commercial-facts.mjs` separates what the codebase controls from
what only the owner can decide.

- **BLOCKING (41 checks, all passing)** — route-ID and alias uniqueness,
  canonical URL registration, fact completeness (`validFrom`, `lastVerified`,
  `source`, `status`), no derived estimate mislabelled as PUBLISHED, MCP ⇄
  registry agreement on URL/distance/fare/status, read-only tool surface,
  retired-CID absence, no sensitive token in output. Any failure exits non-zero
  and fails `bun run build`.
- **REPORTED (14 findings)** — unresolved commercial facts and marketing-copy
  drift. These are printed and written to the report but do not fail the build,
  because picking a winner without owner confirmation would publish a guess as
  an authoritative fact. `STRICT=1 bun run audit:commercial-facts` promotes them
  to failures.

## Still blocked on the owner

Recorded as `UNRESOLVED_COMMERCIAL_FACT` in `src/data/canonicalFacts.ts` and
surfaced with `status: PENDING_VERIFICATION` in MCP responses:

1. Chennai → Pondicherry distance: **150 km** (`allRoutes.ts`, `llms.txt`) vs
   **160 km** (route page title, `fareDestinations.ts`).
2. Chennai → Pondicherry published sedan one-way: **₹3,000** vs **₹3,200**.
3. Chennai Airport → Sri City published sedan one-way: **₹2,800–₹3,300** visible
   card vs **₹3,000** in meta/OG/FAQ JSON-LD.

Until each is confirmed, the MCP returns the engine estimate labelled
`ESTIMATED` plus a caution note, rather than asserting a published price.

## Artifacts

- `route-validation-matrix.csv` — per-route canonical URL, fare, distance,
  inclusions and fare status.
- `consistency-tests.md` — full pass/fail matrix from the last run.
