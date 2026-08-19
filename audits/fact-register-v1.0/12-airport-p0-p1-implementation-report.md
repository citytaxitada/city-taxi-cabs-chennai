# 12. Chennai Airport P0/P1 Factual Correction Sprint — Implementation Report

Executed 2026-08-19. Scope limited to the verified P0/P1 airport corrections. No new pages, URLs, metadata or design changes.

## A. P0 claims corrected — 118
Terminal allocation (94), pickup location (23), ₹185 entry fee (1).

## B. P1 claims corrected — 63
Flight-monitoring wording (44), 24/7 availability wording (5), airport parking/entry/access charge wording (14).

Total text corrections applied: **181** across four contextual passes (no blind global replacement; every rule was matched against inspected source strings).

## C. Files changed — 29
`src/data/airportFacts.ts` (new), `scripts/audit-airport-regression.mjs` (new),
`src/data/reverseRouteContent.ts`, `src/data/blogPosts.ts`, `src/data/pondyAiStacks.ts`,
`src/data/sriCityHubPages.ts`, `src/data/destinationKnowledge.ts`, `src/data/clusterQueryIntent.ts`,
`src/data/knowledgeEvidence.ts`, `src/data/eeatFacts.ts`, `src/data/routeContent.ts`,
`src/components/FAQ.tsx`, `src/components/Services.tsx`, `src/components/VoiceAssistant.tsx`,
`src/components/HeroBookingPanel.tsx`, `src/components/booking/BookingForm.tsx`,
`src/components/routes/PondyAirportConnectivity.tsx`, `src/pages/AirportTransfers.tsx`,
`src/pages/ChennaiAirportDropTaxi.tsx`, `src/pages/ChennaiAirportToPondicherryTaxi.tsx`,
`src/pages/ChennaiToPondicherryTaxi.tsx`, `src/pages/ChennaiToPondicherryOneWay.tsx`,
`src/pages/ChennaiToPondicherryTourPackage.tsx`, `src/pages/ChennaiToTrichyLanding.tsx`,
`src/pages/PondicherryToChennaiTaxi.tsx`, `src/pages/Contact.tsx`, `src/pages/FAQPage.tsx`,
`src/pages/Sullurupeta.tsx`, `src/pages/DropTaxiChennai.tsx`, `src/pages/OneWayCabChennai.tsx`,
`src/pages/NightTaxiChennai.tsx`, `src/pages/LuxuryCarRental.tsx`,
`src/pages/ReliableCabBookingServiceAlias.tsx`, `src/pages/HotelComparison.tsx`, `public/llms.txt`.

## D. Terminal contradictions removed
Corrected to the AAI current mapping **T1 = Domestic, T2 = International (Anna International Terminal), T4 = Domestic**:

- "Terminal 4 (International)" / "T4 international" — 11 prose occurrences.
- "Terminal 1 (international)" / "Terminal 2 (domestic)" in `ChennaiAirportDropTaxi.tsx` — 2 occurrences (FAQ answer + long-form body).
- Structured terminal tables and `{terminal, use}` records across the five knowledge assets — 16 records.
- "Terminal 2 (Arrivals)" / "T2 kerbside for all arrivals" framing — 9 occurrences.
- T3 asserted as a current operating terminal (`blogPosts.ts`, `clusterQueryIntent.ts`, `Sullurupeta.tsx`, `Contact.tsx` address/schema, `Contact.tsx` copy) — 6 occurrences removed.
- Unsupported "350-metre covered walkway" / "5-minute shuttle" inter-terminal claims removed.
- Terminal recommendation logic ("book to Terminal 4" for international) inverted to Terminal 2.

## E. Pickup instructions corrected
All general-customer instructions that named an unsupported physical point (arrivals gate, arrivals exit, arrivals hall, terminal exit, designated taxi bays, T2 kerbside lane, "Pickup Zone opposite the Arrivals exit, beyond the kiss-and-fly lane", Pondicherry connectivity "Gate 3"/"Gate 5") now read:

> Follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.

Classification applied: A (AAI rule) = West MLCP arrangement; B (City Cabs procedure) = name board, driver contact, PNR/terminal confirmation — retained but never presented as an airport regulation; C (exception) = PRM/senior-citizen arrival-kerb pickup, preserved everywhere. No exact bay, floor or kerb is asserted. No "National Flag Pole" claim existed in the current codebase.

## F. ₹185 / airport-charge claims corrected
- The single `₹185` occurrence (`src/data/destinationKnowledge.ts`, a **Bengaluru/BLR** claim bundled with "Terminal 2 Bay 7") was removed with no substitute number.
- `HeroBookingPanel.tsx` and `booking/BookingForm.tsx` "Airport Parking/Toll Plaza fee if any will be charged extra" replaced with the disclosure statement: *Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable.*
- "no airport entry or parking fee" / "no airport entry/parking surcharge" (Pondicherry cluster) narrowed to a City Cabs pricing statement ("no additional airport pickup surcharge in the quoted fare") plus the disclosure sentence, keeping airport-authority charges separate from City Cabs pricing.
- "airport parking fees that get passed back to you" removed from `blogPosts.ts`.

## G. Flight-monitoring wording corrected
All real-time / automatic / universal claims ("real-time flight tracking", "live AAI status", "auto-adjusts", "re-positions the driver automatically", "we track all flights in real-time", "Real-Time Flight Tracking System") now read as the owner-approved scope: *Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide.* No airline-integrated or automated-dispatch implication remains.

## H. 24/7 wording corrected
"24×7 standby fleet at MAA terminals", "dispatched in 10–15 minutes", "even at 2 AM", "cab at any hour" replaced with *Pre-booked airport trips are serviced 24/7, subject to booking confirmation.* Generic 24/7 support/booking-channel statements (not implying guaranteed immediate vehicle availability) were left intact.

## I. Fare statements left unchanged
No fare number was altered. Every replacement rule preserved existing ₹ values verbatim; the only monetary value removed was the unsupported ₹185 airport entry fee. `scripts/audit-pricing-consistency.mjs` and `scripts/audit-schema-validation.mjs` (510 URLs, 0 issues) were re-run after the change.

## J. Review schema status
No Review or AggregateRating schema was added. The 4.8 / 76 Google-reviews correction remains intact. No airport-specific customer-praise claim was introduced (zero airport-specific review evidence exists).

## K. Regression-test results
`node scripts/audit-airport-regression.mjs` — 284 source files + 1,024 generated HTML files:

```
PASS [A/B] Terminal allocation consistency (T1/T4 domestic, T2 international)
PASS [C]   No unsupported ₹185 airport entry fee
PASS [D]   No obsolete airport pickup instructions
PASS [E]   No broad automatic / real-time flight tracking claims
PASS [F]   No unrestricted on-demand 24/7 airport availability claims
PASS [G]   No first-party Review / AggregateRating schema
PASS [I]   No reintroduced 1.8 lakh / 1.2 crore / 5 lakh company-volume claims
```

Check H (fare integrity) is covered by the existing pricing-consistency and schema-validation audits.

## L. Production build results
`bun run build` succeeded. Prerender: 244 static HTML files, 0 duplicate titles/descriptions, all titles ≤ 60 chars, routable-path coverage OK, link graph 0 orphans, 1 `<title>` / 1 `<h1>`. Perf budgets within tolerance. Schema validation 510 URLs / 0 issues. Sitemap-canonical audit: 0 www/non-www issues, 0 thin bodies, 0 non-2xx. TypeScript check clean. `dist/` contains no old terminal pairings, no ₹185 airport claim and no obsolete pickup language; page titles, descriptions and URLs are unchanged.

## M. Remaining airport claims requiring manual verification
1. Free-waiting windows (45 / 60 / 90 minutes) differ across pages — needs one owner-confirmed policy.
2. Terminal-wise recommended departure buffers (2 hr 30 min – 4 hr) are first-party operational guidance, not AAI rules — label or confirm.
3. Airline-to-terminal lists (IndiGo, Emirates, etc.) were removed from the corrected sentences but similar lists may still exist in long-form copy; airline allocations change and are not currently sourced.
4. "Terminal parking included" phrasing inside some flat fares needs confirmation of what City Cabs actually pays.
5. Distance and drive-time claims to MAA per corridor remain first-party estimates.
6. AAI citation with an effective date should be attached to the terminal and West MLCP facts in `src/data/airportFacts.ts` when the owner supplies the source URL.

## N. Changes deliberately NOT made
- No new airport pages, URLs, guides or terminal pages (explicitly out of scope).
- No metadata, title, canonical or heading changes.
- No fare, route or knowledge-asset restructuring; the five frozen knowledge assets kept all route/fare content.
- Generic non-airport claims (GPS trip tracking, night-safety automation, insurance cover, city population, generic toll/parking tariff lines) were left untouched — they are outside the P0/P1 airport scope.
- The 2022 trip evidence (2,271 total / 986 airport, 43.4%) was **not** published anywhere; it stays internal.
- No GEO/AIO airport content expansion was started. Sprint stops here.
- One out-of-scope correction was made deliberately because regression check I requires it: the unsupported "1.8 lakh+ rides" claim in `ReliableCabBookingServiceAlias.tsx` was removed (no substitute figure added).

**Note:** this sprint does not certify all 2,066 audited airport claims as verified. Only the defined P0/P1 corrections were implemented.
