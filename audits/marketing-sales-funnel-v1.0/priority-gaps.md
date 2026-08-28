# Priority Gap Register

Ordered by severity. Layered so the causes stay distinct: **capture gap → routing gap → state-model gap → attribution gap → measurement gap**, rather than collapsing everything into "add analytics".

## P0 — Lead/booking loss or measurement failure

| ID | Layer | Gap | Evidence |
|---|---|---|---|
| P0-1 | Capture | Contact-form enquiries are emailed and never persisted; a delivery failure loses the lead irrecoverably | OBSERVED `Contact.tsx:108`; `send-contact-email` has no DB write |
| P0-2 | Capture | Phone and WhatsApp enquiries produce no record of any kind | OBSERVED — plain `tel:`/`wa.me` anchors on 40+ pages |
| P0-3 | Attribution | No `source`, `utm_*`, `referrer`, `landing_page` or `device` captured on any submission; no join key between GA4 and `bookings` | OBSERVED schema + grep |
| P0-4 | Measurement | No CTA-click events for phone, WhatsApp, chatbot or contact form | OBSERVED — only 8 `funnel_*` call sites, all on the booking panel path |
| P0-5 | State model | No LEAD / ENQUIRY / QUOTED states; `bookings` is the only funnel object, so lead-to-booking conversion has no denominator | OBSERVED |

## P1 — Major conversion / tracking gap

| ID | Layer | Gap | Evidence |
|---|---|---|---|
| P1-1 | State model | `cancellation_remarks` is never populated (0 of 19 cancelled rows) — ₹47,443 of lost demand with no reason | OBSERVED |
| P1-2 | State model | `confirmed` status unused (0 rows); pending jumps straight to completed/cancelled, so confirmation rate is unmeasurable | OBSERVED |
| P1-3 | Routing | No sales owner/assignee, no contacted-at timestamp, no follow-up log — response time and sales activity are invisible | OBSERVED |
| P1-4 | Quote integrity | `HeroBookingPanel.tsx:230-262` hardcodes airport slabs and outstation rates instead of `src/lib/pricing.ts`; drift risk on the pre-quote estimate | OBSERVED |
| P1-5 | Measurement | `funnel_quote_shown` declared but never fired — the key abandonment boundary is unmeasured | OBSERVED |
| P1-6 | Measurement | GA4 loads on first interaction/6s idle; `trackFunnel` drops events when `dataLayer` is absent instead of queueing | OBSERVED `funnelTelemetry.ts:26` |
| P1-7 | Measurement | No value-bearing conversion event in GA4; booking revenue never reaches analytics | OBSERVED |
| P1-8 | Data quality | 18 of 31 live rows are ₹0 callback placeholders with synthetic emails, sharing the table with real bookings and only distinguishable by string pattern | OBSERVED |

## P2 — Optimization opportunity

| ID | Layer | Gap |
|---|---|---|
| P2-1 | Capture | No server-side duplicate protection on phone + date + route |
| P2-2 | Capture | Email mandatory on the full booking form for a phone-first market |
| P2-3 | Capture | Hard gates on service type / date-time / rental package still dead-end instead of falling back to callback |
| P2-4 | Measurement | Two disagreeing traffic sources (`daily_visitors` vs GA4), neither designated authoritative |
| P2-5 | Attribution | Route/locality pages do not pass page context into the WhatsApp prefill message |
| P2-6 | Data quality | Pickup/drop stored as free text, so route-level reporting needs normalisation |

## P3 — Future enhancement

| ID | Gap |
|---|---|
| P3-1 | No customer entity, so repeat-customer and lifetime-value analysis is impossible |
| P3-2 | No offline/Ads conversion import path if paid acquisition starts |
| P3-3 | Operational statuses (`assigned`, `driver_reached`, `trip_started`, `no_show`) defined but unused for trip-progress measurement |
| P3-4 | Chatbot/voice intent never converted into a structured lead |

## NOT DETERMINABLE

| ID | Question | Why |
|---|---|---|
| ND-1 | Why one-way outstation cancels at 78% | No reason field, no source, and callback placeholders may be closed as cancelled — genuine lost trips cannot be separated from cleanup |
| ND-2 | True lead volume across all channels | Phone/WhatsApp/GBP contacts leave no record |
| ND-3 | Whether GBP call volume converts | Requires owner-side GBP insights, not observable in the codebase |
| ND-4 | Statistical reliability of every rate in this audit | 31 live rows over 7 months is too small a base |

## Security — PASS

Verified via `pg_policies`: `bookings` has no anon SELECT policy (anon INSERT only, through the SECURITY DEFINER RPC); `payment_orders` is staff-read-only with no INSERT/UPDATE/DELETE policy; `driver_fleet` is admin-only. MCP exposes no booking, customer, payment or driver data and states this explicitly in its AI-training policy string. No PII is sent to analytics.
