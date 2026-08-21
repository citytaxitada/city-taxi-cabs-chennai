# Canonical Two-Brand / Multi-Location Entity Implementation Plan v1.0

Planning deliverable only. This run produces **documents**, not code. Nothing in `src/`, `public/`, `index.html`, MCP, schema, Google profiles or domains is touched.

## New confirmed facts that change the previous audit

The earlier blocker-resolution audit ended at NOT READY because four facts were unknown. The owner has now supplied them, which unblocks planning (not execution):

- Three legitimate Google profiles, not a duplicate problem: City Cabs Chennai (service-area, Anna Nagar address hidden), City Taxi Pazhavanthangal (staffed), City Taxi Kannambakkam/Gummidipoondi (staffed).
- Reputation is per-profile: 4.8/76, 4.9/27, 5.0/47. The previously surfaced **4.9 / 1264 is retired** and must not appear anywhere.
- Anna Nagar is historical office, retained as a service-area origin — not a storefront.
- One business, two brands, owner-declared.

Two things stay unresolved and the plan will carry them as open items rather than assume them: whether `citytaxi.co.in` is owner-editable, and whether any shared legal identifier (GSTIN/CIN/Udyam) exists to raise the relationship above OWNER-DECLARED.

## What gets written

Twelve artifacts under `audits/canonical-two-brand-entity-v1/implementation-plan/`:


| File                                 | Contents                                                                                                                                                                      |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `00-executive-plan.md`               | Confirmed model, what changed since the blocker audit, scope, gates                                                                                                           |
| `01-canonical-architecture.md`       | Entity / brand / domain / profile / location / MCP layers kept distinct, with the required diagram                                                                            |
| `02-business-facts-matrix.csv`       | Per fact: master source, City Cabs presentation, City Taxi presentation, Google presentation, MCP presentation                                                                |
| `03-google-profile-architecture.csv` | Per profile A/B/C: role, location model, website, brand, service area, address visibility, relationship                                                                       |
| `04-domain-brand-architecture.csv`   | Domain roles, no-redirect position, duplicate-content boundaries                                                                                                              |
| `05-schema-architecture.csv`         | Per node (Organization, LocalBusiness x3, TaxiService, Service, Brand, WebSite) the properties to emit, each tagged GOOGLE-SUPPORTED / SCHEMA.ORG / BEST-PRACTICE / INFERENCE |
| `06-ai-identity-architecture.csv`    | Query class → desired entity, brand, domain, profile                                                                                                                          |
| `07-mcp-identity-architecture.csv`   | Confirms MCP stays City Cabs Chennai, 18 read-only tools, unchanged; exposure allow/deny list                                                                                 |
| `08-conflict-resolution-plan.csv`    | Each conflicting signal: current state, desired state, action type, risk                                                                                                      |
| `09-validation-matrix.csv`           | Tests across Search, Maps, AI Overview, AI Mode, Gemini web, Gemini MCP, brand and local queries                                                                              |
| `10-risk-and-rollback.csv`           | Per change: backup point, rollback condition, validation test                                                                                                                 |
| `11-implementation-phases.csv`       | Phases 0–8 with files, systems, dependencies, rollback, tests, success criteria                                                                                               |
| `12-final-implementation-plan.md`    | Consolidated plan + the required final gate block                                                                                                                             |


## Current-state inventory the plan is built on

Read-only inspection of: `src/data/businessFacts.ts`, `src/data/officialProfiles.ts`, `src/lib/entityGraph.ts`, `src/lib/gbpLocalBusiness.ts`, `index.html` JSON-LD, `src/config/ratingConfig.ts`, `src/config/seoConfig.ts`, footer/header/contact/about/airport/route templates, the 18 MCP tools under `src/lib/mcp/tools/`, and a fresh fetch of `citytaxi.co.in`. Previously recorded evidence (CIDs, NAP, rating split, `!PHONE_NUMBER!` token, sameAs stub) is reused, not re-derived.

Known state that the plan must reconcile:

- `businessFacts.legalName` and `brandName` are both "City Cabs Chennai"; no `alternateName`, `brand` or `parentOrganization` expresses City Taxi.
- `businessFacts.sameAs` already contains `citytaxi.co.in`, the CID URL, and social handles that are branded City Taxi (`facebook.com/www.citytaxi.co.in`, `linkedin.com/in/city-taxi-…`).
- `businessFacts.branches` lists only Anna Nagar HQ + a Sri City operations entry; neither Pazhavanthangal nor Kannambakkam exists in the registry.
- `gbpLocalBusiness.ts` hardcodes one CID and one address, applied to every airport page.
- Anna Nagar street address is published in schema while Google hides it — a divergence to decide on explicitly.

## Proposed phasing (documented, not run)

- **Phase 0** Evidence freeze — snapshot current schema output and MCP responses.
- **Phase 1** Canonical identity model — extend `businessFacts.ts` with entity/brand/location layers.
- **Phase 2** Facts normalization — three locations, three per-profile reputations, retire 4.9/1264.
- **Phase 3** City Cabs structured data — Organization with `alternateName`/`brand`, one LocalBusiness per profile with its own `@id` and `hasMap` CID.
- **Phase 4** City Taxi structured data — conditional on editability; otherwise recorded as blocked.
- **Phase 5** Cross-domain brand relationship — reciprocal `sameAs`/brand statements, no redirects, no duplicate content.
- **Phase 6** Google-facing consistency — owner-side checklist only, no automated GBP action.
- **Phase 7** Public AI retrieval re-test.
- **Phase 8** MCP regression — 75/75 fact consistency, 36/36 tests, 18 tools unchanged.

## Hard constraints carried into every artifact

No merging or averaging of ratings; no profile merge/rename/relocate; no redirect between domains; no MCP change; no invented legal identifiers; Anna Nagar not converted to a storefront; private booking/CRM/customer data never enters MCP or schema.

The final document ends with the required gate block: PLAN READY FOR HUMAN REVIEW / NOT EXECUTED / no production, MCP, GBP, domain, schema or website changes.

Yes — **this planning document is strong enough to approve**, with **two small corrections before approval**.

### 1. `citytaxi.co.in` editability is no longer an owner-level unknown

You already confirmed:

> **You control** `citytaxi.co.in` **and can change its website/schema/content.**

So the plan should distinguish:

**Business/control fact:** RESOLVED — owner has control.

**Technical implementation verification:** still required in Phase 4 before editing.

That is a much better classification than leaving ownership itself as unresolved.

### 2. Anna Nagar schema needs special care

The plan correctly notices that `gbpLocalBusiness.ts` currently hardcodes the Anna Nagar address across airport pages while the Google profile hides that address.

Given your confirmed structure:

**Anna Nagar = historical office/service-area origin, not current staffed storefront**

the implementation plan should **not automatically publish Anna Nagar as though it were a current customer-facing physical location**.

That is exactly the kind of conflict the Phase 3/6 work should resolve carefully.