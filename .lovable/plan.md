# P0 Booking Flow Fixes — One-Shot Build

Done in one pass using the completed audit, followed by one validation pass.

## What changes for customers
1. **Pickup date and time:** the Trip Planner gets a date picker (no past dates) and the existing time picker. Today's date and 09:00 are no longer filled in automatically.
2. **Trip end:** a new "End Location" choice with two options: "Return to starting point" (the default) or "Different drop-off location", which uses the existing address search. The planner shows an estimated end time: pickup time + driving time on the optimised route + suggested visit time.
3. **Remarks:** the existing notes box gets a new label, "Customer remarks, special requests, feedback or suggestions", and a short placeholder. It still saves to the same place.
4. **Trip summary:** when the booking comes from the planner, the booking form shows the pickup date, time and location plus the trip end destination and estimated end time.
5. **Crysta booking:** the database gets a real Toyota Innova Crysta vehicle record (6 passengers, ₹21/km rate field, the description you specified). Crysta bookings then use its genuine ID. The fake "crysta-virtual" ID can no longer reach a booking.

## Files (approved scope only)
- `src/components/planner/TripPlannerBuilder.tsx`
- `src/components/booking/BookingForm.tsx`
- `src/components/booking/QuotationModal.tsx`
- One new database migration

Not touched: pricing.ts, premiumVehicleTariff2026.ts, HeroBookingPanel, RouteMap, LocationAutocomplete, TimePicker, chennaiAttractions, floating buttons/assistants, telemetry, MCP and existing migrations.

## Technical details
- **Migration:**
  - (a) `INSERT INTO public.vehicles (name, vehicle_type, pax, rate_per_km, description) SELECT ... WHERE NOT EXISTS (vehicle_type='crysta')`, so it never creates a duplicate and the ID comes from `gen_random_uuid()`.
  - (b) `CREATE OR REPLACE FUNCTION create_public_booking`, identical to the current function except that vehicle_id becomes `CASE WHEN payload->>'vehicle_id' ~* '^[0-9a-f]{8}-...-[0-9a-f]{12}$' THEN (...)::uuid ELSE NULL END`. The foreign key stays as it is. The migration tool normally sends row inserts through a separate data path. If it rejects the seed insert, I will run the same idempotent insert as a data operation and report it.
- **Planner:**
  - Adds `pickupDate` state (input type=date, min=today in local time) and `pickupTime` via TimePicker.
  - Booking stays disabled until both are set.
  - The `endMode` state is 'return' | 'custom'. With 'custom', the chosen place becomes the route destination and the last item in `dropoff_locations`. `pickup_locations` is unchanged.
  - End time = pickup datetime + route duration + the sum of `visitMinutes`.
  - `tripDetails` gets `endLocation` and `estimatedEndTime`.
  - The fare still comes only from `calculateFare('8hr-80km')`.
- **BookingForm:**
  - Label and placeholder change on the existing notes field. `special_notes` is unchanged.
  - Conditional Trip End rows appear in the summary when `tripDetails.estimatedEndTime` or `endLocation` is present.
  - Defensive guard: `vehicle_id` is sent only if it matches the UUID pattern, otherwise null. This sits inside BookingForm's payload line only.
- **QuotationModal:** the virtual Crysta card is removed from the selectable list. If the database has no Crysta row, Crysta is not offered for booking (it can still be requested through the callback). The fare display and pricing logic are unchanged.
- **Validation (one pass):** targeted typecheck, plus searches confirming that the hardcoded date and "09:00" are gone, "crysta-virtual" is not in the booking path, and the pricing files are unchanged. A database query confirms the Crysta row and the updated function. Then I stop and give the A–K report.
