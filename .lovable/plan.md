# Agentic Commercial Data Integrity v1.0

Repair the commercial-data source of truth found by the Agentic Web audit. No WebMCP, no new tools, no UI changes, no client-side cost.

## What the inspection shows (verified this turn)

- `src/lib/pricing.ts` declares itself the single fare engine (`ONEWAY_RATES`, `ROUNDTRIP_RATES`, `AIRPORT_SLABS`, `LOCAL_PACKAGES`) and `src/data/fareDestinations.ts` already derives every fare from it.
- `src/data/allRoutes.ts` is a **parallel authority**: 50 routes with hardcoded `distance` and `sedanFare/suvFare/maxiCabFare` bands. It backs three MCP tools (`get_route_fare`, `list_routes`, `search_routes`).
- `get-route-fare.ts` builds `https://cabschennai.in/chennai-to-${match.id}-taxi` where `match.id` is already `chennai-pondicherry`, so it emits `/chennai-to-chennai-pondicherry-taxi`. The real route registered in `src/App.tsx` is `/chennai-to-pondicherry-taxi`.
- `src/lib/mcp/provenance.ts` still carries the retired CID `15051048667743216335`; the rest of the project was moved to `13392160875195607514` in Phase 1.
- Pondicherry conflict is real: `allRoutes.ts` = 150 km / sedan ₹3,000–3,500; `public/llms.txt` = "150 km ... sedan from ₹3,200" and "One-Way Sedan ₹3,200"; the live route page title says 160 km / ₹3,000.
- Sri City: `src/pages/SriCity.tsx` mixes ₹3,000 (meta, FAQ JSON-LD, MGR Central block) with a visible "Sedan One-Way ₹2,800–₹3,300" card, plus ₹3,200 for the Alwarpet shuttle.

## Canonical layer

New build/server-only module `src/data/canonicalFacts.ts` — a registry of canonical route records, no React, no client imports on the critical path.

Per record: `factId`, `routeId` (e.g. `CHENNAI_PONDICHERRY`), `origin`, `destination`, `aliases[]`, `serviceType`, `distanceKm`, `distanceType`, `canonicalUrl`, per-vehicle `fare` + `fareStatus` (`PUBLISHED` | `ESTIMATED`), inclusions (`toll/permit/gst/parking/driverBata`), `validFrom`, `lastVerified`, `status`, `confidence`, `source`.

Authority rules:
- Fares are **derived** from `pricing.ts` via the same helper shape `fareDestinations.ts` uses — no fare literals in the registry. Derived fares are labelled `ESTIMATED` unless the record pins an owner-published figure, which is labelled `PUBLISHED`.
- `canonicalUrl` is taken from an explicit field validated against the route table in `src/App.tsx` (via existing `scripts/lib/route-inventory.mjs`) — never string-built.
- `allRoutes.ts` stays as the UI filtering/browse dataset but stops being a fare authority for MCP; its records are keyed to canonical `routeId`s.

## Fixes

1. **Defect A** — `get-route-fare.ts` (and `list-routes.ts` / `search-routes.ts` if they build URLs) resolve `canonicalUrl` from the canonical registry. Validation asserts each URL exists in the route inventory.
2. **Defect B** — MCP fare tools read the canonical registry (fares derived from `pricing.ts`), so pricing engine → page → MCP share one number.
3. **Defect E / §22** — replace the retired CID in `src/lib/mcp/provenance.ts` with the already-verified `13392160875195607514` from `src/data/officialProfiles.ts`, then redeploy the MCP edge function so the live bundle matches.
4. **Defects C and D (gated)** — Pondicherry distance/fare and the Sri City ₹2,800 card are genuine contradictions with no single authoritative record in the repo. These are entered in a conflict register as `UNRESOLVED_COMMERCIAL_FACT` and **blocked**, not guessed. If you confirm the values (see question below), the same pass writes them through every surface: page copy, FAQ JSON-LD, meta/OG, `llms.txt`, MCP.

## Validation (fails loudly)

New `scripts/audit-commercial-facts.mjs`, wired into `prebuild` alongside the existing audits and mirrored as a vitest case:

- every canonical `routeId` unique; aliases resolve to exactly one record
- `canonicalUrl` exists in the App route table and is prerendered (not SPA fallback)
- MCP tool output fare/distance/URL === canonical record
- built route HTML, JSON-LD Offers, FAQ answers and `llms.txt` contain no ₹ figure for a canonical route that contradicts the record
- no `PUBLISHED` label on a derived estimate; missing `lastVerified` fails
- any `UNRESOLVED_COMMERCIAL_FACT` prints `FACT_CONSISTENCY_FAILURE` with route, canonical value, conflicting source, conflicting value

Output: `audits/agentic-commercial-data-integrity-v1.0/route-validation-matrix.csv` for the five mandatory routes.

## Performance and safety

- Registry and validator are build-time/server-side only; no new client import, no provider, no bundle growth. `scripts/audit-perf-budget.mjs` before/after is recorded in the report.
- Booking flow already computes from `pricing.ts` — no booking logic or UX change. Verified, not refactored.
- MCP stays read-only, 18 tools, no DB client, no secrets. CORS and auth posture unchanged.

## Reports

`audits/agentic-commercial-data-integrity-v1.0/`: `README.md`, `implementation-summary.md`, `canonical-fact-source.md`, `fare-conflicts-resolved.md`, `mcp-provenance.md`, `consistency-tests.md`, `performance-before-after.md`, `security-verification.md`, `remaining-issues.md`.

## Out of scope

WebMCP, new MCP tools, registry publication, `ai-catalog.json`, new schema types, content rewrites, new route pages.

## Blocking question

Two facts cannot be resolved from the repository and will stay blocked until you confirm them:

1. Chennai → Pondicherry: **150 km or 160 km**, and published sedan one-way **₹3,000 or ₹3,200**.
2. Chennai Airport → Sri City sedan one-way: is the visible **₹2,800–₹3,300** card obsolete against the ₹3,000 used in meta and FAQ JSON-LD?
