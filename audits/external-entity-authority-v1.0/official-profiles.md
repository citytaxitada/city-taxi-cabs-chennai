# Official Profile Consistency (§7)

Checks whether the profiles registered in `src/data/officialProfiles.ts` consistently identify one City Cabs entity and the canonical website.

| Profile | Registered as | Observed public identity (2026-08-27) | Consistent? | Evidence |
|---|---|---|---|---|
| Google Business Profile | cid=13392160875195607514 | Live "City Cabs Chennai" place = CID 15051048667743216335 | **CONFLICT** | VERIFIED (Maps resolution, this run) |
| Facebook | facebook.com/www.citytaxi.co.in/ | Page slug carries the City Taxi domain; shared by both sites | AMBIGUOUS — shared account under sibling-brand slug | OBSERVED |
| X (Twitter) | x.com/AirportTaxi_Cab | Handle is "AirportTaxi_Cab", neither brand name | AMBIGUOUS | OBSERVED |
| Instagram | @citycabsoutstation | City Cabs-aligned name | CONSISTENT with City Cabs | OBSERVED |
| LinkedIn | /in/city-taxi-461053227/ | Renders publicly as "City Cabs" (search snippet: "City Cabs … 111 connections") | NAME DRIFT — registered as city-taxi, displays as City Cabs | OBSERVED |
| YouTube | @taxitrends | No brand name in handle | WEAK | OBSERVED |
| Directory | citytaxi.co.in listed as "Sister brand — same operator" | First-party declaration only; no external source states this relationship | UNVERIFIED EXTERNALLY | OBSERVED |

## Finding

The profile set does **not** consistently identify a single canonical entity:

- 2 of 7 profiles (Facebook, X) present the sibling brand or a generic handle.
- LinkedIn id is shared across both brand names with drift in both directions.
- The single most authoritative profile (Google) carries a CID that does not match the live place.

From an external viewer's perspective the profiles read as a mixed City Cabs / City Taxi graph — consistent with one operator but never stating so. Classification: **P1** (significant discovery/authority gap), with the Google CID item promoted to **P0** in `gap-register.md`.
