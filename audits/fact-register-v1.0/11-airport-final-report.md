# 11. Chennai Airport Fact Register — Final Report

Generated 2026-08-19 · Chennai Airport Fact Register & Verification Audit v1.0 · **audit-only, no production source modified**.


## A. Totals

| Metric | Count |
| --- | --- |
| Distinct airport claims | **2066** |
| Total occurrences | 2224 |
| Files scanned (source) | 329 |
| Generated `dist/` HTML scanned | 0 |
| Official airport facts (type A) | 644 |
| City Cabs operational facts (type B) | 1136 |
| Customer-facing commercial policy (type C) | 286 |
| Pricing / charge claims | 350 |
| Terminal claims | 276 |
| Pickup claims | 96 |
| Flight-monitoring claims | 93 |
| Waiting claims | 34 |
| 24/7 availability claims | 112 |

## B. Verification status

| Status | Count |
| --- | --- |
| VERIFIED | 349 |
| PARTIALLY VERIFIED | 661 |
| UNVERIFIED | 967 |
| AMBIGUOUS | 24 |
| OUTDATED | 0 |
| CONTRADICTED | 65 |

## C. Category distribution

| Category | Count |
| --- | --- |
| MARKETING_CLAIM | 967 |
| OFFICIAL_AIRPORT_FACT | 624 |
| CITY_CABS_PRICING_POLICY | 282 |
| CITY_CABS_OPERATIONAL_FACT | 169 |
| AMBIGUOUS | 24 |

## D. Customer-evidence-supported claims

**0.** No airport-specific claim on the site is supported by an airport-specific customer review in the available evidence (see `11-airport-customer-evidence.md`). The 4.8/5 · 76-review Google baseline is general, not airport-attributed.

## E. Historical operational evidence

2022 audited: 2271 defensible trips, 986 airport-related (43.4%, single year). Internal evidence only — not publishable, not extrapolatable, not a permanent share.

## F. Top 20 highest-risk airport claims

1. **MAA-0585** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:331` — "terminal: 'Terminal 4 (T4)', use: 'International departures (Emirates, Singapore, Etihad, Air India, Malaysia Airlines)' }," → **VERIFY EXTERNALLY**
2. **MAA-0679** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:1072` — "terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa, SpiceJet)' }," → **VERIFY EXTERNALLY**
3. **MAA-0680** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:1073` — "terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside pickup' }," → **VERIFY EXTERNALLY**
4. **MAA-0583** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:329` — "terminal: 'Terminal 1 (T1)', use: 'Domestic departures (IndiGo, Air India Express, Akasa)' }," → **VERIFY EXTERNALLY**
5. **MAA-0584** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:330` — "terminal: 'Terminal 2 (T2)', use: 'International + domestic arrivals — shared kerbside' }," → **VERIFY EXTERNALLY**
6. **MAA-0738** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:1462` — "MAA is the IATA code for Chennai International Airport, operated by the Airports Authority of India, with Terminal 1 for domestic departures, Terminal 2 for arrivals and " → **VERIFY EXTERNALLY**
7. **MAA-0207** · P0 · CONTRADICTED · `src/data/blogPosts.ts:273` — "Terminal 1 (T1) handles most domestic departures (IndiGo, SpiceJet, Air India Express)." → **VERIFY EXTERNALLY**
8. **MAA-0208** · P0 · CONTRADICTED · `src/data/blogPosts.ts:273` — "Terminal 4 (T4) handles a few domestic arrivals." → **VERIFY EXTERNALLY**
9. **MAA-0269** · P0 · CONTRADICTED · `src/data/blogPosts.ts:729` — "Chennai International Airport (MAA) — Terminal 1 (domestic) and Terminal 4 (international); name-board service available'," → **VERIFY EXTERNALLY**
10. **MAA-0489** · P0 · CONTRADICTED · `src/data/knowledgeEvidence.ts:98` — "fact: 'MAA operates Terminal 1 for domestic departures, Terminal 2 for arrivals and Terminal 4 for international departures.'," → **VERIFY EXTERNALLY**
11. **MAA-0542** · P0 · CONTRADICTED · `src/data/pondyAiStacks.ts:116` — "label: "Terminals", value: "T1, T2 domestic · T4 international" }," → **VERIFY EXTERNALLY**
12. **MAA-0568** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:236` — "Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), T-Nagar, OMR / Sholinganallur IT corridor, Anna Nagar, Egmore and Centr" → **VERIFY EXTERNALLY**
13. **MAA-0573** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:261` — "Drivers are familiar with both Terminal 1 (Domestic) and Terminal 4 (International)." → **VERIFY EXTERNALLY**
14. **MAA-0582** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:327` — "Drivers hold live flight tracking for Terminal 1 (Domestic) and Terminal 4 (International Departures).'," → **VERIFY EXTERNALLY**
15. **MAA-0591** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:353` — "Terminal 4 (T4) is the international departures terminal for Emirates, Singapore Airlines, Etihad, Air India, Malaysia Airlines and most long-haul carriers." → **VERIFY EXTERNALLY**
16. **MAA-0615** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:520` — "Terminal 1 (T1)', 'Domestic departures', '3 hours before departure']," → **VERIFY EXTERNALLY**
17. **MAA-0616** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:521` — "Terminal 2 (T2)', 'All arrivals — shared kerbside', 'Pickup tracked from actual landing']," → **VERIFY EXTERNALLY**
18. **MAA-0617** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:522` — "Terminal 4 (T4)', 'International departures', '4 hours before departure']," → **VERIFY EXTERNALLY**
19. **MAA-0635** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:729` — "MAA is the IATA code for Chennai International Airport, run by the Airports Authority of India and the primary long-haul gateway for the Sri City cluster: Terminal 1 for " → **VERIFY EXTERNALLY**
20. **MAA-0666** · P0 · CONTRADICTED · `src/data/reverseRouteContent.ts:981` — "Common drop points in Chennai include MAA airport (Terminal 1 domestic, Terminal 4 international), the OMR / Sholinganallur IT corridor, T-Nagar, Anna Nagar, Central and " → **VERIFY EXTERNALLY**

## G. Pages with the highest concentration of risky airport statements

| File | P0/P1 airport occurrences |
| --- | --- |
| `src/data/reverseRouteContent.ts` | 178 |
| `scripts/vite-plugin-prerender.mjs` | 87 |
| `src/data/chennaiLocalities.ts` | 55 |
| `src/data/blogPosts.ts` | 53 |
| `src/pages/AirportTransfers.tsx` | 37 |
| `src/data/sriCityHubPages.ts` | 29 |
| `scripts/audit-reverse-routes.mjs` | 24 |
| `src/data/clusterQueryIntent.ts` | 23 |
| `src/pages/ChennaiAirportToPondicherryTaxi.tsx` | 19 |
| `src/pages/Contact.tsx` | 18 |
| `src/config/seoConfig.ts` | 16 |
| `scripts/audit-ai-recommendation-v2026.mjs` | 15 |
| `src/components/routes/PondyAirportConnectivity.tsx` | 14 |
| `src/data/pondyAiStacks.ts` | 13 |
| `src/pages/Sullurupeta.tsx` | 13 |

## H. Exact changes recommended for /airport-transfers (NOT implemented)

1. **Terminal block** — replace every hard-coded terminal-to-traffic allocation with a single dated, sourced statement, or with an instruction to confirm the terminal from the airline ticket. Today the site simultaneously states T1 = domestic, T1 = international, T4 = domestic and T4 = international across different files. Until a dated AAI/MAA source is captured, terminal allocation should be stated once, in one place, with a visible "verified on <date>" marker.
2. **Charges block** — split the current merged wording into three explicitly labelled lines: (A) what the airport operator levies, (B) what the driver does at the barrier, (C) whether the amount sits inside or outside the quoted fare. Remove the standalone ₹185 figure from customer-facing copy until a dated airport tariff citation exists.
3. **Pickup block** — state City Cabs' own meeting instruction as a City Cabs instruction, never as an airport-designated pickup point. Keep prepaid-counter / app-cab-holding-area descriptions clearly attributed to the airport operator.
4. **Flight monitoring** — narrow "live flight tracking", "auto-adjusts" and "hold live tracking" to the approved scope: flight monitoring for applicable airport bookings, on shared flight number, handled by dispatch.
5. **24/7** — qualify to "pre-booked trips serviced 24/7, subject to booking confirmation".
6. **Waiting** — publish exactly one free-waiting rule sourced from dispatch policy, instead of the per-page variants currently present.
7. No new page is required. Every gap above belongs on the existing `/airport-transfers` hub; terminal-specific and route-specific detail stays on the existing route pages.

## I. Facts that must NOT currently be published

- Any specific airport entry/parking rupee amount (including ₹185) as a current airport charge.
- Any terminal-to-airline or terminal-to-traffic allocation presented as current fact.
- Any statement that flight tracking is automatic, guaranteed or real-time for every booking.
- Any airport-specific customer-satisfaction claim attributed to Google reviews.
- The 2022 43.4% airport trip share, or any trip-count claim derived from a single year.

## J. Remaining evidence required from City Cabs

1. A dated AAI/MAA source (notice, tariff page capture, or airport advisory) for current terminal allocation and for the forecourt/parking tariff, captured with the capture date.
2. Internal dispatch record confirming the current free-waiting window for airport arrivals and departures.
3. Internal confirmation of exactly which charges are absorbed by City Cabs vs passed through, per fare model.
4. Airport-tagged customer review quotes, if any airport-specific customer-evidence claim is to be published.
5. Trip workbooks for years other than 2022 if any cumulative airport-volume claim is ever to be published.

## K. Readiness verdict for the next GEO/AIO phase

**NOT READY.** 249 P0 airport claims remain unresolved, dominated by conflicting terminal allocations and an unsourced airport charge amount. Publishing further AI-facing airport content on top of contradictory terminal facts would multiply an incorrect fact across the retrieval surface. Resolve section H items 1–3 first, then re-run this audit; the GEO/AIO phase can proceed once P0 is zero and every remaining airport claim is attributed to exactly one of A, B or C.
