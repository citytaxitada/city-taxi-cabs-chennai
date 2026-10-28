# Fix vehicle selection in the booking flow

## Goal
The "choose your vehicle" step always shows four categories, even when the database is empty or unreachable, and moves the customer on to their details with nothing lost.

## Categories shown
- **Sedan** — Maruti Suzuki Dzire / Hyundai Aura / Toyota Etios
- **SUV** — Ertiga / Innova / Kia Carens
- **Premium SUV** — Innova Crysta / Innova Hycross (Round Trip only)
- **Maxi Cab** — 12 / 18 / 21-seater Tempo Traveller (Round Trip only)

Seats and luggage come from the existing fleet list, not new numbers.

## Behaviour
1. The car list comes from the app itself. It does not depend on the database. No database tables are created or changed.
2. If a customer picks Premium SUV or Maxi Cab on a one-way trip, a clear prompt asks: "This vehicle is available for Round Trip only. Switch to Round Trip?"
   - **Switch**: trip type changes, all pickup, drop, date, time, distance and duration stay as entered, and the price is worked out again only after this confirmation.
   - **Cancel**: nothing changes and the vehicle stays unselected.
3. Selecting a car moves on to customer details with pickup, drop, distance, duration and service details kept. Going back returns to the vehicle step with everything still filled in.
4. Fare rules stay as they are: Sedan ₹15/14 per km, SUV ₹22/18 per km, pinned fares and minimums. Nothing new is invented.

## Images
- Reuse the existing images for Hyundai Aura, Innova Crysta and Tempo Traveller.
- For any category without a confirmed official image (Sedan lineup photo, SUV, Hycross), show a clearly labelled placeholder ("Representative image unavailable"), never a photo of a different car.
- Model names and seat counts come only from the existing fleet list.

## Testing
- Run `bunx vitest run`, plus new tests for: all four categories appear with no database data; Round Trip only on one-way asks for a switch; details are kept after switching.
- Browser test on desktop (1280px) and mobile (390px): enter the trip, pick each category, confirm the switch prompt, reach customer details, check that fields are kept. No real booking or payment is submitted.
- Report the exact files changed and the results. No publish.

## Technical details
- New `src/data/vehicleCatalogue.ts`: 4 categories, models, `roundTripOnly`, image or placeholder, seats from `vehicleCapacity.ts`.
- `src/components/booking/QuotationModal.tsx`: render from the catalogue. Database `vehicles` rows only add an id when they are present; an empty or failed query never empties the list. Add the switch-to-round-trip confirm dialog, and defer fare recalculation until it is confirmed.
- `src/components/booking/BookingForm.tsx`: accept the trip-type switch callback and keep state across back/forward.
- New test `src/lib/__tests__/vehicleCatalogue.test.ts`.
- Admin and `VehiclesManager` stay as they are.
