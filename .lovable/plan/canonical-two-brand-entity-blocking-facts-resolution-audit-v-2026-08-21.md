# Canonical Two-Brand Entity — Blocking Facts Resolution Audit v1.0

Evidence-resolution audit only. The only writes are new files under `audits/canonical-two-brand-entity-v1/blocker-resolution/`. No source, schema, MCP, GBP, domain or reputation values are touched.

## The five blockers (verbatim from 09-implementation-readiness.csv)

1. Name, website and address carried on CID `15051048667743216335`
2. Whether a second Google listing exists for City Taxi
3. Provenance of `4.9 / 1264`
4. The operating address of record
5. Whether `citytaxi.co.in` is editable by the owner

Row 6 (legal identifier) is rated HIGH, not BLOCKING, so it is reported as context only, not treated as a sixth blocker.

## Method

1. **Re-read the authoritative inputs** — `09-implementation-readiness.csv`, `10-final-decision.md`, then the supporting sets in `audits/canonical-two-brand-entity-v1/`, `audits/entity-brand-ai-audit-v1/`, `audits/mcp-v2/`, `audits/mcp-policy-master-v1/`.
2. **Public Google/Maps probes (read-only).** Attempt the CID URL, its redirect chain, and any publicly reachable Maps/Place surface for name, website, phone, address, category, Place ID, rating and review count. Any value that cannot be obtained is recorded `NOT AVAILABLE`. No claim about GBP internals.
3. **Live first-party capture.** Fetch both domains (home/about/contact/tariff plus airport, Sri City, Gummidipoondi, Pondicherry surfaces where they exist) and extract visible NAP, JSON-LD and social/Maps links. Every cross-check row classified MATCH / MINOR DIFFERENCE / MATERIAL DIFFERENCE / ONE-SIDED / NOT VERIFIED, with no side declared correct absent authoritative evidence.
4. **Reputation investigation.** Establish only whether each figure is currently visible on a live Google source, whether either binds to a stable CID/Place ID, and which attribution causes remain open. No reconciliation, no "correct" value selected. If unresolved, retained as `CRITICAL — UNRESOLVED ENTITY/REPUTATION SIGNAL`.
5. **MCP read-only consistency probe.** Call the deployed endpoint for `get_business_profile`, `get_branch_locations`, `get_business_reputation`, `get_service_area` and check internal identity consistency of the returned facts. Read-only; no MCP change.
6. **Per-blocker resolution.** Each blocker answered against the 11 required questions, with exact value, source, URL/file, date, confidence, and whether the evidence is sufficient to lift the blocker. Every finding carries exactly one evidence class from the allowed list. Owner assertion never lifts a Google entity blocker and is never upgraded above OWNER-DECLARED.

## Deliverables — `audits/canonical-two-brand-entity-v1/blocker-resolution/`

| File | Contents |
| --- | --- |
| `00-resolution-summary.md` | The five blockers, evidence found, status, remaining uncertainty, reputation outcome, Google entity outcome, public-web outcome, MCP outcome, implementation gate |
| `01-blocker-1.csv` … `05-blocker-5.csv` | One file per blocker: the 11 questions answered, evidence class, value, source, URL/file, date, confidence, sufficiency |
| `06-reputation-resolution.csv` | Questions A–G answered with only what is establishable |
| `07-google-entity-evidence.csv` | Publicly observable Google/Maps fields; `NOT AVAILABLE` where unobtainable |
| `08-first-party-cross-check.csv` | Field-by-field domain comparison with the five-way classification |
| `09-mcp-identity-check.csv` | Canonical identity returned by the four tools plus internal-consistency verdict |
| `10-implementation-gate.csv` | Per blocker: RESOLVED / PARTIALLY RESOLVED / UNRESOLVED / NOT TESTABLE and IMPLEMENTATION BLOCKER YES/NO |
| `11-evidence-register.csv` | Every claim with evidence class, source, URL/file, date, confidence |

## Constraints honoured

- No fix plan, no recommendations of any kind — only what evidence is now established and what remains missing.
- No new blockers invented unless a discovered fact directly invalidates one of the five.
- Report closes with the required final decision block and `NO PRODUCTION CHANGES MADE.`
