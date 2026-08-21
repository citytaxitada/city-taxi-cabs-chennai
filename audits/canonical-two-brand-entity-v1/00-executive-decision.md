# 00 · Canonical Two-Brand Entity Strategy Audit v1.0

Generated 2026-08-21 · **DECISION AUDIT ONLY — NO IMPLEMENTATION**

## Scope

Determine the safest canonical public identity architecture for one owner-declared business operating two public-facing brands:

| Brand | Domain |
| --- | --- |
| City Taxi | https://citytaxi.co.in/ |
| City Cabs Chennai | https://cabschennai.in/ |

No production system, schema, MCP, GBP, domain, redirect, phone, address or reputation value was modified, and no remediation instruction is issued anywhere in this audit.

## Evidence classes used

| Class | Meaning |
| --- | --- |
| OWNER-DECLARED | "City Taxi and City Cabs Chennai are two brands of the same business." Accepted as an owner statement only. |
| FIRST-PARTY WEBSITE | Live pages and repo sources of truth (`businessFacts.ts`, `officialProfiles.ts`, rendered JSON-LD) |
| GOOGLE / GBP / MAPS | Publicly observable Maps signals only. GBP internals **NOT AVAILABLE**. |
| MCP | `audits/mcp-v2/`, `audits/mcp-policy-master-v1/`, deployed MCP v2.0.0 (18 read-only tools) |
| AI OBSERVATION | Ten user-supplied public Gemini results; not re-run |
| THIRD-PARTY | Aggregators observed in AI answers (Savaari, MakeMyTrip) |
| NOT ESTABLISHED | Evidence absent — never inferred |

## Current entity state (Part 2 consolidation)

| Dimension | City Taxi | City Cabs Chennai | Class |
| --- | --- | --- | --- |
| Public name | City Taxi | City Cabs Chennai (`alternateName`: City Cabs Outstation) | FIRST-PARTY WEBSITE |
| Legal name | NOT ESTABLISHED | `legalName: "City Cabs Chennai"` declared in repo; no registration identifier published | FIRST-PARTY WEBSITE / NOT ESTABLISHED |
| Address | Pazhavanthangal 600061 | Anna Nagar West Extension 600101 | FIRST-PARTY WEBSITE (CONFLICTING) |
| Phone | +91 84282 97982 (schema field is the literal token `!PHONE_NUMBER!`) | +91 84282 97982 | FIRST-PARTY WEBSITE (MATCH) |
| Email | citytaxiada@gmail.com | booking@cabschennai.in | FIRST-PARTY WEBSITE (CONFLICTING) |
| Google entity claim | bare `https://maps.google.com/` stub, no CID | CID 15051048667743216335 | FIRST-PARTY WEBSITE |
| Structured data | basic LocalBusiness nodes, template token, `aggregateRating` 4.9/1264 | governed graph, `@id` canonical, 4.8/76 register | FIRST-PARTY WEBSITE |
| Declared relationship | none | none live (repo labels citytaxi.co.in a sister brand; not rendered in live `sameAs`) | FIRST-PARTY WEBSITE |
| MCP representation | absent | canonical identity, provenance-bearing | MCP |
| Public Gemini surfacing | 4 of 10 observed prompts | 0 of 10 cited | AI OBSERVATION |

## Headline decision

| Item | Decision |
| --- | --- |
| Entity model | **MODEL B — ONE ENTITY / PRIMARY BRAND + ALTERNATE BRAND** |
| Primary brand | **City Cabs Chennai** (governance, provenance, sole CID claim, governed reputation register) |
| Alternate brand | **City Taxi** (older public recall, live AI surfacing) |
| Primary domain | cabschennai.in |
| Secondary brand domain | citytaxi.co.in — remains independently discoverable; no redirect indicated |
| Google entity relationship | **UNCLEAR** |
| Public AI identity | **CONFLICTING** |
| MCP identity | **APPROPRIATE — needs future review** if the alternate brand is ever formally declared |
| Public AI citation risk | **HIGH** |
| Reputation conflict risk | **CRITICAL** |
| Implementation readiness | **DO NOT IMPLEMENT YET — NEEDS MORE EVIDENCE** |

Rationale for choosing City Cabs Chennai as primary despite City Taxi's better observed AI surfacing: the brief requires the best canonical identity, not the best short-term visibility. City Cabs Chennai is the only brand with a claimed Google CID, a governed fact register with provenance, a machine-readable entity graph, an MCP interface, a controlled reputation baseline and a maintainable content estate. City Taxi's advantage is recall and incumbency, which an alternate-brand role preserves without inheriting its unverifiable rating claim or its broken structured data.

## Artifacts

`01-brand-role-matrix.csv`, `02-domain-role-matrix.csv`, `03-google-entity-target.csv`, `04-ai-identity-target.csv`, `05-mcp-identity-target.csv`, `06-reputation-conflict.csv`, `07-risk-matrix.csv`, `08-evidence-register.csv`, `09-implementation-readiness.csv`, `10-final-decision.md`.
