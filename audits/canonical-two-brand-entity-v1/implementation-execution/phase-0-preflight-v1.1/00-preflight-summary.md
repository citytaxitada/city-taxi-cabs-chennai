# 00 · Phase 0 Preflight Summary — v1.1 (CID Correction + Identity Freeze + Write-Path)

Read-only preflight. No production, schema, MCP, GBP, domain, DNS, redirect, content, pricing or database change was made. All artifacts below were written to this folder only.

## Confirmed model (owner-supplied, 2026-08-21)

One underlying business, two brands. Three current Google profiles:

| Profile | Name | CID | Location model | Reputation |
| --- | --- | --- | --- | --- |
| A | City Cabs Chennai | 13392160875195607514 | Service-area, Anna Nagar historical/fleet-origin, address hidden | 4.8 / 76 |
| B | City Taxi | 12627201769963955742 | Pazhavanthangal, active staffed location | 4.9 / 27 |
| C | City Taxi | 5986832973508693242 | Kannambakkam/Gummidipoondi, active staffed location | 5.0 / 47 |

Current valid CID allowlist: 13392160875195607514 · 12627201769963955742 · 5986832973508693242

## Key findings

1. **The previous CID is in ACTIVE configuration, not just history.** `15051048667743216335` appears in 11 active files (15 occurrences): `index.html`, `src/data/businessFacts.ts`, `src/data/officialProfiles.ts`, `src/data/eeatFacts.ts`, `src/config/seoConfig.ts`, `src/config/ratingConfig.ts`, `src/lib/gbpLocalBusiness.ts`, `src/pages/About.tsx`, `src/lib/mcp/provenance.ts`, `supabase/functions/mcp/index.ts` (deployed MCP), and `scripts/audit-fact-register.mjs` (validation baseline). It must be replaced with `13392160875195607514` in Phase 1–3.
2. **None of the three confirmed CIDs exist anywhere in the repository today** — the site, schema, MCP and validation baselines all still point at the superseded CID.
3. **Profile B's old CID `9201766021430856008`** (from the blocker-resolution audit) appears only in historical audit files and is superseded by `12627201769963955742`. It is never propagated.
4. **MCP ACTIVE-CONFIG CID CONFLICT = YES.** The live MCP returns `get_business_reputation` bound to `https://maps.google.com/?cid=15051048667743216335`. MCP stays frozen in Phase 0.
5. **City Taxi snapshot:** `citytaxi.co.in` serves a Cloudflare-fronted PHP application, redirects non-www → www, publishes LocalBusiness + Service + WebSite + FAQPage JSON-LD branded "City Taxi" with a Pazhavanthangal address, `!PHONE_NUMBER!` placeholder in schema, and **no CID references** in the fetched pages. Same phone `+918428297982` as City Cabs.
6. **Write path for citytaxi.co.in is NOT VERIFIED** from this environment — no repo, build tooling, publishing mechanism, or credentials exist here for it (see 08).
7. **Worktree:** clean aside from this new artifact folder. No unrelated changes.

## Classification totals

- 68 CID occurrences inventoried (superseded CID 15051048667743216335 + Profile B old CID 9201766021430856008).
- 15 occurrences in ACTIVE configuration → MUST BE REPLACED (Phase 1–3).
- 53 occurrences in historical audit files → LEAVE HISTORICAL, MARK SUPERSEDED where they assert business identity.
- 0 occurrences of the three confirmed CIDs.

## Hard-stop condition check

None of the Phase-14 hard stops trigger: the worktree is clean; the active config CID is classifiable (SUPERSEDED, owner-identified); no unrelated CID is used as City Cabs/City Taxi; the owner-confirmed allowlist is the sole current authority. Phase 4 (City Taxi schema) remains gated on a verified write path.

## Phase 0 verdict

CURRENT CID ALLOWLIST: 13392160875195607514 · 12627201769963955742 · 5986832973508693242
OBSOLETE/INVALID CID: 15051048667743216335
CID CLEANUP REQUIRED: YES
ACTIVE CONFIGURATION CID CONFLICT: YES
PHASE 0: COMPLETED
PRODUCTION CHANGES: NONE
MCP CHANGES: NONE
GBP CHANGES: NONE
DOMAIN CHANGES: NONE
SCHEMA CHANGES: NONE
WEBSITE CHANGES: NONE
WRITE-PATH: NOT VERIFIED
READY FOR PHASE 1: YES (conditional — see 11-preflight-checklist.csv for open items)
STOP.
