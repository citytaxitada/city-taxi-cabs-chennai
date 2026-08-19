# Chennai Airport P0/P1 Factual Correction Sprint

Implementation limited to the verified P0/P1 corrections. No new pages, no new URLs, no redesign, no strategy change.

## Confirmed current-state findings (from reads done now)

- Terminal contradictions are real and concentrated:
  - `src/pages/ChennaiAirportDropTaxi.tsx` (lines ~27, ~133) states "Terminal 1 (international)", "Terminal 4 (domestic)", "Terminal 2 (domestic)" — directly inverted vs AAI.
  - `src/pages/ChennaiToPondicherryTaxi.tsx`, `src/pages/ChennaiAirportToPondicherryTaxi.tsx` (×2), `src/pages/PondicherryToChennaiTaxi.tsx`, `src/pages/AirportTransfers.tsx`, `src/data/sriCityHubPages.ts`, `src/data/reverseRouteContent.ts` (2 places), `src/data/blogPosts.ts` state "Terminal 4 (International)".
  - `src/data/blogPosts.ts:273` asserts a T3 domestic operation plus a "350-metre covered walkway" and "5-minute shuttle" — unsupported.
  - `src/data/clusterQueryIntent.ts` and `src/pages/Sullurupeta.tsx` claim a standby fleet at "T1, T2, T3 and T4" with 10–15 minute dispatch.
- Pickup guidance: no `MLCP` reference exists anywhere in source, and no "Flag Pole" string exists. Current content instead sends customers to "arrivals gate / arrivals exit / designated taxi bays / Pickup Zone" — unsupported specific locations.
- `₹185` appears exactly once, at `src/data/destinationKnowledge.ts:245`, and it is a **Bengaluru (BLR)** claim ("Terminal 2 Bay 7"), not Chennai. It still fails the charge-provenance test and includes an unsupported bay claim.
- 22 source occurrences match real-time / live flight-tracking or auto-adjust phrasing.
- Broad on-demand 24/7 airport availability claims exist in `clusterQueryIntent.ts`, `Sullurupeta.tsx`, `AirportTransfers.tsx`, `Services.tsx`, `Contact.tsx`.

## What will change

### P0-1 Terminal allocation
Establish one authoritative constant set (T1 Domestic, T2 International, T4 Domestic) in a small shared fact module and correct each flagged occurrence contextually — no global string replace. Where a file names T3 as a current operating terminal, remove the claim rather than reassign it. Unsupported inter-terminal walkway/shuttle specifics are removed.

### P0-2 Pickup location
Replace unsupported "arrivals gate / arrivals exit / designated taxi bay / Pickup Zone" instructions in airport-pickup contexts with the AAI-aligned concept:
"For pre-booked cab pickup, follow the current airport pickup instructions for West MLCP; terminals are connected to West MLCP and cab service counters are near its ground-floor entrance. PRM and senior-citizen passengers may continue to be picked up at the arrival kerb."
Name-board / driver-contact wording is retained but reframed as a City Cabs procedure (B-type), not an airport rule. No exact bay, floor or kerb is asserted.

### P0-3 ₹185 / airport charges
Remove the unsupported ₹185 entry-fee amount and the "Terminal 2 Bay 7" instruction from `destinationKnowledge.ts`, replaced with neutral wording: applicable airport entry/parking charges are disclosed in the quotation where applicable. No substitute number is invented. Airport-authority charges and City Cabs pricing policy are kept as separate sentences wherever both appear.

### P1-4 Flight monitoring
Rewrite the 22 over-broad occurrences to: "Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide." Remove implications of automatic tracking of every booking, guaranteed real-time tracking, and automatic pickup-time adjustment.

### P1-5 24/7 wording
Convert unrestricted on-demand claims (standby fleet, "dispatched in 10–15 minutes", "even at 2 AM") to: "Pre-booked airport trips are serviced 24/7, subject to booking confirmation."

### Untouched by design
Fares, route content, URLs, metadata, headings, homepage trust/review corrections, the five frozen knowledge assets' route/fare data, and all non-airport content. No Review or AggregateRating schema is added. No 2022 trip ratios or the 986 figure are published.

## Technical notes

- New `src/data/airportFacts.ts`: terminal map, pickup guidance string, charge-disclosure string, flight-monitoring string, 24/7 string — used where components can import; static prose files are edited in place with the same wording.
- New `scripts/audit-airport-regression.mjs` implementing checks A–I from the brief (terminal consistency, no contradictions, no ₹185, no obsolete pickup phrasing, no live-tracking/auto-adjust claims, no unrestricted 24/7 airport claim, no Review/AggregateRating schema, fare-number diff guard, no reintroduced 1.8 lakh / 1.2 crore / 5 lakh claims). Runs against `src/` and generated `dist/`.
- Verification: production build, grep `dist/` for old terminal pairings, `₹185`, obsolete pickup phrasing and tracking language; JSON-LD validation; existing audit suite; confirm no URL or metadata deltas.
- Final report returns items A–N. Sprint stops after this; no GEO/AIO expansion follows automatically.
