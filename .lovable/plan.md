# Regional Service Authority Layer v1.0

A build-time-only classification of City Cabs' existing, evidence-backed service geography. No fares, no routes, no pages, no UI, no client code.

## What gets built

### 1. `src/data/regionalAuthority.ts` (new, data-only)

Pure TypeScript module — no React, no browser APIs, no new dependencies. It imports only from existing authorities (`canonicalFacts.ts`, `allRoutes.ts`, `businessFacts.ts`) and never restates a fare, distance or inclusion.

Node shape:

```text
id, name, type (city | airport | corridor | state | union_territory),
classification (CORE | CORE_CORRIDOR | REGIONAL | SUPPORTED_DESTINATION | NOT_CLAIMED),
state, country, evidenceLevel (HIGH | MEDIUM | LOW | UNVERIFIED),
evidenceSources[] (repo paths / canonical route IDs / page URLs),
canonicalUrl, routeIds[], serviceTypes[], lastVerified, status
```

Exported groupings keep the hierarchy explicit and non-invertible:
`coreServiceAreas`, `coreCorridors`, `regionalStates`, `supportedDestinations`, plus a combined `regionalAuthorityNodes` and lookup helpers.

### 2. Evidence-driven classification (no invention)

Each candidate is classified only from evidence already present in the repo — a registered route in `src/App.tsx`, a canonical fact in `canonicalFacts.ts`, a dedicated service/hub page, or a knowledge-pack entry.

- CORE: Chennai, Chennai International Airport (MAA) — only these, only if HQ/branch + airport hub evidence confirms it.
- CORE_CORRIDOR: Gummidipoondi, Sri City, Tada, Sullurpeta — each admitted only where a canonical route ID plus a v3.1 knowledge pack / hub page exists.
- REGIONAL: Tamil Nadu, Andhra Pradesh, Puducherry (+ Karnataka only if a verified route such as Chennai→Bangalore backs it). A regional state never implies its cities are covered.
- SUPPORTED_DESTINATION: destinations that resolve to a real canonical route fact (Pondicherry, Tirupati, Nellore, Kanchipuram, Mahabalipuram and the rest of the published set), derived from the canonical registry rather than hand-listed where possible.
- NOT_CLAIMED: locations mentioned in content but without route/service evidence — recorded in the gaps report, not exposed as coverage.

### 3. Optional backward-compatible enrichment

`get_service_area` (existing MCP tool) already returns coverage. It gets the hierarchy added as **additive** fields alongside its current payload — same tool name, same input schema, same 18-tool count, no transport change. If any risk of contract change appears, this step is dropped and the layer stays purely internal.

### 4. `scripts/audit-regional-authority.mjs` (new validator)

Fails with `REGIONAL_AUTHORITY_CONSISTENCY_FAILURE` on: duplicate node IDs or duplicate geographic nodes, a node with zero or multiple classifications, an active node with no evidence source, HIGH evidence without first-party backing, a `routeId` that does not exist in the canonical registry, a `canonicalUrl` not present in the route inventory (`scripts/lib/route-inventory.mjs`), blanket state coverage claimed without at least one verified route, or any node exposed as active while UNVERIFIED. Wired into the existing `prebuild` audit chain next to `audit-commercial-facts.mjs`.

### 5. `audits/regional-service-authority-v1.0/`

`README.md`, `authority-model.md`, `core-service-areas.md`, `core-corridors.md`, `regional-scope.md`, `supported-destinations.md`, `validation-results.md`, `remaining-coverage-gaps.md` — each listing the exact nodes and the evidence backing them, plus locations that could not be confidently classified.

## Explicitly not touched

`pricing.ts`, canonical fares/distances/inclusions, booking logic, route registrations, page components, `index.html`, hydration, providers, bundle contents, database, edge-function transport. No WebMCP, no `ai-catalog.json`, no new MCP tools, no new pages.

## Verification

Run the new validator, re-run `audit-commercial-facts.mjs` and `audit-mcp-fact-consistency.mjs`, and confirm a green production build with the perf budget unchanged (the new module is imported only by build-time scripts and, if step 3 lands, the server-side MCP bundle).
