# Conversion Pass 1 — Booking prefill, CTA tracking, planner success, duplicate protection

Scope: only the 5 approved files plus one migration and focused tests. No pricing, fares, SEO, schema, metadata, WhatsApp functions, dispatch, invoicing or payment changes.

## 1. Route CTA → booking prefill (`HeroBookingPanel.tsx`)

- On first mount, read `pickup`, `drop`, `serviceType`, `routeId` from the URL.
- Fill the first pickup and drop fields with the text; if `serviceType` matches a known service, preselect it.
- Resolve coordinates with the existing Google geocoding used by the panel (loaded only when params exist, so the normal homepage stays lazy).
- If geocoding fails, the fields stay filled and the existing location-selection UI / existing "no coords" fallback shows — no silent failure.
- Keep `routeId` in state and pass it into the booking form trip details. Existing canonical fare/route locking unchanged.
- No params → current behaviour exactly.

## 2. CTA click telemetry

- `RoutePageTemplate.tsx`: the `scrollToBooking` handler and the reverse-route link fire `trackFunnel("cta_clicked", { source_page, cta_type, route_id, destination })`, and add `routeId` to the navigation URL.
- `MobileStickyCTA.tsx`: Call, WhatsApp and Book buttons fire `cta_clicked` with `cta_type` and source page (new optional `routeId` prop). No visual change.
- Add `"cta_clicked"` and `"validation_failed"` to the event union — this lives in `src/lib/funnelTelemetry.ts`, which is not on the approved list. Alternative without touching it: call `trackEvent("funnel_cta_clicked", ...)` directly (already exported). The plan uses `trackEvent` so no extra file changes.

## 3. Trip Planner success flow (`TripPlannerBuilder.tsx`)

- On booking success: fire `funnel_booking_succeeded` with the reference, close the form, open the existing `ConfirmationModal` with the booking reference and its existing WhatsApp/support CTA. No new confirmation component.

## 4. Form validation / abandonment (`BookingForm.tsx`)

- On Zod failure: `funnel_validation_failed` with `{ step: "passenger_details", reason: <field names only>, route_id, service_type }`. No name/phone/email values.
- On close without a successful submit: `funnel_booking_form_abandoned` with step and route_id.

## 5. Duplicate booking protection

- `BookingForm.tsx`: create one `submission_token` (UUID) when the form opens; reuse it for every retry/double-click of that attempt; include it in the RPC payload. Button already disables while submitting.
- Migration: add nullable `bookings.client_submission_token uuid` with a unique partial index; `create_public_booking` first checks for an existing row with that token and returns its id/reference (notification token null so alerts aren't re-sent), otherwise inserts as today. Rows without a token behave exactly as now, so separate bookings remain possible.

## 6. Tests

- `HeroBookingPanel` prefill helper test (params parsed, no params = empty).
- Telemetry tests: CTA event fires; validation event contains no PII.
- Submission-token reuse test in BookingForm logic.
- DB check: calling the RPC twice with the same token returns the same reference and one row.
- Run once: `bunx vitest run` (project's working test command; `bun test` gives false failures), `tsgo`, build check via logs.

## Technical details

- Files: HeroBookingPanel.tsx, RoutePageTemplate.tsx, MobileStickyCTA.tsx, TripPlannerBuilder.tsx, BookingForm.tsx, one migration, new test files under `src/lib/__tests__/` or `src/components/__tests__/`.
- RPC keeps its signature and return columns; `create_public_booking` body copied from the current version with only the token lookup and column added.
- Final report: changed files, tests, build result, confirmation no other files touched.  
  
APPROVED WITH TWO SAFEGUARDS:
  1. Duplicate-booking protection must be race-safe using the database UNIQUE constraint as the final guarantee. Never rely only on a preliminary SELECT/check.
  2. submission_token represents one booking attempt:
     - reuse for retries/double-clicks of that attempt;
     - generate a fresh token after successful booking or when starting a new booking.
  Otherwise implement the plan exactly as specified.
  Credit-control requirement:
  Do not expand scope, refactor unrelated components, rename existing events globally, redesign UI, or modify unrelated files.