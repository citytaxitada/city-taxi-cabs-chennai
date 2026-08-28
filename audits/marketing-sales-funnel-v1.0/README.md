# City Cabs — Marketing, Lead & Sales Funnel Audit v1.0

**Mode:** AUDIT ONLY. No source, UI, pricing, booking, MCP, analytics, schema or production-data changes were made. All database access was read-only.

**Date:** 2026-08-27/28 (UTC)

**Evidence labels:** OBSERVED (seen directly in code/DB/live), VERIFIED (cross-checked in two independent places), INFERRED (reasoned from observations), NOT DETERMINABLE (insufficient evidence).

## Baseline observed

| Metric | Value | Source |
|---|---|---|
| Bookings rows (all time) | 56 | `bookings` |
| Soft-deleted | 25 | `deleted_at is not null` |
| Live rows | 31 | derived |
| Zero-fare rows | 20 | `total_fare = 0` |
| Quick-callback pseudo-leads | 18 | `customer_email like 'callback+%'` |
| Payment orders | 0 | `payment_orders` |
| Cancellations with a recorded reason | 0 | `cancellation_remarks` |
| Bookings with driver assigned | 14 | `driver_name` |
| Invoices sent | 2 | `invoice_sent` |
| Notification emails recorded | 54 | `email_sent_at` |
| SMS recorded | 0 | `sms_sent_at` |
| Visitor days logged | 159 (4,474 visits) | `daily_visitors` |
| Date range | 2026-01-29 → 2026-08-26 | `created_at` |

Live bookings by service and status (OBSERVED):

| Service | Status | Count | Avg fare |
|---|---|---|---|
| outstation_oneway | cancelled | 14 | ₹2,157 |
| outstation_oneway | completed | 4 | ₹2,807 |
| outstation_oneway | pending | 1 | ₹0 |
| airport_transfer | cancelled | 4 | ₹2,460 |
| airport_transfer | completed | 4 | ₹2,100 |
| outstation_roundtrip | cancelled | 1 | ₹7,410 |
| outstation_roundtrip | completed | 2 | ₹12,583 |
| fullday | completed | 1 | ₹0 |

## Headline findings

1. **P0 — There is no lead object.** `bookings` is the only persisted funnel entity. Enquiries, callbacks and quotes are all written as bookings; the contact form is not persisted at all (OBSERVED: `src/pages/Contact.tsx:108` invokes `send-contact-email`, and the function contains no database write).
2. **P0 — No source attribution anywhere.** `bookings` has no `source`, `utm_*`, `referrer`, `landing_page`, `device` or `campaign` column, and no client code captures them (OBSERVED: schema + grep). Source-level, campaign-level and channel-level conversion are **not measurable**.
3. **P0 — WhatsApp and phone CTAs are untracked and unattributed.** `wa.me`/`tel:` links appear on 40+ pages as plain anchors with no click event and no route/service context passed to sales.
4. **P0 — Funnel-state model is collapsed.** The enum has 11 states but only `pending`, `cancelled`, `completed` occur in data. There is no QUOTED state, no lead-ageing, no response-time and no follow-up log.
5. **P1 — Cancellation reasons are never captured** (0/19 cancelled rows). Lost demand cannot be analysed even though 19 of 31 live bookings (61%) are cancelled.
6. **P1 — Quote fares in the hero panel are hardcoded**, duplicating the canonical engine (OBSERVED: `src/components/HeroBookingPanel.tsx:230-262` vs `src/lib/pricing.ts` used correctly by `QuotationModal.tsx:12`). The committed quote is canonical; the pre-quote estimate can drift.
7. **P1 — GA4 loads late by design** (first interaction or ~6s idle). Funnel events fired before that load are silently dropped, so `funnel_*` counts under-report.
8. **P2 — Data quality distortion:** 18 of 31 live rows are ₹0 callback placeholders using a synthetic email, mixed into the same table as real bookings with no type flag.
9. **Security — PASS (VERIFIED).** `bookings` has no anon SELECT policy; `payment_orders` is staff-only; the MCP surface exposes no booking/customer/driver data and states so explicitly.

## Final classification

**C. FUNCTIONAL BUT POORLY MEASURED — with a real leak in the one-way outstation segment (elements of B).**

Evidence for C: every channel terminates in a working capture path that reaches staff (RPC insert + notification email recorded on 54 rows), but the system cannot attribute a single booking to a channel, campaign, landing page or CTA, cannot distinguish a lead from a booking, and records no reason for any cancellation.

Evidence for the B component: one-way outstation is 14 cancelled vs 4 completed (22% completion) against airport transfer at 4/4 (50%) and round trip at 2/3 (67%). The leak is real and concentrated, but with no reason field and no source field its cause is **NOT DETERMINABLE** from current data.

## Report index

- `funnel-map.md`
- `marketing-channel-audit.md`
- `lead-capture-audit.md`
- `sales-funnel-audit.md`
- `booking-funnel-audit.md`
- `attribution-audit.md`
- `tracking-audit.md`
- `kpi-gap-analysis.md`
- `route-service-funnel-matrix.csv`
- `priority-gaps.md`
- `recommendations.md`

Nothing in this audit has been implemented. Review `priority-gaps.md` and `recommendations.md` before authorising any change.
