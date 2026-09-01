# Final Verdict

## 1. CURRENT MCP STATUS — LIVE AND HEALTHY, NOT THE PROBLEM

18 tools, protocol `2025-06-18`, server `cabs-chennai-mcp` 2.0.0, all read-only, 6/6 sampled
`tools/call` probes successful, outputs consistent with `regionalAuthority.ts`, `businessFacts.ts`,
`airportFacts.ts`, `ratingConfig.ts` and `canonicalFacts.ts`. One P2 labelling ambiguity recorded
(`get_route_fare` Sri City returns the city leg, not the airport leg) and **not repaired**.
Limitation, not defect: MCP has **zero measurement surface** — no request log, no client identity.
**VERIFIED.**

## 2. AI CITATION STATUS — WEAK ON PUBLIC RETRIEVAL, AND NOT OBSERVABLE INTERNALLY

The prior grounded benchmark observed 1 citation and 0 answer-body brand mentions across 24
queries, competitor-dominant in 21 (OBSERVED, `ai-citation-benchmark-v1.0`). Google AI Overview
impressions and in-answer citations are **NOT DETERMINABLE** from inside the project.
The 60 Lovable Gemini requests are **not** citation evidence: all 60 landed in one 108-second
burst on 2026-08-20 with a single model and `chat_completions`, i.e. our own outbound audit
traffic. **No proven relationship** exists between them and Google Search, Gemini grounding,
AI Overviews, public citations, website visitors or conversions. **VERIFIED.**

## 3. ATTRIBUTION STATUS — ABSENT

No UTM parsing, no `document.referrer` read, no landing-page capture, no CTA events, no shared
identifier between an analytics session and a booking. Roughly half of measured traffic is
Direct and cannot be decomposed, and material non-customer traffic (US 752, CN 372, content-feed
referrers, 82% bounce) inflates totals. AI, assistant and MCP-agent traffic cannot be
distinguished at all. **VERIFIED.**

## 4. COMMERCIAL MEASUREMENT STATUS — BROKEN AT THE LEAD LINK

No persistent lead object; enquiries by phone, WhatsApp and contact form leave no structured
record; quick callbacks create zero-fare placeholder rows; no value-bearing conversion event;
0 of 19 cancellations carry a reason. Not one booking can be attributed to a channel, campaign,
landing page or AI surface. Consistent with `marketing-sales-funnel-v1.0` (**C. FUNCTIONAL BUT
POORLY MEASURED**). **OBSERVED + VERIFIED.**

## 5. SINGLE HIGHEST PRIORITY

> **Attribution instrumentation — capture first-touch source/referrer/landing page and persist it
> onto the conversion record.**

Rationale, stated as the layered chain rather than one cause:

```text
MCP availability            -> healthy, not the constraint
AI retrieval / discovery    -> weak, partly external, only proxy-measurable
External entity authority   -> weak, requires Google/GBP owner evidence (CID mismatch)
Analytics attribution       -> ABSENT  <- binding internal constraint
Funnel attribution          -> ABSENT  <- same root, downstream half
```

It is a **combination**, but only one layer is both fully inside the project's control and
blocking every other layer's evaluation. Until source capture exists, no AI, GEO, AEO, entity or
content investment — past or future — can be proved or disproved commercially. Everything above
attribution in that chain is either already healthy or externally gated.

## Boundary statement

This audit does not claim that MCP improves Google AI Overview citations, does not fabricate any
Google or Gemini ranking signal, and recommends no content, backlink, page or schema work on the
basis of weak citation. No code, content, configuration, schema, database or deployment was
changed; the only files written are the ten reports in this folder.
