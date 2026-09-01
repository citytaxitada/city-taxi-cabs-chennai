# AI + Analytics Attribution Audit v1.0

Audit-only. Nothing outside this folder was created, modified, deployed or built.
Production source, public files, database data, GA4 configuration, MCP code and all
prior audit folders are unchanged.

Date executed: 2026-09-01 (UTC).

## Evidence labels

| Label | Meaning |
|---|---|
| VERIFIED | Directly observed this turn from a live probe, log, query or file read |
| OBSERVED | Present in an existing artefact/report produced earlier in this project |
| INFERRED | Reasoned from verified evidence; explicitly marked, never treated as proof |
| NOT DETERMINABLE | Evidence does not exist inside the project |
| EXTERNAL / OWNER-VERIFICATION REQUIRED | Only Google, GBP or another external platform can settle it |

## Reports

| File | Scope |
|---|---|
| `mcp-health-and-consistency.md` | Live 18-tool MCP probe and source-of-truth comparison |
| `lovable-ai-usage-analysis.md` | The 60 Gemini requests on the Lovable AI dashboard |
| `measurement-reconciliation.md` | Why the 60 requests ≠ the 24-query citation benchmark |
| `analytics-attribution-audit.md` | GA4, funnel events, UTM/referrer/landing-page capture |
| `ai-traffic-observability.md` | Can AI/answer-engine traffic be distinguished at all |
| `commercial-measurement-gap.md` | AI/search → landing → enquiry → booking → revenue join |
| `priority-matrix.csv` | P0–P3, internal-fixable vs external-evidence-required |
| `future-instrumentation-plan.md` | Proposal only, with performance-risk assessment |
| `final-verdict.md` | Five-part verdict and single highest priority |

## Headline

MCP is **live and healthy** (18 tools, all read-only, protocol `2025-06-18`) and is
**not** the constraint. The 60 Lovable Gemini requests are **the project's own outbound
audit calls**, not public AI citations. The binding constraint is **attribution**:
no traffic source, referrer, landing page or campaign is captured on any lead or booking,
so no AI or search exposure of any kind can currently be connected to revenue.
