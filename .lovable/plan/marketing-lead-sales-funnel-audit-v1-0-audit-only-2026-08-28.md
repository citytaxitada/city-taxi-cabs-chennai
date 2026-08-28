# Marketing, Lead & Sales Funnel Audit v1.0 (Audit Only)

Read-only trace of the acquisition → enquiry → lead → quote → booking → payment → completion → cancellation → repeat path. No source, UI, pricing, booking, MCP, analytics, schema or production data changes. The only files written are audit markdown/CSV reports.

## Scope lock

- Writes limited to `audits/marketing-sales-funnel-v1.0/`.
- Database access is read-only (SELECT/aggregate queries on existing booking data only). No inserts, updates, migrations or edge-function deploys.
- Current performance, booking behaviour and critical rendering path are protected — nothing in this task touches them.
- Every conclusion labelled OBSERVED, VERIFIED, INFERRED or NOT DETERMINABLE.

## Evidence to be collected

**Entry points and CTAs**
- All conversion surfaces: hero booking panel, `HomepageQuickCallback`, contact form, route/locality/destination page CTAs, chatbot, voice assistant, floating call/WhatsApp buttons, sticky nav.
- For each: destination reached, whether route/service context travels with the click, whether attribution survives.

**Lead capture and storage**
- Booking form fields and validation, contact form path (`send-contact-email`), WhatsApp/phone handoff (`send-whatsapp-message`, `whatsapp-webhook`), chatbot capture.
- What is persisted vs only emailed; whether an abandoned or incomplete enquiry leaves any record; duplicate-submission risk.
- Confirm whether a distinct lead/enquiry store exists at all, or whether `bookings` is the only persisted funnel object.

**Routing and follow-up**
- Post-submit notifications (`send-booking-notification`, `check-pending-bookings`, `send-booking-reminder`), admin visibility, status transitions, driver assignment, invoice (`send-invoice`), payment (`create-razorpay-order`, `verify-razorpay-payment`, `razorpay-webhook`).
- Orphan/dead-end paths where a customer contact produces no trackable record.

**Sales-state model**
- Map `booking_status` enum and related fields against the requested LEAD / ENQUIRY / QUOTED / CONFIRMED / COMPLETED / CANCELLED model; record which states have no representation.

**Attribution and tracking**
- Existing analytics/event wiring (GA4/Ads/visitor counters), UTM/referrer/device/time capture, whether any source field reaches the booking record.
- Missing, duplicated or misleading events.

**Fare/quote integrity**
- Confirm quotation and booking read the canonical pricing engine, and flag any surface using manual or stale figures. Fares are not changed.

**Data quality and KPI feasibility**
- Read-only aggregates over `bookings`: volume, status mix, zero/incomplete fare records, missing customer fields, cancellation and completion rates, value by service type and route, airport vs one-way outstation comparison.
- Then state, per KPI in the brief, whether it is measurable today, partially measurable, or not measurable.

**Core-service funnel matrix**
- Chennai, MAA Airport, Gummidipoondi, Sri City, Tada, Sullurpeta, Pondicherry, Tirupati, Nellore — discover → CTA → enquiry/booking → confirmation completeness per node.

**Security check**
- Verify no customer, booking, payment, driver or admin data is reachable through public pages, prerendered HTML, MCP tools or analytics payloads.

## Deliverables

`audits/marketing-sales-funnel-v1.0/`
- `README.md` — scope, method, headline findings, final classification
- `funnel-map.md`
- `marketing-channel-audit.md`
- `lead-capture-audit.md`
- `sales-funnel-audit.md`
- `booking-funnel-audit.md`
- `attribution-audit.md`
- `tracking-audit.md`
- `kpi-gap-analysis.md`
- `route-service-funnel-matrix.csv`
- `priority-gaps.md` — P0 / P1 / P2 / P3 / NOT DETERMINABLE
- `recommendations.md` — split A evidence-supported, B requires owner/external verification, C do nothing yet

## Final decision

`README.md` closes with one of: A healthy and measurable, B functional but leaky, C functional but poorly measured, D major funnel failure, E mixed/undetermined — with the specific evidence behind it, and the leakage layers kept distinct (capture gap → routing gap → state-model gap → attribution gap → measurement gap) rather than collapsed into a single cause.

## Stop condition

After the reports and classification are produced, work stops. No recommendation is implemented in this task.
