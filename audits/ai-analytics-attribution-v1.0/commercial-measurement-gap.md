# Commercial Measurement Gap — AI/Search → Landing → Enquiry → Booking → Revenue

## The chain, link by link

| Link | Measurable today | Evidence |
|---|---|---|
| AI surface / search impression | No | External surfaces; no internal observability |
| Click → landing page | Aggregate page views only, not per-session first page tied to anything downstream | VERIFIED |
| Landing page → enquiry | **No** — enquiry carries no page context | OBSERVED (funnel v1.0) |
| Enquiry → lead | **No lead object exists.** Contact form is email-only; phone/WhatsApp leave no record; quick callback writes synthetic zero-fare booking rows | OBSERVED (funnel v1.0) |
| Lead → quote | `funnel_quote_shown` never fires; no persisted QUOTED state | VERIFIED |
| Quote → booking | Booking rows exist, with no source field | OBSERVED |
| Booking → revenue | `total_fare` exists; **no GA4 value-bearing conversion event** | VERIFIED |
| Cancellation cause | 0 of 19 live cancellations carry a reason | OBSERVED (funnel v1.0) |

Result: **the chain is broken at the very first internal link and again at the lead link.**
Not one booking in the dataset can be attributed to a channel, campaign, landing page or AI surface.

## Consequence for AI/GEO/AEO work

Every AI-visibility, entity-authority, MCP and content programme run in this project to date has
been executed **without any downstream success metric**. Their outcomes can only be judged by
proxy benchmarks (grounded query tests) and by external platform reports, never by revenue.

This is the single most important finding of this audit, and it is independent of whether AI
citation is currently strong or weak: **even a large improvement in AI citation would today be
invisible in the commercial record.**

## Cross-check against `marketing-sales-funnel-v1.0` — consistent

That audit classified the funnel **C. FUNCTIONAL BUT POORLY MEASURED**, with P0 items: no distinct
lead object, no source/UTM/referrer/landing-page/device attribution, no CTA tracking, no
LEAD/ENQUIRY/QUOTED states. This audit reaches the same conclusion from the AI/analytics side and
adds two AI-specific P0/P1 observations: MCP has zero measurement surface, and Lovable AI gateway
metrics are being read as if they were visibility metrics when they are not.

## Data-quality caveats that would distort any future attribution — OBSERVED

- 18 of 31 live booking rows are zero-fare callback placeholders.
- 25 of 56 rows are soft-deleted.
- 19 live cancellations, none with a reason.
- Sample is ~31 live rows over seven months; all rates are directional only.
