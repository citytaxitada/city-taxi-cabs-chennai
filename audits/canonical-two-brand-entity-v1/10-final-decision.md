# 10 · Final Decision

Generated 2026-08-21 · DECISION AUDIT ONLY. No implementation instructions, no code, no schema/sameAs/CID/GBP/redirect/domain recommendations.

---

## Part 13 · Required canonical architecture (conceptual)

```text
                 ONE BUSINESS ENTITY
                 (legal name: NOT ESTABLISHED)
                          |
        +-----------------+------------------+
        |                                    |
  PRIMARY BRAND                       ALTERNATE BRAND
  City Cabs Chennai                   City Taxi
        |                                    |
  cabschennai.in                      citytaxi.co.in
  PRIMARY BUSINESS DOMAIN             SECONDARY BRAND DOMAIN
        |                                    |
  Google entity anchor                 recall + existing AI surfacing
  MCP canonical identity               (no redirect indicated)
  governed reputation baseline
```

| Slot | Concept |
| --- | --- |
| BUSINESS ENTITY | One entity, owner-declared. Legal name NOT ESTABLISHED. |
| PRIMARY BRAND | City Cabs Chennai |
| ALTERNATE BRAND | City Taxi |
| PRIMARY DOMAIN | cabschennai.in |
| SECONDARY DOMAIN | citytaxi.co.in — independently discoverable |
| GOOGLE ENTITY | One entity; primary name City Cabs Chennai; City Taxi understood as an alternate public name; one shared phone, category and service area |
| PUBLIC AI IDENTITY | "City Cabs Chennai (also known as City Taxi)" resolving to one business, one contact, one fact set |
| MCP IDENTITY | Remains City Cabs Chennai only today; conceptual future target is one business with City Taxi as a declared alternate brand, blocked on evidence |
| REPUTATION MODEL | One reputation dataset traceable to one verifiable source. Both current datasets remain untouched and unreconciled until the provenance of 4.9/1264 is established. |

## Part 6 · Name hierarchy

| Level | Value |
| --- | --- |
| LEGAL BUSINESS NAME | NOT ESTABLISHED |
| PRIMARY PUBLIC BUSINESS NAME | City Cabs Chennai |
| PRIMARY BRAND | City Cabs Chennai |
| ALTERNATE BRAND | City Taxi |
| WEBSITE NAME | cabschennai.in (primary), citytaxi.co.in (secondary brand) |
| SERVICE BRAND | City Cabs Outstation (existing `alternateName`, service-line label only) |
| LOCAL SEARCH NAME | City Cabs Chennai — subject to what CID 15051048667743216335 actually carries (NOT VERIFIED) |

## Part 14 · What must remain separate

1. **MCP identity and Google ranking.** MCP is an agent-facing provenance channel; it is not a ranking or indexing asset and must never be evaluated as one.
2. **Public web citation and MCP attribution.** The ten Gemini observations were made with MCP disconnected; the two channels are not comparable and must not be pooled.
3. **Google Maps entity and website domain.** A CID reference on a website is a claim, not proof of what the listing holds.
4. **Public brand name and legal entity.** "City Cabs Chennai" is a public and repo-declared name; no registration identifier supports it as a legal entity.
5. **The two reputation datasets.** 4.9/1264 and 4.8/76 must not be merged, averaged or presented as one until proven to describe the same Google entity.

## Part 15 · Decision matrix

| Decision Area | City Taxi | City Cabs Chennai | Recommended | Evidence | Confidence |
|---|---|---|---|---|---|
| Primary brand | Recall + 4/10 AI surfacing | CID claim, governance, provenance, depth | **City Cabs Chennai** | 01-brand-role-matrix.csv (14/18) | MEDIUM-HIGH |
| Alternate brand | Older public name | Newer name | **City Taxi** | CE-20, CE-17 | MEDIUM-HIGH |
| Primary domain | citytaxi.co.in | cabschennai.in | **cabschennai.in** | CE-08, CE-24 | HIGH |
| Secondary domain | citytaxi.co.in | — | **citytaxi.co.in, kept discoverable** | CE-20, 02-domain-role-matrix.csv | MEDIUM-HIGH |
| Google-facing business name | City Taxi | City Cabs Chennai | **City Cabs Chennai** (pending what the CID carries) | CE-08, CE-10 | LOW-MEDIUM |
| AI-facing identity | Currently favoured | Currently invisible | **City Cabs Chennai (also known as City Taxi)** | CE-20, CE-21 | MEDIUM |
| MCP-facing identity | Absent | Canonical | **City Cabs Chennai (unchanged)** | CE-24, 05-mcp-identity-target.csv | HIGH |
| Customer-facing identity | Shared phone | Shared phone + booking system | **Either name, one contact and one booking path** | CE-02 | HIGH |
| Reputation identity | 4.9 / 1264, no provenance | 4.8 / 76, sourced | **4.8 / 76 as the governed baseline; the other unresolved, untouched** | CE-12, CE-13 | HIGH |

## Part 16 · Direct answers

1. **One business with two brands?** Yes — as an owner-declared relationship, and it is the lower-risk model on 11 of 12 risk dimensions. It is not currently represented that way anywhere machine-readable.
2. **Primary brand?** City Cabs Chennai.
3. **Secondary / alternate brand?** City Taxi.
4. **Primary domain?** cabschennai.in.
5. **Secondary brand domain?** citytaxi.co.in — kept independently discoverable; no redirect indicated.
6. **Should MCP continue identifying as City Cabs Chennai?** Yes. Option A remains appropriate today; Option B is the future target and is blocked on evidence.
7. **Should public AI identity establish City Taxi as an alternate brand?** Yes conceptually — that is the target end state. It cannot be acted on until the Google listing contents and the rating provenance are known.
8. **Is the Google entity relationship sufficiently clear?** No. **UNCLEAR.** One CID claimed by one domain; the listing itself unreadable; a second listing neither confirmed nor excluded.
9. **Is 4.9/1264 vs 4.8/76 an unresolved entity signal?** Yes. It is the single highest-severity signal in the audit and is treated as an identity signal, not a data-quality nit.
10. **Is 0/10 consistent with entity/citation fragmentation?** Consistent with, not proof of. City Cabs publishes the deeper corridor content yet received zero citations while the sibling brand received four — a pattern consistent with fragmentation (dominant factors: entity identity and citation availability). Causation is not claimed from ten observations on one platform.
11. **Evidence still missing?** Five blocking items: what CID 15051048667743216335 actually carries; whether a second City Taxi listing exists; the provenance of 4.9/1264; the operating address of record; whether citytaxi.co.in is editable by the owner. Plus: any legal identifier binding the brands, and whether the citation preference holds across a wider prompt set.
12. **What must not change until then?** No CID/Place ID references, no GBP merge or split, no address value anywhere, no rating value on either domain, no sameAs or brand/parentOrganization declarations, no redirects between the domains, no MCP identity change, no phone change.

## Part 17 · Final verdict

| Field | Verdict |
| --- | --- |
| ENTITY MODEL | **ONE ENTITY / PRIMARY + ALTERNATE** |
| PRIMARY BRAND | City Cabs Chennai |
| ALTERNATE BRAND | City Taxi |
| PRIMARY DOMAIN | cabschennai.in |
| SECONDARY DOMAIN | citytaxi.co.in |
| GOOGLE ENTITY RELATIONSHIP | **UNCLEAR** |
| PUBLIC AI IDENTITY | **CONFLICTING** |
| MCP IDENTITY | **APPROPRIATE — NEEDS FUTURE REVIEW** |
| PUBLIC AI CITATION RISK | **HIGH** |
| REPUTATION CONFLICT RISK | **CRITICAL** |
| IMPLEMENTATION READINESS | **DO NOT IMPLEMENT YET — NEEDS MORE EVIDENCE** |

---

NO PRODUCTION CHANGES MADE.
NO SCHEMA CHANGES MADE.
NO MCP CHANGES MADE.
NO GOOGLE PROFILE CHANGES MADE.
NO DOMAIN OR REDIRECT CHANGES MADE.
NO REPUTATION VALUES CHANGED.

STOP.
