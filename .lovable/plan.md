# Entity Identity + Public-Web Fact Conflict + AI Attribution Audit v1.0

Audit only. No production files, schema, MCP, GBP or content will be touched. The only writes are new markdown/CSV files under `audits/entity-brand-ai-audit-v1/`.

## Confirmed before planning

- `https://citytaxi.co.in/` responds 200 (~57 KB) and carries 8 JSON-LD blocks — a live, machine-readable comparison target.
- Its page exposes `+91 84282 97982`, the same number recorded in `src/data/businessFacts.ts` for City Cabs Chennai.
- The City Cabs codebase already references citytaxi.co.in in 13+ files, including `businessFacts.sameAs`, `officialProfiles.ts` (labelled "Sister brand — same operator") and `Footer.tsx`.
- A prior audit (`audits/fact-register-v1.0/05-entity-consistency.md`) already flagged `https://www.citytaxi.co.in` in Footer.tsx and "City Taxi" in `seoConfig.ts` as name/URL conflicts — these become inputs, not new findings.

## Method

1. **Evidence capture (read-only).** Fetch both homepages plus about/contact/tariff/airport pages where they exist; extract NAP, footer identity, social links, Maps/CID links, copyright strings, and every JSON-LD node. For City Cabs, read from `dist/`-equivalent source of truth (`src/data/businessFacts.ts`, `officialProfiles.ts`, `index.html`, `src/lib/gbpLocalBusiness.ts`, `entityGraph.ts`) plus live fetches of the published site.
2. **Cross-domain signal diffing.** Field-by-field matrix with per-signal STRENGTH and CONFIDENCE; shared phone/address explicitly capped at "supporting, not proof of ownership".
3. **Google entity evidence.** Only publicly obtainable signals (CID link in `officialProfiles.ts`, Maps page fetch, name/website/category as rendered). Anything not publicly obtainable is recorded `NOT AVAILABLE` — no GBP access is assumed or attempted.
4. **Fact conflict pass.** Compare the fact list in Part 7 across: citytaxi.co.in, cabschennai.in, Maps-visible data, and the live MCP (`get_business_info`, `get_airport_terminals`, fare tools) via read-only `tools/call` probes. Each fact classified MATCH / MINOR DIFFERENCE / MATERIAL CONFLICT / ONE-SIDED ONLY / NOT VERIFIED, with neither website treated as automatically authoritative.
5. **Gemini attribution analysis.** Uses the ten supplied observations as the sole AI evidence; no re-running of prompts. Attribution factors listed as candidate observable factors with confidence, never as proven causation.
6. **Two-brand model verdict + evidence classing.** Every finding tagged with exactly one source class (FIRST-PARTY / GBP / MCP / AI OBSERVATION / OWNER-PROVIDED / THIRD-PARTY / NOT ESTABLISHED).

## Deliverables — `audits/entity-brand-ai-audit-v1/`

| File | Contents |
| --- | --- |
| `00-summary.md` | Scope, guardrails, method, headline verdicts |
| `01-domain-identity.csv` | Domain-to-identity matrix (all Part 1 fields) |
| `02-shared-signals.csv` | source, url, value, domainA, domainB, strength, confidence |
| `03-google-entity-signals.csv` | Publicly observable Google/Maps signals + ONE/MULTIPLE/RELATED/UNCLEAR |
| `04-schema-comparison.csv` | Field-by-field JSON-LD diff, CLEAR/PARTIAL/ABSENT/CONTRADICTORY/NOT VERIFIED |
| `05-public-fact-conflicts.csv` | Part 7 fact list with classification per source |
| `06-mcp-vs-public-web.csv` | MCP conservative fact vs stronger public claim |
| `07-gemini-attribution-analysis.csv` | AP-01…AP-28 observations, candidate factors, confidence |
| `08-two-brand-model.csv` | Model-consistency assessment per signal |
| `09-evidence-register.csv` | Every claim with its evidence class and URL |
| `10-final-findings.md` | The ten required answers, in FINDING / EVIDENCE / CONFIDENCE / RISK / QUESTION TO RESOLVE form |

## Constraints honoured

- No remediation language anywhere in the output — no "add schema", "change sameAs", "merge GBP", etc. Gaps are stated as findings and open questions only.
- Owner statement recorded strictly as OWNER-DECLARED, never promoted to a Google entity fact.
- MCP is probed read-only (`initialize`, `tools/list`, `tools/call` on read tools) — no MCP code, manifest or deployment changes.
- Report closes with the required no-changes attestation block.
