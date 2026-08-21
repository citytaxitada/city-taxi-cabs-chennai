# Phase 1 — CID / Identity Source Correction · Execution Summary

Date: 2026-08-21 · Scope: Phase 1 only · Production deploys: none

## Objective

Stop representing the obsolete Google CID `15051048667743216335` as the current City Cabs Chennai Google entity, and register the three owner-confirmed profiles as distinct identities.

## Allowlist applied

| CID | Brand | Role |
| --- | --- | --- |
| 13392160875195607514 | City Cabs Chennai | Primary business / service-area profile |
| 12627201769963955742 | City Taxi | Pazhavanthangal — active operating location |
| 5986832973508693242 | City Taxi | Kannambakkam / Gummidipoondi — active operating location |

No additional identifiers were invented. Every 16–20 digit token in the repository was classified before editing; all 12 in-scope occurrences were confirmed to be the City Cabs Chennai Google entity, not third-party or unknown identifiers.

## What changed

- **12 CID occurrences** replaced across 9 files (`index.html` x4, `businessFacts.ts`, `officialProfiles.ts`, `eeatFacts.ts`, `seoConfig.ts`, `ratingConfig.ts`, `gbpLocalBusiness.ts`, `About.tsx`, `audit-fact-register.mjs`). Every edit is a literal CID token swap inside the same field — no schema, sameAs, brand or content restructuring.
- **`googleProfiles` registry added** to `src/data/officialProfiles.ts` as data only: three records keeping business entity, brand, Google profile and location separate, with per-profile reputation (4.8/76, 4.9/27, 5.0/47) and `emitInStructuredData: false` on both City Taxi profiles. Nothing consumes it yet — emission is Phase 3.
- **5 current plan artifacts** corrected so the operative plan carries the confirmed CIDs (Profile C identifier now recorded, closing CF-06/GATE-3 for the CID; its street address is still outstanding).

## What deliberately did not change

- Anna Nagar remains historical/fleet-origin context. No storefront conversion, no new operating address, no service-area schema correction (Phase 3).
- Ratings untouched: `ratingConfig.ts` still 4.8 / 76. The retired 4.9 / 1264 figure was not reintroduced.
- MCP frozen: `src/lib/mcp/provenance.ts` not edited; no tool, endpoint, auth, description, response-structure or deploy change. Its remaining obsolete-CID occurrence is recorded as **DEFERRED TO PHASE 8 — MCP IDENTITY REGRESSION / CORRECTION**.
- Historical audit evidence left untouched; audit outputs regenerated as a side effect of validation runs were restored to their pre-Phase-1 content.

## Anomaly to note (no action taken)

`supabase/functions/mcp/index.ts` is a generated bundle that the platform re-syncs from the source data. After `businessFacts.ts` was corrected, its embedded `sameAs` copy picked up the new CID automatically; manual restoration does not persist. The function was **not deployed**, so the live MCP endpoint still serves the pre-Phase-1 payload. Reconciliation belongs to Phase 8.

## CID post-change integrity check

| CID | Expected Profile | Found In Active Config? | Correct Context? | Result |
| --- | --- | --- | --- | --- |
| 13392160875195607514 | City Cabs Chennai | Yes — 12 identity locations | Yes | **PASS** |
| 12627201769963955742 | City Taxi Pazhavanthangal | Yes — registry only | Yes (never City Cabs identity) | **PASS** |
| 5986832973508693242 | City Taxi Kannambakkam/Gummidipoondi | Yes — registry only | Yes (never City Cabs identity) | **PASS** |
| 15051048667743216335 | MUST BE ABSENT | 0 in Phase 1 scope; 2 in MCP files | n/a | **DEFERRED TO PHASE 8** |
| 9201766021430856008 | MUST BE ABSENT | No (historical audits only) | n/a | **PASS** |

## Validation

Typecheck PASS · build PASS · prerender + perf gates PASS · schema validation 0 issues · MCP fact consistency 75/75 · fact register 0 contradicted / 0 outdated. Two pre-existing route title/description test suites fail on the older title formula; unrelated to Phase 1 (details in `04-build-test-results.md`).

Rollback point: `da60c493f9fe283108e29fce6cf5225a5bfd9999` (see `06-rollback-point.md`).
