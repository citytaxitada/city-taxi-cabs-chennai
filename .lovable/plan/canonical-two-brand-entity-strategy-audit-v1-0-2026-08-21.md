# Canonical Two-Brand Entity Strategy Audit v1.0

Decision audit only. No production files, schema, MCP, GBP, domains or content are touched. The only writes are new files under `audits/canonical-two-brand-entity-v1/`.

## Evidence base (already confirmed in this repo)

- `audits/entity-brand-ai-audit-v1/` — 11 artifacts: domain identity matrix, shared signals, Google entity signals, schema diff, public fact conflicts, MCP vs public web, Gemini attribution, two-brand model, evidence register, final findings.
- Confirmed facts carried forward: shared phone `+91 84282 97982`; shared Facebook and X accounts; conflicting addresses (Anna Nagar 600101 vs Pazhavanthangal 600061, ~11 km apart); different emails and Instagram accounts; no mutual hyperlink; no `parentOrganization`/`brand`/shared identifier in either schema; one CID (`15051048667743216335`) claimed by cabschennai.in only; citytaxi.co.in publishes `aggregateRating` 4.9/1264 and a literal `!PHONE_NUMBER!` token; governed register is 4.8/76.
- `audits/mcp-v2/` and `audits/mcp-policy-master-v1/` — MCP v2.0.0, 18 read-only provenance-bearing tools, canonical identity City Cabs Chennai / cabschennai.in.
- Gemini observations: City Taxi surfaced 4/10; cabschennai.in cited 0/10.

No new claims about Google's internal entity state will be asserted — GBP internals were not accessible in the prior audit and remain `NOT AVAILABLE`.

## Method

1. **State consolidation (Parts 1–2).** Re-derive current entity state from the existing artifacts plus a fresh read of `src/data/businessFacts.ts`, `officialProfiles.ts`, `src/lib/gbpLocalBusiness.ts`, `entityGraph.ts` and the MCP identity modules. Every row tagged with exactly one source class: OWNER-DECLARED / FIRST-PARTY WEBSITE / GOOGLE-GBP-MAPS / MCP / AI OBSERVATION / THIRD-PARTY / NOT ESTABLISHED.
2. **Model evaluation (Part 3).** Score Models A–D against the evidence on entity coherence, reputation integrity, citation concentration, Maps risk and maintenance cost. Model chosen on fit to owner-declared reality, not technical convenience.
3. **Primary-brand decision (Parts 4–6).** Weighted comparison of City Taxi vs City Cabs Chennai across the 18 listed dimensions, each cell carrying evidence and confidence. Domain roles and name hierarchy derived from that decision; legal name recorded `NOT ESTABLISHED` (no legal identifier is published on either domain).
4. **Reputation and AI behaviour (Parts 7–8).** Treat 4.9/1264 vs 4.8/76 as an identity signal only — no reconciliation, no verdict on which is correct. Gemini 4/10 vs 0/10 read as association evidence with candidate factors and explicit non-causation caveats.
5. **Target definitions (Parts 9–11).** Conceptual MCP identity option, Google entity target and ideal AI citation behaviour, each stated as a desired end state with no implementation steps.
6. **Risk, separation, matrix, verdict (Parts 12–17).** Twelve risk dimensions rated LOW/MEDIUM/HIGH/CRITICAL for one-entity vs two-entity models; explicit "must remain separate" list; full decision matrix; the twelve direct answers; final verdict block including implementation readiness.

## Deliverables — `audits/canonical-two-brand-entity-v1/`

| File | Contents |
| --- | --- |
| `00-executive-decision.md` | Scope, guardrails, evidence classes, headline decision |
| `01-brand-role-matrix.csv` | City Taxi vs City Cabs across all Part 4 dimensions with evidence + confidence |
| `02-domain-role-matrix.csv` | Role assignment per domain, independent discoverability assessment |
| `03-google-entity-target.csv` | Desired Google understanding per field, current vs target vs gap class |
| `04-ai-identity-target.csv` | Ideal AI interpretation per query archetype (airport, outstation, Sri City, brand-name) |
| `05-mcp-identity-target.csv` | Options A–D scored, recommended conceptual identity |
| `06-reputation-conflict.csv` | Both datasets, same/different/unclear entity assessment, ambiguity impact |
| `07-risk-matrix.csv` | 12 risk dimensions × two models, rated with rationale |
| `08-evidence-register.csv` | Every claim with source class, URL/file and confidence |
| `09-implementation-readiness.csv` | Missing facts, blocking status, what must not change until resolved |
| `10-final-decision.md` | Parts 13–17: canonical architecture, 12 direct answers, final verdict block |

## Constraints honoured

- No implementation instructions, no code, no schema/sameAs/CID/GBP/redirect/domain recommendations. Findings and desired conceptual targets only.
- Owner statement recorded strictly as OWNER-DECLARED, never promoted to a Google entity fact.
- No merging or reconciling of the two reputation datasets.
- Report closes with the required no-changes attestation and STOP.
