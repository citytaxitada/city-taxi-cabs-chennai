# Chennai One-Day Trip Planner MVP — one-shot build

New page at /trip-planner: pick a start point, then places, then a cart, then the best road route (looping back to the start), then a one-day check, then the existing package fare, then Book / WhatsApp.

## Files
Create:
1. `src/data/chennaiAttractions.ts`: 22 well-known Chennai places (for example Kapaleeswarar Temple, Parthasarathy Temple, San Thome Basilica, Thousand Lights Mosque, Marina Beach, Elliot's Beach, Government Museum Egmore, Fort St. George, Birla Planetarium, Guindy National Park, Semmozhi Poonga, T. Nagar Ranganathan St, Ritchie Street, Phoenix MarketCity, Express Avenue, VGP Universal Kingdom, Arignar Anna Zoo, DakshinaChitra, Valluvar Kottam, Besant Nagar food street, Theosophical Society, Little Mount Church). Each has id, name, category, area, lat/lng, suggestedVisitMinutes, shortDescription and tags. Also 9 start points. The 7 fixed ones have coordinates. "Chennai Hotel" and "Custom Location" use the existing location search. The catalogue is labelled as a curated selection, not a full list.
2. `src/pages/TripPlanner.tsx`: page wrapper with the existing header and footer, plus an SEO title and description.
3. `src/components/planner/TripPlannerBuilder.tsx`: the 4 steps, a category filter, search, selectable cards, the cart with remove buttons and the route summary.

Modify:
4. `src/App.tsx`: one lazy import and one `/trip-planner` route.

No other file is touched. That includes pricing, booking, map and floating-button files, telemetry and the MCP function.

## Behaviour
- Routing: `useGoogleMaps` loads the SDK. A planner-local `DirectionsService.route` call uses `optimizeWaypoints: true`, with origin = destination = start. `waypoint_order` reorders the stops. Distance and duration are summed from the legs. No straight-line distance is used.
- Summary: stop order, road km, driving time, visit time, total time.
- Feasibility: if the total is over 8 h or the distance is over 80 km, the planner shows the warning "This itinerary may be too long for a one-day Chennai tour." It suggests removing stops or asking for a custom quote. The fare then shows "Exact fare required for this itinerary".
- Fare: `calculateFare({ serviceType: "local_package", vehicleType, distanceKm, packageKey: "8hr-80km" })` for Sedan, SUV, Crysta and Tempo. No fares are hardcoded.
- Booking: the existing `BookingForm` opens with tripDetails = itinerary summary, selectedVehicle and quotedPrice. When an exact fare is required, it uses quotedPrice 0 with the "Request Quote" wording.
- WhatsApp: a `wa.me/918428297982?text=` link with start, order, km, drive/visit time, vehicle/package and price if available.

## Validation (one pass)
Typecheck, plus an rg check that the planner files call calculateFare and contain no ₹ fare literals. Then stop and report items A–I.

## Note
The BookingForm handoff for over-limit trips passes quotedPrice 0. If the booking form saves that as a ₹0 booking, it would conflict with the leads rule. In that case I will stop and report rather than change BookingForm. Over-limit trips use WhatsApp only.
