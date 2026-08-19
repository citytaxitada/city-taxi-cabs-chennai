# MCP v2 — Source-of-Truth Map

The MCP is a projection of existing authoritative application modules. No fact is
re-declared inside `src/lib/mcp/`.

| Tool | Authoritative source(s) | Attribution |
| --- | --- | --- |
| `get_business_info`, `get_business_profile` | `src/data/businessFacts.ts` | City Cabs Chennai (first party) |
| `get_branch_locations` | `src/data/businessFacts.ts` + `src/lib/mcp/serviceLocations.ts` | City Cabs (HQ, Sri City) / owner-provided (4 service locations) |
| `get_service_area` | `src/data/businessFacts.ts`, `src/data/allRoutes.ts` | City Cabs Chennai |
| `get_business_reputation` | `src/config/ratingConfig.ts` | Google Business Profile (third-party platform) |
| `get_airport_terminals` | `src/data/airportFacts.ts` (`MAA_TERMINALS`) | Airports Authority of India |
| `get_airport_pickup_guidance` | `src/data/airportFacts.ts` (`MAA_PICKUP_GUIDANCE`, `MAA_PRM_EXCEPTION`, `MAA_MEET_PROCEDURE`) | AAI (rule) + City Cabs (procedure), returned in separate fields |
| `get_airport_service`, `get_airport_operating_policy` | `src/data/airportFacts.ts`, `src/data/businessFacts.ts` | City Cabs operating scope; airport facts attributed to AAI inside the payload |
| `list_routes`, `get_route_fare`, `search_routes` | `src/data/allRoutes.ts` | City Cabs Chennai |
| `get_tariff`, `compare_vehicle_options`, `get_fare_policy` | `src/lib/pricing.ts` (+ `src/data/editorialPolicy.ts` for maintenance process) | City Cabs Chennai |
| `get_booking_policy` | `src/data/businessFacts.ts`, `src/data/airportFacts.ts`, `src/data/editorialPolicy.ts` | City Cabs Chennai |
| `get_availability_policy`, `get_flight_monitoring_policy` | `src/data/airportFacts.ts` | City Cabs Chennai |

## Additive source changes made in this pass

- `src/data/airportFacts.ts` — added `MAA_FACTS_VERIFIED_AT` and `MAA_SOURCE_NAME` so both the site and the MCP can surface a real verification date instead of an invented one. No fact text changed.
- `src/lib/mcp/serviceLocations.ts` — new registry; re-uses HQ and Sri City from `businessFacts` and adds the four owner-provided service locations.

## NEEDS SOURCE (returned, never invented)

| Value | Tool | Reason |
| --- | --- | --- |
| Cancellation policy | `get_booking_policy` | No authoritative module holds it |
| Payment conditions (beyond accepted methods) | `get_booking_policy` | Not documented |
| GST treatment / cancellation charges | `get_booking_policy`, `get_fare_policy` | `businessFacts.gstin` intentionally omitted; no published terms |
| Legal branch status of Gummidipoondi / Tada / Ponneri / MAA | `get_branch_locations` | Exposed as "service location", `freshnessStatus: needs_review` |
| Airport authority source URL | airport tools | Not stored in the fact register; `url: null`, `urlAvailable: false` |
