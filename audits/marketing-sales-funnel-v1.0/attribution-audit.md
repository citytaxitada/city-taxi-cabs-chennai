# Attribution Audit

## Can a lead be attributed to…?

| Attribution dimension | Possible today | Evidence |
|---|---|---|
| Landing page | **No** | No column, no capture |
| Route / location | Partial — only the typed pickup/drop text, not the page the visitor came from | `pickup_locations` / `dropoff_locations` JSON |
| Service | Yes | `service_type` enum on every row |
| Campaign / UTM | **No** | No UTM parsing anywhere in `src/` |
| Organic vs paid | **No** in the booking record; GA4 has session-level channel data but it cannot be joined to a booking | OBSERVED |
| Google Business | **No** | GBP calls never reach the site |
| Direct / referral | GA4 session-level only, unjoinable | OBSERVED |
| AI / LLM search | **Not technically observable** | Referrer is usually absent from AI surfaces |
| Device | **No** in the booking record; GA4 only | OBSERVED |
| Time to convert | Partial — `created_at` vs `pickup_date` gives lead time, not decision time | OBSERVED |

## Structural cause

`bookings` was designed as an operational record, not a marketing record. The `create_public_booking` RPC payload (as constructed in `BookingForm.tsx` and `HomepageQuickCallback.tsx`) carries only trip and customer fields. Nothing in the client reads `document.referrer`, `location.search` or a stored first-touch cookie. Consequently the **join key between GA4 session data and the booking table does not exist** — there is no client ID, session ID or lead ID shared between the two systems.

This is the single decision that makes source-level, campaign-level and landing-page-level conversion unmeasurable, and it is the root cause behind most of the P0 items in `priority-gaps.md`.

## WhatsApp and phone context handoff

- WhatsApp links are static `wa.me` URLs. Where a prefilled message exists it is generic; the audit found no route-specific or fare-specific prefill pattern applied consistently across route pages.
- `tel:` links carry no context by nature.
- Result: an agent answering a call or WhatsApp message has **no idea which page, route, service or campaign produced the contact** unless they ask. Any source data collected verbally is not entered anywhere structured.

## What is measurable without any change

- Service-level volume, value and completion (from `service_type` + `status` + `total_fare`).
- Route-level demand, from the free-text pickup/drop JSON (requires normalisation; text is user-typed and inconsistent).
- Lead time (`pickup_date - created_at`).
- Booking-to-invoice progression.
- Site-wide traffic volume via `daily_visitors` and GA4 (aggregate only).
