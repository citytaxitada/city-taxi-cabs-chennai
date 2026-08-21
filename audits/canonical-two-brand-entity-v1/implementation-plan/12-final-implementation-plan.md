# 12 · Final Implementation Plan

PLAN ONLY. Nothing in this document has been executed.

---

## 1 · Final architecture diagram

```text
BUSINESS
  one underlying business · OWNER-DECLARED · no published legal identifier (OI-1)
        |
        v
PRIMARY BRAND ................. City Cabs Chennai
        |
        v
PRIMARY DOMAIN ................ https://cabschennai.in        (self-canonical, no redirect)
        |
        v
ALTERNATE BRAND ............... City Taxi
        |
        v
SECONDARY DOMAIN .............. https://citytaxi.co.in        (self-canonical, no redirect)
        |
        v
GOOGLE PROFILES
   A · City Cabs Chennai · service-area · CID 13392160875195607514 · address hidden · 4.8 / 76
   B · City Taxi · Pazhavanthangal · CID 12627201769963955742 · address visible · 4.9 / 27
   C · City Taxi · Kannambakkam/Gummidipoondi · CID 5986832973508693242 · address visible · 5.0 / 47
        |
        v
LOCAL LOCATIONS
   Anna Nagar ... fleet/service-area origin, NOT a customer-facing storefront
   Pazhavanthangal ... staffed operating location
   Kannambakkam/Gummidipoondi ... staffed operating location
        |
        v
PUBLIC SEARCH / PUBLIC AI SEARCH
   generic + outstation + corridor intent -> City Cabs Chennai on cabschennai.in
   location intent -> City Taxi profile nearest the query
   relationship -> "two brands of one business", stated in prose and in markup on both domains
        |
        v
MCP AGENTS
   City Cabs Chennai · 18 read-only tools · public facts only · provenance-aware · UNCHANGED
```

## 2 · Channel separation

These four channels are governed separately and must never be treated as one mechanism.

| Channel | Authority | What this plan does |
| --- | --- | --- |
| Public Search | Google index of both domains | Clarifies entity and brand; adds no ranking claim |
| Public AI Search (AI Overviews / AI Mode / Gemini web) | Grounded retrieval over public sources | Improves the evidence quality it retrieves; guarantees nothing |
| Google Maps / GBP | The three profiles | Owner-side consistency checklist only; no automated action |
| MCP agents | The deployed endpoint | Unchanged; regression-verified only |

## 3 · Phase table

| Phase | Objective | Files | Systems | Dependencies | Risk | Validation | Rollback |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | Evidence freeze | `_freeze/*` | none | — | none | freeze readable | delete folder |
| 1 | Canonical identity model | `src/data/businessFacts.ts` | type system | 0 | LOW | tsgo, build, vitest | revert commit |
| 2 | Facts normalization | `businessFacts.ts`, `ratingConfig.ts`, `officialProfiles.ts`, `contentFreshness.ts` | display copy | 1, CF-06 | MEDIUM | VT-21, copy review | revert commit |
| 3 | City Cabs structured data (incl. Anna Nagar correction) | `gbpLocalBusiness.ts`, `entityGraph.ts`, `index.html`, templates, footer | sitewide JSON-LD | 2 | HIGH | VT-13/14/20/21 | revert + compare to freeze |
| 4 | City Taxi structured data | citytaxi.co.in | external site | 3, OI-2 gate | HIGH | VT-15 | restore snapshot |
| 5 | Cross-domain relationship | both domains | both | 3, 4 | LOW | VT-09, VT-24 | remove blocks |
| 6 | Google profile consistency | none (owner checklist) | GBP | 3, 4 | CRITICAL | VT-03/04/05 | owner restores from screenshots |
| 7 | Public AI retrieval re-test | `audits/ai-visibility-v3/` | measurement | 5, 6 + 14 days | LOW | VT-06/07/08/09 | n/a |
| 8 | MCP regression | none | MCP | 2 | MEDIUM | VT-10/11/12/18/19 | revert offending phase |

## 4 · Blocking inputs before execution

1. **CF-06 / GATE-3** — the exact CID and street address for Profile C (Kannambakkam/Gummidipoondi). Phase 3 cannot emit that location node without them.
2. **OI-2** — a successful write-path probe on `citytaxi.co.in`. Ownership is confirmed; the deployment mechanism is not.
3. **OI-1** — optional. If a shared GSTIN/CIN/Udyam exists, supplying it upgrades the relationship above OWNER-DECLARED. Without it, no legal claim is published.

## 5 · What must not change

MCP v2 and its 18 read-only tools · the provenance architecture · public/private separation · customer privacy · all three existing Google profiles (no merge, delete, rename, relocate, suspend) · the hidden state of Profile A's address · public discoverability of City Taxi · `cabschennai.in` as the primary identity · `citytaxi.co.in` as an independently indexed secondary identity · per-profile reputations kept separate · the retired 4.9 / 1264 figure kept out of every surface.

---

IMPLEMENTATION STATUS:
PLAN READY FOR HUMAN REVIEW

EXECUTION STATUS:
NOT EXECUTED

PRODUCTION CHANGES:
NONE

MCP CHANGES:
NONE

GBP CHANGES:
NONE

DOMAIN CHANGES:
NONE

SCHEMA CHANGES:
NONE

WEBSITE CHANGES:
NONE

STOP.
