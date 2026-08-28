# KPI Gap Analysis

Legend: **YES** measurable today · **PARTIAL** measurable with caveats · **NO** not measurable.

| KPI | Status | Evidence / caveat |
|---|---|---|
| Traffic | PARTIAL | Two disagreeing sources: `daily_visitors` (4,474 visits / 159 days) and GA4 (deferred load, misses bounces before first interaction) |
| Lead volume | **NO** | No lead object; contact-form and WhatsApp/phone leads are invisible. Only the 18 callback rows approximate "leads", and only via an email string pattern |
| Qualified leads | **NO** | No qualification field or state |
| Quotes issued | **NO** | Quote is never persisted; `funnel_quote_shown` never fires |
| Confirmation rate | **NO** | `confirmed` status unused (0 rows) |
| Completion rate | YES | 11 completed / 31 live = 35% |
| Cancellation rate | YES | 19 / 31 = 61% (distorted by callback placeholders) |
| Lead-to-booking conversion | **NO** | Requires a lead denominator that does not exist |
| Booking value | YES | `total_fare`, but 20 of 56 rows are ₹0 |
| Average booking value | PARTIAL | ₹4,181 across completed non-zero rows; skewed by 1 zero-fare completed fullday |
| Source-level conversion | **NO** | No source field anywhere |
| Route-level conversion | PARTIAL | Free-text pickup/drop JSON; needs normalisation, inconsistent user typing |
| Service-level conversion | YES | `service_type` present on every row (see matrix CSV) |
| Response time | **NO** | No first-contact timestamp; only `pending_alert_log` escalation times exist |
| Repeat customers | **NO** | No customer entity; callback path synthesises unique emails |
| Payment conversion | PARTIAL | `payment_orders` = 0, so measurable but currently empty; payment happens offline |
| Channel ROI / CAC | **NO** | No source, no cost data, no Ads linkage |

## Summary

**5 of 17 KPIs are measurable, 5 partial, 7 not measurable.** Everything on the demand-generation side of the funnel is dark; everything on the fulfilment side is lit. That asymmetry is the defining characteristic of the current system and directly supports the final classification **C — functional but poorly measured**.

The single highest-leverage missing primitive is a **persisted lead record with a source stamp**. Nine of the seven "NO" KPIs above resolve from that one primitive plus a contacted-at timestamp. (Not proposed for implementation here — see `recommendations.md`.)
