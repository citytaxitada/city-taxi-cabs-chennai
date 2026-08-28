# Tracking Integrity Audit

## What exists

1. **GA4** — property `G-7RMK0VW792`, injected in `index.html` by a deferred loader that fires on the first of: `pointerdown`, `keydown`, `scroll`, `touchstart`, or `requestIdleCallback`/6s after `load`. Deliberate, for PageSpeed.
2. **`src/lib/funnelTelemetry.ts`** — `trackFunnel(event, payload)` pushes to `dataLayer` and calls `gtag('event', 'funnel_<name>')`, swallowing all errors.
3. **Visitor counters** — `visitors` / `daily_visitors` tables with RPC increments and a `track-visitor` edge function.
4. **`activity_logs`** — server-side audit of booking create/update/status/cancel.

## Implemented funnel events

| Event | Fired from | Notes |
|---|---|---|
| `funnel_search_blocked` (6 reasons) | HeroBookingPanel | Good abandonment diagnostics |
| `funnel_search_clicked` | HeroBookingPanel | |
| `funnel_vehicle_selected` | HeroBookingPanel | Carries vehicle + price |
| `funnel_booking_form_opened` | HeroBookingPanel | |
| `funnel_booking_submitted` | BookingForm | |
| `funnel_booking_failed` | BookingForm | Carries error code |
| `funnel_booking_succeeded` | HeroBookingPanel | Carries reference |
| `funnel_quick_callback_submitted` | HomepageQuickCallback | |
| `funnel_quote_shown` | **declared in the type union but never fired** | Dead event |

## Integrity findings

| # | Finding | Severity |
|---|---|---|
| 1 | **Events can fire before GA4 exists.** `trackFunnel` pushes to `dataLayer` only `if (Array.isArray(window.dataLayer))`; before the deferred loader runs, `dataLayer` is undefined and the event is **silently dropped**, not queued. A fast user who lands and immediately submits the callback form is not counted. All `funnel_*` totals under-report by an unknown amount. | P1 |
| 2 | **`funnel_quote_shown` is never emitted**, so the quote step — the most important abandonment boundary — is missing from the event stream. | P1 |
| 3 | **No CTA events at all** for `tel:`, `wa.me`, chatbot open, voice-assistant open, or contact-form submit. | P0 |
| 4 | **No GA4 conversion/purchase event** with value. Booking value never reaches GA4, so revenue-weighted reporting and any future Ads optimisation are impossible. | P1 |
| 5 | **Dual counting risk:** `funnel_booking_succeeded` is emitted client-side only; a booking created but with a failed client callback would be missing from GA4 while present in the DB, so GA4 and DB totals will never reconcile. | P2 |
| 6 | **No duplicated events observed.** Each event has exactly one call site (verified by grep). | PASS |
| 7 | **Visitor counter is independent of GA4** and counts differently (server RPC vs client tag). Two traffic numbers exist that will not agree; neither is labelled authoritative. | P2 |

## Security check on tracking

- No PII is passed into `trackFunnel` payloads — only service type, distance, vehicle, price and booking reference (OBSERVED). Booking reference is a low-sensitivity identifier but is nonetheless a customer-linked value leaving to a third party; flagged as informational, not a violation.
- No customer name, phone or email is sent to any analytics surface (VERIFIED by reading every call site).
