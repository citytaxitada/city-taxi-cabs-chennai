# Sales Funnel Audit

## State model: requested vs implemented

| Requested state | Implemented? | Evidence |
|---|---|---|
| LEAD | **No** | No lead table; leads are written as `bookings` rows with status `pending` |
| ENQUIRY | **No** | Contact form persists nothing; callbacks are indistinguishable from bookings except by synthetic email |
| QUOTED | **No** | A quote is computed client-side and shown in `QuotationModal`; it is never persisted as a state. `total_fare` is set only at booking submit |
| CONFIRMED | Partial | Enum value exists; **0 live rows currently in `confirmed`** |
| COMPLETED | Yes | 11 live rows |
| CANCELLED | Yes | 19 live rows, **0 with a reason** |

The `booking_status` enum carries 11 values (`pending, confirmed, cancelled, completed, assigned, driver_accepted, driver_reached, passenger_onboard, trip_started, refunded, no_show`). Only three appear in data (OBSERVED). The operational states between confirmation and completion are defined but unused, so trip-execution progress is not measurable.

## Assignment and ownership

- **No sales owner field.** `bookings` has `edited_by` and `cancelled_by` (auth users) but no assigned agent, so "who owns this lead" is not recorded (OBSERVED).
- **Driver assignment exists** (`driver_name`, `driver_phone`, `driver_vehicle_number`, `cab_number`, `driver_fleet` table) and is used on 14 rows — this is the only working assignment mechanism, and it is operational rather than commercial.
- **Notification is the de-facto routing.** `send-booking-notification` on insert, plus `check-pending-bookings` escalation via `pending_alert_stages` / `pending_alert_log`. This is a genuine safety net for unactioned bookings (OBSERVED) and is the strongest part of the funnel.

## Follow-up and activity visibility

| Signal | Present |
|---|---|
| Follow-up attempts logged | No |
| Lead ageing | Only derivable as `now() - created_at` on a pending row |
| First-response time | **Not measurable** — no contacted-at timestamp |
| Conversion history per lead | No |
| Notes | `internal_notes`, `customer_notes`, `driver_notes`, `edit_remarks` free-text fields exist (unstructured) |
| Audit trail | `activity_logs` records booking create/update/status-change/cancel with old/new JSON — good for compliance, not designed as a sales-activity log |

**Conclusion:** all sales work performed on the phone or WhatsApp is invisible to the system. The only recorded state transition is the final status flip made in the admin console.

## Cancellation / lost-demand analysis

- 19 of 31 live bookings cancelled (61%).
- `cancellation_remarks` populated on **0** rows despite the column existing and the admin dialog exposing it.
- Lost demand therefore cannot be segmented by reason. It *can* be segmented by service type, route text, fare and lead time (all present on the row) — see `route-service-funnel-matrix.csv`.
- Quoted value of cancelled demand: ₹47,443 across 19 rows (₹30,193 one-way + ₹9,840 airport + ₹7,410 round trip).

## Verdict

The sales layer is **operationally functional but commercially unmeasured**. Nothing prevents a booking from being served; almost everything prevents the business from explaining why 61% of recorded demand did not convert.
