# Recommendations

None of the following is implemented. Each is scoped to avoid touching pricing, booking logic, the critical rendering path, hydration, providers or booking UX — the protected KPIs.

## A. Evidence-supported next actions

Ordered by leverage, addressing the layered causes rather than "add more analytics".

**A1 — Persist the contact form (fixes P0-1).**
Add a database write alongside the existing email in the contact path so no enquiry can be lost to email failure. Smallest change with the clearest loss-prevention value.

**A2 — Introduce a lead record with a source stamp (fixes P0-3, P0-5, and unblocks 7 dark KPIs).**
A single persisted lead/enquiry object carrying `source`, `utm_*`, `referrer`, `landing_page`, `device`, `created_at` and `contacted_at`, with bookings referencing it. This is the one primitive most other gaps depend on. Additive schema only; no change to existing booking behaviour.

**A3 — Capture first-touch attribution client-side (supports A2).**
Read `location.search` and `document.referrer` once per session, store, and include in the submission payload. No UI change, negligible bundle cost.

**A4 — Instrument the offsite CTAs (fixes P0-4, P2-5).**
Fire an event on `tel:` and `wa.me` clicks, and include page/route context in WhatsApp prefill text so the agent receives it. Presentation-layer only.

**A5 — Make cancellation reason mandatory in admin (fixes P1-1).**
The column and the input already exist; only the workflow requires it. Immediately makes ₹47k+ of lost demand analysable and is the prerequisite for diagnosing ND-1.

**A6 — Flag callback rows explicitly (fixes P1-8).**
A booking-type/origin marker so placeholder callbacks stop distorting counts, averages and cancellation rate.

**A7 — Route the hero panel estimate through `src/lib/pricing.ts` (fixes P1-4).**
Removes the duplicated tariff constants. Fares themselves must not change; this is a de-duplication, verifiable by asserting the panel estimate equals the canonical result.

**A8 — Queue telemetry until GA4 loads, and fire `funnel_quote_shown` (fixes P1-5, P1-6).**
Buffer events in a local array and flush when `dataLayer` appears. Preserves the deferred-GA4 performance decision.

**A9 — Emit a value-bearing conversion event (fixes P1-7).**
Booking value into GA4 on success, no PII.

## B. Requires owner / external verification before action

- **B1** — Whether the 19 cancellations are genuine lost trips or admin cleanup of callback placeholders. Only the operations team can answer; this determines whether the one-way funnel is truly leaking.
- **B2** — Whether online payment is intended to be live. `payment_orders` is empty; if payment is deliberately offline, the payment stage should be documented as out-of-funnel rather than treated as broken.
- **B3** — Google Business call volume and its conversion, from owner-side GBP insights.
- **B4** — Whether a paid channel is planned; that decides the priority of Ads conversion plumbing (P3-2).
- **B5** — Whether staff already track leads outside the system (spreadsheet, personal WhatsApp). If so, the real gap is consolidation, not capture.
- **B6** — Confirmation of who should own a lead (single dispatcher vs multiple agents) before any assignment field is designed.

## C. Do nothing yet — insufficient evidence

- **C1** — Any funnel redesign based on the current 31-row dataset. The base is too small; re-measure after attribution exists.
- **C2** — Customer entity / loyalty / repeat-purchase modelling (P3-1). No demand evidence yet.
- **C3** — Activating the unused operational statuses. No evidence the current 3-state workflow is causing operational loss.
- **C4** — Chatbot/voice lead capture. No evidence of volume through those surfaces.
- **C5** — Any change to the deferred GA4 loading strategy itself. Performance is a protected KPI and A8 solves the loss without touching the loader.

## Sequencing note

A1 → A5 → A6 are workflow/data-integrity fixes with near-zero risk and should precede the attribution build (A2/A3/A4), because attribution without clean records simply produces attributed noise. A7 through A9 are independent and can proceed in parallel.

**STOP.** This audit is complete. No recommendation may be executed until this register is reviewed and a phase is explicitly approved.
