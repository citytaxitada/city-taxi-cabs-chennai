# Trip Planner — Creative, Colourful & Trust-Building Design (presentation only)

Scope: `src/components/planner/TripPlannerBuilder.tsx` and `src/components/planner/TripPlannerMap.tsx` only. Changes are to classes, layout wrappers, icons and labels only.

## Not changed
Route calculation, waypoint order, distance and time sums, `calculateFare`, booking and WhatsApp payloads, Google Maps loading, state and data structures, the disclaimer text, and every other file. If a visual item needs a third file (for example new CSS tokens) or a logic change, it is skipped and reported, not added.

## Visual changes
1. **Step cards:** numbered step badges (1 Trip setup, 2 Choose places, 3 Your route, 4 Fare and book), a soft gradient header strip using the existing `primary`/`secondary` tokens through Tailwind opacity (`from-primary/10 to-secondary/10`), and neutral card bodies with no brand borders by default.
2. **Trip setup:** Pickup and Drop shown as two colour-coded panels (P blue, D red) with lucide icons. Date and Time sit in a single row on desktop. Touch targets stay at least 48px.
3. **Place catalogue:** colourful category chips, a selected state with a `ring-primary` highlight and a check icon, the visit time shown as a small badge, and the custom-stop input styled as a dashed "add" tile.
4. **Cart:** numbered pill list with remove buttons (at least 48px).
5. **Route summary:** 4 stat tiles (Distance, Driving, Visit, Total) with icons and tinted backgrounds.
6. **Disclaimer:** the exact text is kept, styled as a calm muted note with an Info icon, placed directly above the map.
7. **Map:** rounded card with a subtle shadow and a small legend (P Pickup · 1..n Stops · D Drop) rendered in JSX. Marker logic is unchanged.
8. **Itinerary:** vertical timeline with a connector line and numbered dots.
9. **Trust and CTA:** a trust row with only existing, verified claims (24/7, fixed package fare from the tariff, WhatsApp support). No new claims are added. "Book This Trip" is a bold primary button and WhatsApp is a secondary button using the existing `whatsapp` token. The disabled and loading labels are unchanged.

## Validation (one pass)
- Targeted typecheck on the two files.
- A diff check that only these 2 files changed.
- rg checks: the disclaimer string still exists, `optimizeWaypoints: true`, `waypoint_order`, `calculateFare` and `useGoogleMaps(true)` are still present, and no hardcoded colour classes (`text-white`, `bg-[#`) were added.
- If anything fails, stop and report it. No full test suite.
