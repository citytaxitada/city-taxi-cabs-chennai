# Final 60/60 Blocker — Chennai Airport ↔ Sri City

Correct only the owner-confirmed Airport–Sri City travel-time fact, then rerun the complete existing 60-page verification gate. Do not start another URL batch or alter unrelated commercial facts.

## 1. Establish one shared Airport–Sri City time fact

- Record the bidirectional `CHENNAI_AIRPORT_SRI_CITY` duration as **about 2 hours 30 minutes** / 150 minutes alongside the existing canonical 90 km route fact.
- Record the standard route as **NH16 / Chennai–Nellore corridor**.
- Record the qualification: **ORR via Nallur Toll Plaza may be selected to avoid traffic/time; actual travel time may vary slightly with traffic and road conditions.**
- Keep the existing owner-confirmed fares and all-inclusive policy unchanged.

## 2. Synchronize only connected Airport–Sri City surfaces

Update every confirmed old-duration occurrence tied to this route, including:

- `/chennai-airport-to-sri-city`: first answer, badges/highlights, FAQ, metadata, social metadata, and FAQPage/schema output.
- `/sri-city`: Airport–Sri City answer, highlights, FAQ/schema, and metadata where the airport duration appears.
- The reverse Sri City → MAA relationship and shared corridor/route facts.
- Generated prerender entries and raw HTML for both in-scope pages.
- `llms.txt` and route/MCP-readable facts where this route’s duration is exposed.

Remove **2 hours** and **2 hours 15 minutes** only when they describe Chennai Airport (MAA) ↔ Sri City. Preserve unrelated two-hour values for other origins and destinations.

## 3. Add regression protection

Add focused assertions that:

- The canonical duration is 150 minutes and displays as “about 2 hours 30 minutes.”
- Forward and reverse route facts use the same duration, NH16 corridor, ORR option, and traffic qualification.
- React content, FAQ/schema, prerender metadata/content, and AI-readable facts contain no old Airport–Sri City duration.
- Booking and quotation still return the existing fixed fares, 90 km, and all-inclusive status in both directions without changing any fare.

## 4. Full verification gate

Run and report:

1. All 263 automated tests, including the new regression checks.
2. Fare-truth audit.
3. Commercial-facts audit.
4. Typecheck.
5. Fresh production build.
6. Generated-page validation and raw-versus-rendered checks for the changed pages.
7. The existing full 60-URL matrix, including connected reverse routes, service/location relationships, internal spokes, metadata, schema, FAQs, prerender, canonical/indexability, and commercial truth.
8. A final Airport → Sri City and Sri City → Airport booking/quotation check for all published vehicle fares, 90 km, all-inclusive status, and the corrected duration where exposed.

## Completion rule

Report **“60/60 PASS — ready for publication”** only if every gate passes. Otherwise report the exact remaining blocker and do not publish.

## Technical details

Likely correction points confirmed by inspection are `src/data/canonicalFacts.ts`, `src/data/clusterLegFacts.ts`, `src/data/sriCityHubPages.ts`, `src/pages/SriCity.tsx`, `scripts/vite-plugin-prerender.mjs`, and `public/llms.txt`. The shared page template already derives FAQPage JSON-LD from the hub-page FAQ data, while route/MCP tools derive duration from canonical route facts.
