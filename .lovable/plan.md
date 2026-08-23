# Regional Service Authority Layer v1.0 — Verification & Gap Analysis (Plan Only)

## 1. Verification Result

**PASS WITH FINDINGS** — architecture, isolation and MCP contract are correct; deviations are limited to one scope addition, report-artifact completeness, and one unconfirmed empirical check.

## 2. Confirmed Current State

- `src/data/regionalAuthority.ts` (535 lines) is pure data/TypeScript: imports only `canonicalFacts.ts` and `businessFacts.ts`; no React, no browser APIs, no fetch, no dependencies.
- Hierarchy is explicit and non-invertible: `AUTHORITY_HIERARCHY = ["CORE","CORE_CORRIDOR","REGIONAL","SUPPORTED_DESTINATION"]`; the five classifications match spec.
- CORE is narrow: exactly `core:chennai` and `core:maa-airport`, both HIGH with 5–6 first-party sources (HQ address, pickup-zone register, airport fact register, registered routes).
- CORE_CORRIDOR keeps the corridor↔destination distinction: corridor nodes carry `origin`/`destination`, distinct IDs (`corridor:chennai-sri-city`), and each is seeded from a canonical route ID plus a dedicated surface.
- REGIONAL is destination-scoped and route-derived: states are only emitted when `routeIds.length > 0`, and `REGIONAL_SCOPE_DISCLAIMER` explicitly denies blanket city coverage.
- SUPPORTED_DESTINATION (49 nodes) is derived from `canonicalRouteFacts`, not hand-maintained.
- NOT_CLAIMED holds Kerala (mention-only in `businessFacts.primaryStates`) and blanket "South India", both `UNVERIFIED`, `status: "NOT_CLAIMED"`, never in active coverage.
- No commercial duplication: no fare, distance, toll, permit, GST, parking or bata value is restated; routes are referenced by canonical `routeId`; canonical URLs are resolved from the fact registry / `businessFacts.website`, not fabricated per node.
- Booking + client isolation confirmed: repo-wide search shows the only importer is `src/lib/mcp/tools/get-service-area.ts`; nothing under `src/components`, `src/pages`, `src/hooks`, `src/main.tsx` or `src/App.tsx` imports `src/lib/mcp` at all. No booking, pricing, serviceability, or lead-routing path can depend on it. A validator failure cannot block a booking.
- MCP: 18 tools in both `src/lib/mcp/tools/` and the deployed bundle; `get_service_area` keeps its name, empty `inputSchema`, and all pre-existing fields — `serviceAuthority` is appended only.
- Validator `scripts/audit-regional-authority.mjs` covers all 10 required detections plus 8 more (18 checks), and exits with `REGIONAL_AUTHORITY_CONSISTENCY_FAILURE`.
- Prebuild wiring is correct: `prebuild` runs `audit-commercial-facts.mjs && audit-regional-authority.mjs`; build-time only, no runtime/startup involvement.

## 3. Findings

**F1 — REGIONAL scope exceeds the approved state list · Severity: MEDIUM · `src/data/regionalAuthority.ts` (REGIONAL_STATE_SEEDS)**
Seeds include **Telangana** in addition to Tamil Nadu, Andhra Pradesh, Puducherry and Karnataka. Evidence: 1 canonical route → `evidenceLevel: MEDIUM`. The approved spec enumerates TN/AP/PY and Karnataka-if-verified; Telangana was not authorised. Impact: a machine-readable coverage claim for a state the owner has not confirmed. Not a booking or fare risk.

**F2 — Audit report set is incomplete against spec · Severity: LOW · `audits/regional-service-authority-v1.0/`**
Present: `00-authority-model.md`, `01-authority-classification-matrix.csv`, `02-evidence-register.csv`, `03-supported-destinations.md`, `validation-results.md`. Missing as discrete files: `README.md`, `core-service-areas.md`, `core-corridors.md`, `regional-scope.md`, `remaining-coverage-gaps.md`. The content exists (inside `00-authority-model.md` and the CSVs) and does not overclaim coverage, so this is documentation completeness only.

**F3 — Deployed MCP bundle already carries the enrichment · Severity: LOW (observational) · `supabase/functions/mcp/index.ts`**
The bundled edge function inlines `regionalAuthority` (lines ~1437–1800) and calls `regionalAuthoritySummary()` in `get_service_area`. Contract is intact (18 tools, unchanged name/schema/fields, CID `13392160875195607514` only — the retired CID is absent). The only effect is a larger `get_service_area` response payload for AI consumers. Flagged because the MCP function was previously treated as frozen pending Phase 8.

**F4 — Zero-bundle-growth asserted but not empirically re-measured · Severity: LOW · repo-wide**
No `dist/` artifact exists in the current workspace, so the "no client bundle growth" claim currently rests on the static import graph (which is clean) rather than a measured build. Perf budget evidence from the prior build has not been re-verified this session.

## 4. Required Remediation

**R1 (F1) — Owner decision on Telangana.** File: `src/data/regionalAuthority.ts`. Either (a) confirm the Telangana route is genuine published service and keep the node, or (b) remove the seed so the filter drops it. Why: geographic claims must be owner-verified, not route-inferred. Dependency: node counts in the audit reports and the MCP `serviceAuthority` payload change if removed. Verification after: `node scripts/audit-regional-authority.mjs`, `node scripts/audit-mcp-fact-consistency.mjs`.

**R2 (F2) — Emit the missing report files.** File: `scripts/report-regional-authority.mjs` (generator) → new markdown under `audits/regional-service-authority-v1.0/`. Why: spec-required artifact set. Dependency: none (docs only). Verification after: file existence + counts matching `validation-results.md`.

**R3 (F3) — Confirm deployment intent only.** No code change proposed. Decide whether the enriched `get_service_area` payload should ship now or wait for Phase 8. Verification after: `tools/list` count = 18 and one `get_service_area` call against the live endpoint.

**R4 (F4) — One production build to close the perf question.** No file change. Run `bun run build` (executes `audit-commercial-facts`, `audit-regional-authority`, `validate-prerender`, `audit-perf-budget`) and compare against `audits/perf-budget-baseline.json`. Why: converts the isolation claim from static to measured. If any budget regresses, classify as HIGH-PRIORITY BLOCKER.

Nothing above is authorised to run under this request.

## 5. Performance Impact

- Client changes detected: **none** — no component, route, provider, hydration or entrypoint touched.
- Bundle impact: **none expected**; the module has zero importers reachable from `src/main.tsx` / `src/App.tsx`. Not yet re-measured (F4).
- Critical rendering path: **unchanged** — no new script, request or client-side fetch.
- Booking flow: **unchanged** — module is unreachable from booking UI, fare calculation, vehicle selection, serviceability, confirmation, cancellation and lead routing.

## 6. MCP Compatibility

- Tool count: **18** (source and deployed bundle agree).
- `get_service_area`: name, empty input schema, transport, auth and CORS unchanged; every pre-existing field retained with identical meaning and type.
- Enrichment status: **additive only** — one new `serviceAuthority` object. No rollback required.

## 7. Final Recommendation

**REMEDIATION REQUIRED — DO NOT BUILD UNTIL FINDINGS ARE REVIEWED** (scope of remediation is limited to F1 owner confirmation, F2 documentation, F3 deployment intent and F4 a single measured build; no commercial, booking or MCP contract change is implicated).
