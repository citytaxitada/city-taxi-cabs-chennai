# Phase 1 — CID / Identity Source Correction (Controlled Execution)

Replace the obsolete Google CID `15051048667743216335` in active configuration with the owner-confirmed City Cabs Chennai CID `13392160875195607514`. No schema redesign, no brand restructuring, no content rewriting, no deployment.

## Verified current state (scanned before this plan)

Obsolete CID `15051048667743216335` exists in 15 active-config occurrences across 10 files — 12 in Phase 1 scope, plus 3 in the frozen MCP files:

| File | Occurrences | Field |
|---|---|---|
| src/data/businessFacts.ts | 1 (L153) | sameAs |
| src/data/officialProfiles.ts | 1 (L36) | map profile url |
| src/data/eeatFacts.ts | 1 (L71) | googleBusinessProfile |
| src/config/seoConfig.ts | 1 (L25) | sameAs |
| src/config/ratingConfig.ts | 1 (L6) | docstring reference |
| src/pages/About.tsx | 1 (L111) | sameAs |
| scripts/audit-fact-register.mjs | 1 (L37) | validation baseline `cid` |
| src/lib/gbpLocalBusiness.ts | 1 (L18) | GBP_CID_URL |
| index.html | 4 (L247, L275, L361, L438) | sameAs x3 + hasMap |
| src/lib/mcp/provenance.ts, supabase/functions/mcp/index.ts | 3 | MCP identity — FROZEN |

Occurrence reconciliation: 1+1+1+1+1+1+1+1+4 = **12 Phase 1 occurrences**; MCP adds **3** (provenance.ts L46, mcp/index.ts L96 and L116) for a repo total of **15**. The post-change scan must show 0 of the 12 remaining and exactly 3 remaining in MCP files.

`9201766021430856008` appears only in historical audit files (zero active-config occurrences). All 12 in-scope occurrences represent the City Cabs Chennai Google entity — none are third-party or unknown identifiers, so all are valid replacements.

## Scope decision that needs your confirmation

The approved 8-phase plan assigned `index.html` and `src/lib/gbpLocalBusiness.ts` to Phase 3. But your Phase 1 integrity check requires the obsolete CID to be ABSENT from all active config. Those two files are active config and would still carry the obsolete CID after a strict Phase 1.

This plan therefore performs a **literal CID-string swap only** in those two files (same field, same structure, no schema/sameAs redesign — that stays in Phase 3). If you prefer strict phase boundaries, say so and the check will report STILL FOUND for index.html + gbpLocalBusiness.

MCP files (`src/lib/mcp/provenance.ts`, `supabase/functions/mcp/index.ts`) stay untouched and are recorded as DEFERRED TO PHASE 8 — the integrity table will report them explicitly as a known, approved exception.

## Changes to make

1. Replace `cid=15051048667743216335` with `cid=13392160875195607514` in the 8 in-scope source/config files plus index.html (4 spots) and gbpLocalBusiness.ts (1 spot). Identical URL shape, single-token change.
2. `scripts/audit-fact-register.mjs` baseline `cid` updated in the same pass so validation stays green.
3. Add the two City Taxi CIDs as **data only, not as City Cabs identity**: a new `googleProfiles` registry entry in `src/data/officialProfiles.ts` listing Profile B (`12627201769963955742`, Pazhavanthangal) and Profile C (`5986832973508693242`, Kannambakkam/Gummidipoondi) with `brand: "City Taxi"`, marked not-emitted-in-schema until Phase 3. This keeps the three profiles separate and satisfies the "confirmed CIDs present in correct locations" check without collapsing entities.
4. No change to Anna Nagar address handling (service-area correction is Phase 3). No change to ratings: 4.8/76 stays in `ratingConfig.ts`; per-profile 4.9/27 and 5.0/47 recorded in the new registry as profile metadata only. 4.9/1264 remains absent.
5. Plan-artifact correction: update CID values only in `audits/canonical-two-brand-entity-v1/implementation-plan/00-executive-plan.md`, `01-canonical-architecture.md`, `03-google-profile-architecture.csv`, `05-schema-architecture.csv`, `12-final-implementation-plan.md`. All other audit files (blocker-resolution, entity-brand-ai-audit-v1, fact-register-v1.0, mcp-policy-master-v1, phase-0 artifacts) left byte-identical.

## Validation

- `tsgo` typecheck + production build
- `bunx vitest run` (includes `src/lib/mcp/__tests__/mcp-v2.test.ts`)
- `node scripts/audit-fact-register.mjs`, `scripts/audit-schema-validation.mjs`, `scripts/audit-schema-rating-duplication.mjs`, `scripts/validate-prerender.mjs`
- Repo-wide re-scan (excluding `audits/`) for the two CID strings `15051048667743216335` and `9201766021430856008`
- Retired-rating scan targets the **review-count claim**, not the bare number: match only rating-context patterns such as `1264 review`, `1,264 review`, `reviewCount"?\s*[:=]\s*"?1,?264`, and `4.9` adjacent to `1,?264` — so unrelated occurrences of 1264 (IDs, prices, coordinates, hashes) are not false positives
- `git status` diff review to confirm no unrelated files touched

## Deliverables

New folder `audits/canonical-two-brand-entity-v1/implementation-execution/phase-1/` with:
`00-phase-1-summary.md`, `01-files-changed.csv`, `02-cid-before-after.csv`, `03-active-cid-scan.csv`, `04-build-test-results.md`, `05-plan-artifact-corrections.csv`, `06-rollback-point.md`. Phase 0 artifacts are not overwritten.

Execution stops after Phase 1 with the requested final report block. No MCP deploy, no GBP change, no domain change, no citytaxi.co.in write.
