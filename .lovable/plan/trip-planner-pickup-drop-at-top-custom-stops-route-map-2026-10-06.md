# Trip Planner — Pickup/Drop at top, custom stops, route map

Scope: modify `src/components/planner/TripPlannerBuilder.tsx`, create `src/components/planner/TripPlannerMap.tsx`. No other file is touched.

## Builder changes
1. **Trip Setup card (first):** Pickup (the existing start chips plus a `LocationAutocomplete` that is always visible; typing in it switches to a custom pickup with address and coordinates) and Drop ("Return to starting point" default / "Different drop-off location" with autocomplete). These sit side by side on desktop and stack on mobile. Date and Time follow in the same card. The separate "Pickup & trip end" card is removed.
2. **Choose Places:** the curated catalogue stays. A new "Add Custom Stop" autocomplete plus an Add button adds `{id, name, lat, lng, suggestedVisitMinutes: 30}` to a local `customStops` state. The cart combines attractions and custom stops, and each one can be removed.
3. **Routing:** the existing DirectionsService call stays unchanged in shape: `optimizeWaypoints: true`, origin = pickup, destination = drop or pickup, and the waypoints are the combined cart. The order comes from `waypoint_order`. Km and minutes are summed over every leg. The full `DirectionsResult` is stored in the route state.
4. **Invalidation:** any change to pickup, drop, attraction or custom stop clears the route (this already happens for most, and is added for the rest).
5. **Result order:** summary (pickup, drop, places, overall km, driving, visit, total), then the disclaimer (exact text), then `<TripPlannerMap>`, then the numbered itinerary, then vehicle and fare (`calculateFare`, unchanged), then Book / WhatsApp. `tripDetails` keeps the same structure.

## TripPlannerMap.tsx
- Props: `directions: google.maps.DirectionsResult`, `pickupLabel`, `dropLabel`, `stopNames: string[]` (in optimized order).
- It creates a `google.maps.Map` in a `Card className="w-full h-[280px] md:h-[350px] overflow-hidden relative"` and a `DirectionsRenderer` with `suppressMarkers: true` and `setDirections(directions)`. The map is fitted to the route bounds.
- It places plain `google.maps.Marker` markers from the legs: P at the start of leg 0, 1..n at each leg end except the last, and D at the end of the last leg. Old markers are cleaned up whenever the directions change.
- It makes no DirectionsService call and no distance calculation.

## Validation (one pass)
A targeted typecheck, plus rg checks: only the 2 files changed, `optimizeWaypoints: true` and `waypoint_order` are present, there is no `DirectionsService` in TripPlannerMap, and the disclaimer string exists. Then the A–J report, and stop.
