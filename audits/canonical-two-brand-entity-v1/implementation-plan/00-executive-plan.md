# 00 · Executive Plan — Canonical Two-Brand / Multi-Location Entity v1.0

Generated 2026-08-21 · **PLAN ONLY. NOT EXECUTED.**

No file in `src/`, `public/`, `index.html`, `supabase/functions/`, no MCP tool, no Google profile, no domain and no reputation value was modified while producing this plan. The only writes are the twelve documents in this folder.

---

## 1 · What changed since the blocker-resolution audit

`audits/canonical-two-brand-entity-v1/blocker-resolution/10-implementation-gate.csv` closed at **NOT READY — DO NOT IMPLEMENT** on five blockers. The owner has now supplied authoritative answers to four of them, and confirmed control of the second domain. Planning is therefore unblocked; **execution is not**.

| Blocker (v1) | Prior status | Owner-confirmed state | Planning effect |
| --- | --- | --- | --- |
| 1 · What CID 13392160875195607514 carries | PARTIALLY RESOLVED | Profile A = City Cabs Chennai, **service-area business**, Anna Nagar address deliberately hidden, fleet still originates from that area | Resolved for planning |
| 2 · Whether a second City Taxi listing exists | RESOLVED (one found) | **Two** City Taxi profiles exist — Pazhavanthangal and Kannambakkam/Gummidipoondi. Both staffed, both legitimate | Superseded — three profiles total |
| 3 · Provenance of 4.9 / 1264 | PARTIALLY RESOLVED | **Retired.** Real per-profile figures: 4.8/76, 4.9/27, 5.0/47 | Resolved; conflict downgraded from CRITICAL |
| 4 · Operating address of record | UNRESOLVED | There is no single operating address. Anna Nagar = historical office + service-area origin; Pazhavanthangal and Kannambakkam = current staffed locations | Resolved as a *multi-location* model, not a conflict |
| 5 · `citytaxi.co.in` editability | NOT TESTABLE | **Owner has control** of the site, its content and its schema | Business/control fact RESOLVED. Technical write-path verification still a Phase 4 gate |
| 6 · Shared legal identifier | HIGH (context) | Not supplied | **Still open.** Relationship remains OWNER-DECLARED |

### Remaining open items (carried, not assumed)

- **OI-1 — No shared legal identifier.** Without a GSTIN/CIN/Udyam common to both brands, the one-business relationship cannot be raised above `OWNER-DECLARED`. No `legalName`, `identifier` or `parentOrganization` claim may assert a registered entity.
- **OI-2 — `citytaxi.co.in` technical write path unverified.** Ownership is confirmed; the deployment mechanism (PHP stack behind Cloudflare, `PHPSESSID`, no CMS generator fingerprint) is not. Phase 4 opens with a write-path probe on a harmless element before any schema edit.

---

## 2 · Confirmed model this plan implements

```text
                    ONE BUSINESS (owner-declared; no legal identifier published)
                                    |
        +---------------------------+---------------------------+
        |                                                       |
  PRIMARY BRAND                                          ALTERNATE BRAND
  City Cabs Chennai                                      City Taxi
  cabschennai.in  (primary domain)                       citytaxi.co.in (secondary domain)
        |                                                       |
  Profile A                                        +------------+------------+
  Google service-area business                     |                         |
  CID 13392160875195607514                    Profile B                 Profile C
  Anna Nagar origin, address hidden           Pazhavanthangal           Kannambakkam / Gummidipoondi
  4.8 / 76                                    CID 12627201769963955742   CID 5986832973508693242
                                              staffed location          staffed location
                                              4.9 / 27                  5.0 / 47
```

MCP identity stays **City Cabs Chennai**, 18 read-only tools, unchanged.

---

## 3 · Scope

**In scope (as documented proposals only):** the canonical identity model in `src/data/businessFacts.ts`; multi-location structured data on `cabschennai.in`; brand-relationship expression across the two domains; per-location reputation handling; the conflict register; the validation matrix; the phase/rollback plan.

**Explicitly out of scope:** any GBP action (merge, split, rename, relocate, un-hide an address); any redirect between the domains; any MCP tool, schema or identity change; any change to booking, CRM, payments, admin or customer data; any content duplication between the two sites.

---

## 4 · Two corrections applied to the earlier draft

1. **`citytaxi.co.in` control is resolved.** It is classified as `OWNER-DECLARED — CONTROL CONFIRMED` at the business level, with a separate `NOT VERIFIED` technical gate inside Phase 4. It is no longer treated as an ownership unknown.
2. **Anna Nagar must not be published as a current customer-facing location.** `src/lib/gbpLocalBusiness.ts` currently emits the full Anna Nagar `streetAddress` on every airport page while Google deliberately hides it on Profile A. Publishing a hidden historical address as a staffed storefront is a live NAP conflict. Phase 3 resolves it by presenting Profile A as a service-area business (`areaServed` + locality-level address, no street-level storefront claim), and Phase 6 checks the result against what Google actually shows.

---

## 5 · Gates

- Phase 0 must complete (evidence freeze) before any later phase.
- Phase 4 is gated on OI-2.
- No phase may proceed without its rollback point recorded in `10-risk-and-rollback.csv`.
- Phase 8 (MCP regression: 75/75 fact consistency, 36/36 tests, 18 tools) is a **hard gate** — any deviation reverts the preceding phase.

---

IMPLEMENTATION STATUS: **PLAN READY FOR HUMAN REVIEW**
EXECUTION STATUS: **NOT EXECUTED**
PRODUCTION CHANGES: NONE · MCP CHANGES: NONE · GBP CHANGES: NONE · DOMAIN CHANGES: NONE · SCHEMA CHANGES: NONE · WEBSITE CHANGES: NONE
