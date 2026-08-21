# 00 · Entity Identity + Public-Web Fact Conflict + AI Attribution Audit v1.0

Generated 2026-08-21 · **AUDIT ONLY — NO PRODUCTION CHANGES**

## Scope

Read-only forensic comparison of two public-facing brands the owner has declared to be one business:

| Brand | Domain |
| --- | --- |
| City Cabs Chennai | https://cabschennai.in/ |
| City Taxi | https://citytaxi.co.in/ |

## Method and evidence classes

| Class | What was used |
| --- | --- |
| FIRST-PARTY WEBSITE | Live HTTP fetches of both domains (home, contact, about; redirect probes on `/airport-taxi`, `/tariff`, `/services`) and repo sources of truth (`src/data/businessFacts.ts`, `officialProfiles.ts`, `index.html` graph as rendered live) |
| MCP | Read-only `tools/call` probes of the deployed City Cabs MCP (`get_business_info`, `get_airport_terminals`) |
| AI OBSERVATION | The ten user-supplied public Gemini results (AP-01, 04, 06, 08, 09, 10, 11, 12, 13, 28). Not re-run. |
| OWNER-PROVIDED | "City Taxi and City Cabs Chennai are two brands/public names of the same business." |
| GOOGLE MAPS / GBP | Only publicly observable signals. GBP internals were not accessed. |
| NOT ESTABLISHED | Used wherever evidence is absent rather than inferred |

## Headline verdicts

| Question | Verdict |
| --- | --- |
| Owner-declared relationship | ONE BUSINESS, TWO BRANDS (OWNER-PROVIDED, accepted as such only) |
| Machine-readable relationship on the public web | **ABSENT** — neither domain declares the other in schema; zero mutual hyperlinks between the two domains |
| Google entity picture | **UNCLEAR** — one CID is referenced by cabschennai.in only; citytaxi.co.in publishes stub `https://maps.google.com/` with no CID |
| Two-brand model consistency | **PARTIALLY CONSISTENT** — strong shared phone/social/service-area overlap, but conflicting address, conflicting ratings and no declared relationship |
| MCP vs public web | MCP is strictly the more conservative source; citytaxi.co.in carries stronger unverified claims |
| Primary problem class (Part 12) | **G. Combination** — dominated by B (entity identity) and D (citation availability) |

## Artifacts

`01-domain-identity.csv`, `02-shared-signals.csv`, `03-google-entity-signals.csv`, `04-schema-comparison.csv`, `05-public-fact-conflicts.csv`, `06-mcp-vs-public-web.csv`, `07-gemini-attribution-analysis.csv`, `08-two-brand-model.csv`, `09-evidence-register.csv`, `10-final-findings.md`.

No remediation is proposed in any artifact. Findings are stated as FINDING / EVIDENCE / CONFIDENCE / RISK / QUESTION TO RESOLVE.
