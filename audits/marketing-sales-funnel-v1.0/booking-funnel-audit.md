# Booking Funnel Audit

## Path trace (OBSERVED)

1. Visitor lands on any page → hero panel is present on the homepage; route/locality pages route their CTAs back to the homepage booking section (per established route-modal behaviour).
2. Service type + pickup/drop with Google Places autocomplete → distance callback sets an **estimated** fare.
3. `Search` → validation gates → `funnel_search_clicked` → `QuotationModal`.
4. Quotation modal loads vehicles from the database and prices them with `calculateFare` from `src/lib/pricing.ts` (canonical) → vehicle selection → `funnel_vehicle_selected`.
5. `BookingForm` → `funnel_booking_submitted` → `create_public_booking` RPC (SECURITY DEFINER, sanitising trigger, reference generator) → returns `id`, `booking_reference`, `notification_token`.
6. `send-booking-notification` invoked with the token → confirmation modal shows the reference → `funnel_booking_succeeded`.
7. Admin sees the row; status is advanced manually; driver fields filled; invoice sent on completion.

## Friction and transition findings

| # | Finding | Severity |
|---|---|---|
| 1 | **Pre-quote estimate is hardcoded.** `HeroBookingPanel.tsx:230-262` contains its own airport slab table and outstation base/per-km constants instead of calling `src/lib/pricing.ts`. The binding quote in the modal is canonical, so customers are not mis-charged, but the two can disagree and the panel's copy of the tariff will silently go stale. | P1 |
| 2 | **Email is mandatory on the full booking form** while the callback path fabricates one. Phone-first users are pushed to the low-information path. | P2 |
| 3 | **Hard gates remain on service type, date/time and rental package**; only the coordinate and distance gates were softened to the callback fallback. A visitor blocked on date/time simply stops. | P2 |
| 4 | **No resume/duplicate protection.** Reloading after a submit failure can create a second row; there is no dedupe on phone + date + route. | P2 |
| 5 | **Confirmed state unused.** With 0 rows in `confirmed`, the jump is pending → completed/cancelled, so the confirmation step of the funnel is not observable. | P1 |
| 6 | **Payments are wired but unused.** 0 rows in `payment_orders`; `payment_status` is set on every booking but no online transaction has been completed. Payment is therefore an offline step outside the measured funnel. | P1 (measurement), not a defect |
| 7 | **Route/locality pages do not carry context into the booking record.** A booking started from `/chennai-to-tirupati-cab` is stored with typed location text only — no landing-page field. | P0 (attribution) |

## Segment comparison (OBSERVED)

| Segment | Completed | Cancelled | Completion rate | Avg completed fare |
|---|---|---|---|---|
| Airport transfer | 4 | 4 | 50% | ₹2,100 |
| Outstation round trip | 2 | 1 | 67% | ₹12,583 |
| Outstation one-way | 4 | 14 | **22%** | ₹2,807 |
| Fullday | 1 | 0 | 100% | ₹0 (incomplete record) |

**High-value funnel (airport + round trip):** 6 completed of 9, ₹36,566 realised. Healthiest segment; round trip carries by far the highest value per booking.

**Weak funnel (one-way outstation):** 14 cancellations worth ₹30,193 quoted. The leak is confirmed and concentrated here. Its **cause is NOT DETERMINABLE** from present data: no cancellation reason, no source, no contacted-at timestamp, and the 18 zero-fare callback rows sit in the same table and may themselves be closed as "cancelled" by staff, which would inflate this figure. Distinguishing genuine lost trips from cleaned-up callback placeholders is not possible today.

## Sample size caveat

31 live rows over 7 months is a small base. Every rate in this report is directional, not statistically reliable. Do not treat the 22% one-way completion rate as a stable metric.
