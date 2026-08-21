# Phase 0 Preflight v1.1 — CID Correction, Identity Freeze, Write-Path Verification

Read-only preflight. No production, schema, MCP, GBP, domain or database change. The only output is a new artifact folder under `audits/`.

## What the pre-plan scan already established

A repository-wide scan for `cid=`, `ludocid=` and 16–20 digit identifiers was run before writing this plan.

- Exactly two business-looking CIDs exist in the repo today: `15051048667743216335` (59 occurrences) and `9201766021430856008` (audit files only).
- None of the three owner-confirmed CIDs (`13392160875195607514`, `12627201769963955742`, `5986832973508693242`) appear anywhere in the repository.
- The superseded CID `15051048667743216335` is present in **active configuration**, not only history: `index.html`, `src/data/businessFacts.ts`, `src/data/officialProfiles.ts`, `src/data/eeatFacts.ts`, `src/config/seoConfig.ts`, `src/config/ratingConfig.ts`, `src/lib/gbpLocalBusiness.ts`, `src/pages/About.tsx`, `src/lib/mcp/provenance.ts`, `supabase/functions/mcp/index.ts` (deployed MCP), and `scripts/audit-fact-register.mjs` (validation baseline).
- The remaining ~28 files are historical audit artifacts under `audits/`, which stay untouched and get marked HISTORICAL-EVIDENCE.
- `9201766021430856008` was recorded in the earlier blocker-resolution audit as the Pazhavanthangal profile; the owner now confirms `12627201769963955742` for that profile. It lives only in audit files, so it is classified SUPERSEDED / HISTORICAL, never propagated.
- The worktree is clean (no unrelated changes), so the hard-stop condition on unrelated worktree changes does not trigger.

This means the preflight will report ACTIVE CONFIGURATION CID CONFLICT = YES and CID CLEANUP REQUIRED = YES. Those cleanups belong to Phase 1–3, not to Phase 0.

## Work to perform in Phase 0

1. **Inventory** every CID occurrence with file, line, surrounding context, and which owner profile (if any) it claims to represent.
2. **Classify** each occurrence: VALID-CURRENT / SUPERSEDED / UNRELATED / UNKNOWN / HISTORICAL-EVIDENCE, applying the allowlist rule strictly.
3. **Cleanup matrix** per occurrence with treatment KEEP / REPLACE WITH CONFIRMED CID / REMOVE FROM ACTIVE CONFIG / MARK SUPERSEDED / LEAVE HISTORICAL / NOT ENOUGH EVIDENCE. Recorded only; nothing executed.
4. **City Cabs schema snapshot** — dump identity fields (`@id`, name, alternateName, brand, sameAs, hasMap, telephone, email, address, areaServed, CID refs, rating fields, branches) from `businessFacts.ts`, `officialProfiles.ts`, `entityGraph.ts`, `gbpLocalBusiness.ts`, `ratingConfig.ts`, `seoConfig.ts` and `index.html` JSON-LD, plus a prerendered page sample.
5. **City Taxi snapshot** — fetch `citytaxi.co.in` homepage/about/contact/airport/Sri City pages read-only and extract JSON-LD identity fields, phone, address, CID references.
6. **Write-path verification** — determine, without writing or deploying anything, whether a repository/build/deploy path to `citytaxi.co.in` exists in this environment. Given the site is external to this repo and no credentials or source location are present here, the expected verdict is NOT VERIFIED unless the owner supplies the hosting/source details.
7. **MCP snapshot** — read-only `tools/list` plus `get_business_profile`, `get_branch_locations`, `get_service_area`, `get_business_reputation` against the live endpoint; flag MCP ACTIVE-CONFIG CID CONFLICT if the obsolete CID is returned. MCP stays frozen.
8. **Approved-change inventory** — reconcile the correction against `implementation-plan/11-implementation-phases.csv` and `12-final-implementation-plan.md`, mapping each affected file to current CID, correct CID, phase, risk and validation. Note that the approved plan itself embeds the now-invalid CID and Profile B's old CID, so those plan documents need a correction pass in Phase 1.
9. **Rollback check** — record git revert points per active-config file and the MCP redeploy path.
10. **Checklist** — the 16 PASS/FAIL answers from Part 13.

## Deliverables

New folder `audits/canonical-two-brand-entity-v1/implementation-execution/phase-0-preflight-v1.1/`, no existing artifact overwritten:

`00-preflight-summary.md`, `01-worktree-status.txt`, `02-cid-inventory.csv`, `03-cid-classification.csv`, `04-cid-cleanup-matrix.csv`, `05-city-cabs-schema-snapshot.md`, `06-city-taxi-schema-snapshot.md`, `07-mcp-snapshot.md`, `08-write-path-verification.md`, `09-rollback-check.csv`, `10-approved-change-inventory.csv`, `11-preflight-checklist.csv`.

Note: the requested filename `06-city-taxI-schema-snapshot.md` contains a capital `I`; it will be written as `06-city-taxi-schema-snapshot.md` unless you want the literal spelling.

## Constraints carried through

No source file, schema emitter, MCP tool, GBP profile, domain or database is modified. No test file written to `citytaxi.co.in`. No deploy. Historical audit evidence is preserved and only annotated in the new artifacts, never edited in place. The retired `4.9 / 1264` figure is recorded as RETIRED, not deleted from history.

## Report

The run ends with the exact final report block requested (allowlist, obsolete CID, cleanup required, active-config conflict, phase/production/MCP/GBP/domain/schema/website status, write-path verdict, ready-for-Phase-1).
