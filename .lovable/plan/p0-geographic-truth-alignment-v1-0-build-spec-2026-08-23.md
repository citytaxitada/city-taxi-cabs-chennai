# P0 Geographic Truth Alignment v1.0 — Build Spec

I am still in plan mode, so I cannot write code. Approve this (or switch to build mode) and I will execute exactly this, nothing more.

Verified current state before writing this: `REGIONAL_STATE_SEEDS` already excludes Kerala and Telangana; Kerala exists only as a `NOT_CLAIMED` node and inside `businessFacts.primaryStates`; the Sri City branch record exists in `businessFacts.branches` and is re-used by `mcpServiceLocations`; `get_service_area` emits `businessFacts.primaryStates` (which still contains Kerala) beside the authority block.

## Change 1 — Kerala is not a service region

- `src/data/businessFacts.ts`: `primaryStates` becomes Tamil Nadu, Andhra Pradesh, Karnataka, Puducherry (Kerala removed, with a comment pointing to the drop-off scope). Bump `lastVerified`.
- `src/data/regionalAuthority.ts`: confirm and lock that Kerala can never be seeded as REGIONAL. Telangana stays absent; Hyderabad stays SUPPORTED_DESTINATION.

## Change 2 — Kerala drop-off-only semantics

New, build/server-side only structure in `src/data/regionalAuthority.ts` (no fares, no distances, no routes, no pages):

```text
destinationScopes: [
  {
    id: "scope:kerala",
    name: "Kerala",
    serviceMode: "DROP_OFF_ONLY",
    allowedOriginStates: ["Tamil Nadu", "Andhra Pradesh", "Karnataka"],
    originServiceStatus: "NOT_SUPPORTED",
    localServiceStatus: "NOT_SUPPORTED",
    evidenceSources: [owner confirmation 2026-08-23],
  }
]
```

The existing `NOT_CLAIMED` Kerala node is retitled to "Kerala (origin / local service)" so the unclaimed thing is Kerala-origin service, not the drop-off relationship. Added to `regionalAuthoritySummary()` as an additive field.

## Change 3 — Sri City physical presence

- Keep the branch record exactly as is (no deletion, no new entity).
- Add optional `physicalOperatingLocation: boolean` + source to `RegionalAuthorityNode`, derived from `businessFacts.branches`. True for the Sri City corridor and destination nodes only.
- Classification unchanged: Sri City stays CORE_CORRIDOR destination, never promoted to CORE. The intent layer keeps `physicalPresence: false` (that field is intent semantics, a different concept), documented in a comment.

## Change 4 — one coverage answer for AI

- `src/lib/mcp/tools/get-service-area.ts`: `primaryStates` and the coverage statement derive from `regionalAuthority` (the authoritative layer); `businessFacts.serviceAreas` stays as a clearly-labelled supporting input. Same tool, same schema, 18 tools, no transport/auth change.
- `public/llms.txt`: the one coverage sentence drops Kerala from the operating-state list and states drop-off into Kerala instead.

## Validator + reports

- `scripts/audit-regional-authority.mjs` (same `REGIONAL_AUTHORITY_CONSISTENCY_FAILURE` code) gains checks: Kerala never REGIONAL; Kerala scope is DROP_OFF_ONLY with origin `NOT_SUPPORTED`; allowed origins exactly TN/AP/Karnataka; Sri City `physicalOperatingLocation` true and backed by a branch record; physical presence never implies CORE; `businessFacts.primaryStates` contains no state absent from the regional authority. Existing checks for Telangana, corridor count 4, and the eight zero-evidence locations stay.
- `scripts/report-regional-authority.mjs` + `audits/regional-service-authority-v1.1/`: record the Kerala reclassification, the Sri City physical-location record, and that `regionalAuthority` is now the single AI-facing coverage authority.
- `src/lib/mcp/__tests__/mcp-v2.test.ts`: the one assertion comparing `get_service_area.primaryStates` to `businessFacts.primaryStates` is updated to the authority-derived list.

## Untouched

`pricing.ts`, all commercial values, `allRoutes.ts`, booking UI/workflow/eligibility, corridor set (4), Pondicherry/Nellore classification, the eight unclaimed locations, MCP tool count and transport, providers, hydration, bundle config. No new dependencies, no new client imports.

## Verification

`audit-regional-authority.mjs`, `audit-commercial-facts.mjs`, `audit-mcp-fact-consistency.mjs`, MCP + regional tests, production build, and the client-import/bundle guard. Nothing project-wide unless a targeted check fails.
