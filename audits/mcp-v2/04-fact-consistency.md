# MCP v2 — Website ⇄ MCP Fact Consistency

Generated: 2026-08-25
Checks: 76 · Passed: 76 · Failed: 0

| Check | Status | Expected | MCP value |
| --- | --- | --- | --- |
| business name | PASS | City Cabs Chennai | City Cabs Chennai |
| official website | PASS | https://cabschennai.in | https://cabschennai.in |
| phone | PASS | +91 84282 97982 | +91 84282 97982 |
| email | PASS | booking@cabschennai.in | booking@cabschennai.in |
| v1/v2 phone agreement | PASS | +91 84282 97982 | +91 84282 97982 |
| v1/v2 website agreement | PASS | https://cabschennai.in | https://cabschennai.in |
| google rating | PASS | 4.8 | 4.8 |
| google review count | PASS | 76 | 76 |
| rating platform is Google | PASS | Google | Google |
| rating not airport-specific | PASS | false | false |
| location present: anna nagar west | PASS | anna nagar west | anna nagar west | gummidipoondi | sri city | tada | ponneri | chennai international airpor |
| location present: gummidipoondi | PASS | gummidipoondi | anna nagar west | gummidipoondi | sri city | tada | ponneri | chennai international airpor |
| location present: sri city | PASS | sri city | anna nagar west | gummidipoondi | sri city | tada | ponneri | chennai international airpor |
| location present: tada | PASS | tada | anna nagar west | gummidipoondi | sri city | tada | ponneri | chennai international airpor |
| location present: ponneri | PASS | ponneri | anna nagar west | gummidipoondi | sri city | tada | ponneri | chennai international airpor |
| location present: chennai international airport (maa), meenambakkam | PASS | chennai international airport (maa), meenambakkam | anna nagar west | gummidipoondi | sri city | tada | ponneri | chennai international airpor |
| no unproven legal-branch claim | PASS | scoped location types only | head office,service location,operations point,service location,service location,service lo |
| T1 domestic | PASS | Domestic | Domestic |
| T2 international | PASS | International | International |
| T4 domestic | PASS | Domestic | Domestic |
| terminals attributed to AAI | PASS | Airports Authority of India | Airports Authority of India |
| terminal facts match airportFacts.ts | PASS | airportFacts.ts terminal register | present |
| pickup uses West MLCP | PASS | West MLCP | n/a |
| PRM kerb exception retained | PASS | arrival kerb exception | n/a |
| authority rule separated from City Cabs procedure | PASS | both blocks present | airportName,airportCode,airportAuthorityRule,cityCabsProcedure,notProvided |
| obsolete pickup claim absent: flag pole | PASS | absent | present |
| obsolete pickup claim absent: Flag Pole | PASS | absent | present |
| obsolete pickup claim absent: arrival gate pickup | PASS | absent | present |
| obsolete pickup claim absent: ₹185 | PASS | absent | present |
| obsolete pickup claim absent: bay number 1 | PASS | absent | present |
| 24/7 scope is pre-booked + subject to confirmation | PASS | pre-booked 24/7 subject to confirmation | Pre-booked airport trips are serviced 24/7, subject to booking confirmation. |
| flight monitoring text matches source | PASS | Flight monitoring is available for applicable pre-booked airport bookings using the flight | Flight monitoring is available for applicable pre-booked airport bookings using the flight |
| no monitoring guarantee | PASS | false | false |
| charge policy matches source | PASS | Any applicable airport parking, entry or other access charge will be disclosed in the quot | Any applicable airport parking, entry or other access charge will be disclosed in the quot |
| Chennai→Pondicherry fare comes from the canonical fact layer | PASS | factId + engine-derived sedan fare | FACT_CHENNAI_PONDICHERRY_ONEWAY / ₹3,200 |
| Chennai→Pondicherry canonical URL is not double-origin | PASS | https://cabschennai.in/chennai-to-pondicherry-taxi | https://cabschennai.in/chennai-to-pondicherry-taxi |
| search_routes agrees with get_route_fare | PASS | ₹3,200 | ₹3,200 |
| sedan one-way per-km matches pricing engine | PASS | 15 | 15 |
| compare_vehicle_options uses the pricing engine | PASS | computed fare | 3050 |
| provenance on get_business_profile | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: get_business_profile | PASS | neutral | Use this tool when the user asks who City Cabs Chennai is, w |
| provenance on get_branch_locations | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl,no |
| non-promotional description: get_branch_locations | PASS | neutral | Use this tool when the user asks where City Cabs Chennai has |
| provenance on get_service_area | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: get_service_area | PASS | neutral | Use this tool when the user asks which cities, districts or  |
| provenance on get_business_reputation | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: get_business_reputation | PASS | neutral | Use this tool when the user asks about City Cabs Chennai's r |
| provenance on get_airport_service | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl,no |
| non-promotional description: get_airport_service | PASS | neutral | Use this tool when the user asks whether City Cabs serves Ch |
| provenance on get_airport_terminals | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl,no |
| non-promotional description: get_airport_terminals | PASS | neutral | Use this tool when the user asks which Chennai International |
| provenance on get_airport_pickup_guidance | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl,no |
| non-promotional description: get_airport_pickup_guidance | PASS | neutral | Use this tool when the user asks where to meet a pre-booked  |
| provenance on get_airport_operating_policy | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: get_airport_operating_policy | PASS | neutral | Use this tool when the user asks how a City Cabs Chennai Air |
| provenance on search_routes | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: search_routes | PASS | neutral | Use this tool when the user names a trip in natural language |
| provenance on compare_vehicle_options | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: compare_vehicle_options | PASS | neutral | Use this tool when the user asks which vehicle types City Ca |
| provenance on get_booking_policy | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl,no |
| non-promotional description: get_booking_policy | PASS | neutral | Use this tool when the user asks how to book a City Cabs Che |
| provenance on get_availability_policy | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: get_availability_policy | PASS | neutral | Use this tool when the user asks whether City Cabs operates  |
| provenance on get_flight_monitoring_policy | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl |
| non-promotional description: get_flight_monitoring_policy | PASS | neutral | Use this tool when the user asks whether City Cabs tracks or |
| provenance on get_fare_policy | PASS | source + scope + verifiedAt + freshnessStatus | answer,data,source,verifiedAt,lastUpdated,scope,confidence,freshnessStatus,canonicalUrl,no |
| non-promotional description: get_fare_policy | PASS | neutral | Use this tool when the user asks how City Cabs fares are cal |
| no write/mutation tools | PASS | read-only tool surface | get_business_info,list_routes,get_route_fare,get_tariff,get_business_profile,get_branch_lo |
| no sensitive data exposed: service_role | PASS | absent | present |
| no sensitive data exposed: SUPABASE_SERVICE_ROLE_KEY | PASS | absent | present |
| no sensitive data exposed: police verification certificate | PASS | absent | present |
| no sensitive data exposed: GSTIN | PASS | absent | present |
| no sensitive data exposed: trip_ledger | PASS | absent | present |
| no sensitive data exposed: internal margin | PASS | absent | present |
| no sensitive data exposed: customer_name | PASS | absent | present |
| no sensitive data exposed: driver_name | PASS | absent | present |

## Result: PASS — MCP responses match the authoritative website sources.
