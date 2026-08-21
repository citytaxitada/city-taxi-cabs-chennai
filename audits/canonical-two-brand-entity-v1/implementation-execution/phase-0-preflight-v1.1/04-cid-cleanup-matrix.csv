# 04 · CID Cleanup Decision Matrix

Treatment values: KEEP / REPLACE WITH CONFIRMED CID / REMOVE FROM ACTIVE CONFIG / MARK SUPERSEDED / LEAVE HISTORICAL / NOT ENOUGH EVIDENCE.

"REMOVE/REPLACE FROM ACTIVE CONFIG" is a *decision for later phases*. Nothing was removed in Phase 0.

## Superseded CID 15051048667743216335 — ACTIVE CONFIG (must change)

| CID | Where Found | Profile | Classification | Active Config? | Historical? | Required Treatment |
| --- | --- | --- | --- | --- | --- | --- |
| 15051048667743216335 | src/data/businessFacts.ts | A (City Cabs Chennai) | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1) |
| 15051048667743216335 | src/data/officialProfiles.ts | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1) |
| 15051048667743216335 | src/data/eeatFacts.ts | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1) |
| 15051048667743216335 | src/config/seoConfig.ts | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1/3) |
| 15051048667743216335 | src/config/ratingConfig.ts | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1) |
| 15051048667743216335 | src/lib/gbpLocalBusiness.ts (GBP_CID_URL) | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 3) |
| 15051048667743216335 | src/pages/About.tsx | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1) |
| 15051048667743216335 | index.html (sameAs x2 + hasMap x1) | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 3) |
| 15051048667743216335 | src/lib/mcp/provenance.ts | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1/8) |
| 15051048667743216335 | supabase/functions/mcp/index.ts | A | SUPERSEDED | YES | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 8, MCP redeploy) |
| 15051048667743216335 | scripts/audit-fact-register.mjs | A | SUPERSEDED | YES (validation baseline) | no | REPLACE WITH CONFIRMED CID 13392160875195607514 (Phase 1) |

## Superseded CID 15051048667743216335 + Profile B old CID 9201766021430856008 — HISTORICAL (leave in place)

| CID | Where Found | Profile | Classification | Active Config? | Historical? | Required Treatment |
| --- | --- | --- | --- | --- | --- | --- |
| 15051048667743216335 | audits/** (53 occurrences) | A (asserted) | SUPERSEDED (business identity) / HISTORICAL-EVIDENCE | no | YES | LEAVE HISTORICAL, MARK SUPERSEDED in annotations; do not delete |
| 9201766021430856008 | audits/canonical-two-brand-entity-v1/** (9 occurrences) | B (City Taxi Pazhavanthangal, old) | SUPERSEDED / HISTORICAL-EVIDENCE | no | YES | LEAVE HISTORICAL, MARK SUPERSEDED; never propagate |

## Confirmed CIDs 13392160875195607514 / 12627201769963955742 / 5986832973508693242

| CID | Where Found | Profile | Classification | Active Config? | Historical? | Required Treatment |
| --- | --- | --- | --- | --- | --- | --- |
| 13392160875195607514 | (none today) | A | VALID-CURRENT | target | no | KEEP — introduce as the Profile A CID from Phase 1 |
| 12627201769963955742 | (none today) | B | VALID-CURRENT | target | no | KEEP — introduce as the Profile B CID from Phase 1 |
| 5986832973508693242 | (none today) | C | VALID-CURRENT | target | no | KEEP — introduce as the Profile C CID from Phase 1 |

## Notes

- `!PHONE_NUMBER!` literal placeholder observed in `citytaxi.co.in` LocalBusiness schema. Ownership of that site is confirmed by the owner but the value is a template placeholder, not a resolved CID — out of scope for CID cleanup, flagged for the Phase 4 write-path pass.
- The approved implementation-plan documents themselves embed the now-invalid CID and Profile B's old CID. They are historical planning evidence; the *operative* plan needs a CID correction pass in Phase 1 before execution.
- No UNRELATED or UNKNOWN CID was found being used as City Cabs/City Taxi.
