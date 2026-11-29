# Booking conversion recovery — implementation and verification

Baseline: `c006a8be`. Scope: approved booking/contact recovery. **Status: PARTIALLY COMPLETE — NOT READY TO CLAIM FULL PAYMENT RECOVERY.**

No production publication, edge-function deployment, database migration application, merchant credential modification, customer alert, live test record, or real payment was performed. There was no manual repository push.

## Implemented

- Homepage defaults to One Way; explicit valid URL trip types override context. Context helper supports airport, round-trip, and local page types. Existing destination pages hand off to the homepage widget; they were not rewritten.
- Local selection starts at the existing 8hr/80km package. Enum classification currently uses ≤6 hours `halfday`, 7–12 hours `fullday`, pending the owner question. Package keys and pricing authority unchanged.
- Luxury toggles a premium preference while preserving journey type. Quotation filters the existing catalogue to Premium SUV (Crysta/Hycross), requires an explicit Select action, and retains its existing round-trip-only restriction. Fortuner was not added: no Fortuner booking inventory row exists in the inspected data. No automatic Round Trip conversion or arbitrary UUID.
- Inline location, coordinate, date/time, rental and return validation replaces booking-flow redirects. Explicit in-widget callback retains route, travel date/time, return details, package, preference, flight and passenger/baggage details. No invented coordinates or fare.
- Google Places accepts finite coordinates including zero; callbacks use the latest input handler. Waypoints are memoized and obsolete directions callbacks cannot overwrite a newer route.
- One shared phone normalizer accepts formatted Indian/UK/UAE numbers and up to 15 international digits. Client booking and enquiry payloads are normalized; display input remains editable.
- Booking rejects unsupported enums/missing vehicle selection. Vehicle IDs are looked up by actual category; if lookup is unavailable the existing nullable relationship is retained and the selected category/models are recorded in notes. `bookings` has **no `vehicle_type` column**; its type is represented by the related `vehicles.vehicle_type` and notes. No schema column was invented.
- Submission lock closes the pre-captcha double-click window. A returned booking is retained before notifications/payment; notification promise rejection does not discard it. Error fallback no longer falsely says an unsaved booking succeeded.
- Payment success now requires `{verified:true, paid:true}` from the existing verifier. Signature verification and webhook reconciliation remain untouched. An unconfirmed captured status stays “Checking your payment” without offering a payment retry.

## Exact files changed

1. `src/components/HeroBookingPanel.tsx`
2. `src/components/LocationAutocomplete.tsx`
3. `src/components/RouteMap.tsx`
4. `src/components/HomepageQuickCallback.tsx`
5. `src/components/routes/QuickEnquiryForm.tsx`
6. `src/components/booking/QuoteCallbackForm.tsx`
7. `src/components/booking/RouteCallbackForm.tsx` (new)
8. `src/components/booking/QuotationModal.tsx`
9. `src/components/booking/BookingForm.tsx`
10. `src/lib/bookingRecovery.ts` (new)
11. `src/lib/contactPhone.ts` (new)
12. `src/lib/leads.ts`
13. `src/lib/razorpay.ts`
14. `src/lib/__tests__/bookingRecovery.test.ts` (new)
15. `src/lib/__tests__/paymentStates.test.ts`
16. `audits/booking-recovery/phone-validation.sql` (staged only; not an applied migration)
17. `audits/booking-recovery/verification.md` (this report)
18. `roadmap.md`
19. `AGENTS.md`

## Regression evidence

- Complete Vitest: **392 passed, 1 skipped; 36 files passed** (baseline 377 active + 15 new tests).
- P0 truth-sync: all checks passed.
- Commercial facts: **41/41 passed**, no reported contradictions.
- Regional authority: **48/48 passed**.
- Latest preview build telemetry: **build OK**, 2026-11-29 14:09:28 UTC. No manual build/typecheck run.
- `git diff --check`: passed. Generated commercial/regional report changes were restored to avoid scope expansion.
- Canonical pricing modules, routes, SEO metadata, sitemap and prerender generator unchanged.
- Playwright desktop (default 1280×1800) and mobile (390×844): One Way default; Luxury preserves Airport Transfer; manual route remains; inline guidance and callback displayed; UK/UAE input retained; URL prefilled Airport/Round Trip/Local honored; header telephone and native WhatsApp anchors present; no horizontal overflow or page runtime errors in this flow.
- Screenshots confirmed the actual callback inputs and button on both viewports. No form submitted. Earlier panel screenshot included the required cookie overlay; follow-up callback screenshots dismissed it using Deny.

## Acceptance matrix — do not confuse control checks with persisted flows

| # | Scenario | Evidence / status |
|---|---|---|
| 1 | One Way booking | Default and enum unit checks passed; no actual booking created. BLOCKED persistence. |
| 2 | Airport Transfer | URL selection and Luxury preservation browser checks passed; enum test passed. Full quote/flight/persistence unverified. |
| 3 | Round Trip | URL selection and return fields browser checked; return validation added. Full quote and persistence unverified. |
| 4 | Local Rental | 8hr/80km selected in UI; package enums unit tested. Full booking unverified; duration split awaiting owner confirmation. |
| 5 | Luxury | Journey preservation browser checked; existing Crysta category filter unit tested. Full quotation and selected-vehicle persistence unverified. |
| 6 | Places selection | Finite geometry and missing-coordinate cases unit tested; handler inspected. Real Google dropdown/map end-to-end unverified. |
| 7 | Manual entry/callback | Inline guidance, preserved route, explicit callback, mobile/desktop visibility verified. Actual enquiry insert BLOCKED. |
| 8 | Indian phone | Spaced input normalization unit passed. RPC/table persistence unverified. |
| 9 | International phone | UK/UAE/15-digit formatting unit passed; UK/UAE input browser retained. Full range requires staged backend change. |
| 10 | WhatsApp | Native `wa.me` anchor present on both viewports. External app handoff not executed. |
| 11 | Header Call | `tel:+918428297982` present on both viewports. OS dialer not executed. |
| 12 | Razorpay order | Existing code inspected only. Real order creation NOT RUN. |
| 13 | Failure/cancel | Outcome unit tests pass; existing same-booking recovery inspected; signature-only success rejected. Full gateway/DB status acceptance NOT VERIFIED. |
| 14 | Integrity/persistence | Actual schema/constraints/vehicle rows inspected read-only; no records inserted. BLOCKED by owner restriction. |

## Remaining blockers and risks

1. **Backend phone alignment is not live.** Current booking CHECK counts 10–15 characters including `+`, so a normalized 15-digit international number (16 characters) still fails. Current lead RPC requires at least 10 digits. The staged SQL normalizes booking writes, changes the CHECK (NOT VALID; no historical rewrite), and surgically normalizes the lead RPC including historical-format duplicate comparison. It aborts if the reviewed RPC text changed. SQL has not been applied or database-executed; separate deployment approval and isolated DB tests are required.
2. **Payments need a separate approved shared-service change.** Existing order function creates a fresh provider order on each retry and does not reuse outstanding provider orders. Its update can reset payment state to pending. Existing webhook changes unpaid bookings to `failed`, not the requested pending state; amount/currency reconciliation and concurrent retry protection need verification. These services were not rewritten/deployed because the same instance serves production and deployment is expressly prohibited. Do not claim duplicate successful-payment guarantees.
3. **Merchant website configuration unverified.** Owner must confirm both production domains with the active Razorpay account. No available workspace Razorpay connector was found; existing legacy secret-based integration was left intact. Do not bypass risk checks, migrate credentials or initiate payments without separate approval.
4. **Actual persisted acceptance is blocked** by explicit “No live test records.” Tests/mocks are not represented as real persisted bookings. Real payments and real Places selection likewise remain unverified.
5. **Premium one-way restriction remains intentionally unchanged.** Existing catalogue requires Round Trip for Premium SUV One Way; the switch now returns to the trip fields for return details rather than immediately opening a quote with missing return input. Owner-pinned one-way premium exceptions would be separate scope.

Verdict: **READY FOR REVIEW OF FRONTEND CHANGES; HOLD FULL RECOVERY/PAYMENT ACCEPTANCE AND PRODUCTION DEPLOYMENT.**