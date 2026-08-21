# 07 · MCP Snapshot (read-only — MCP FROZEN)

Live endpoint (project edge function `/v1/mcp`) queried read-only 2026-08-21. No MCP modification.

## Tools

- `tools/list` returned **18 tools**: get_business_info, list_routes, get_route_fare, get_tariff, get_business_profile, get_branch_locations, get_service_area, get_business_reputation, get_airport_service, get_airport_terminals, get_airport_pickup_guidance, get_airport_operating_policy, search_routes, compare_vehicle_options, get_booking_policy, get_availability_policy, get_flight_monitoring_policy, get_fare_policy.
- All carry `readOnlyHint: true`.

## Tool responses (identity / profile / reputation)

- **get_business_profile**: identity City Cabs Chennai · legalName City Cabs Chennai · officialWebsite https://cabschennai.in · headOffice Anna Nagar West 600101 · phone +91 84282 97982 · email booking@cabschennai.in · serviceRegion TN/AP/KA/PY/KL · founded 2015 · source first_party cabschennai.in. No CID in this response.
- **get_branch_locations**: 6 locations — Anna Nagar HQ, Gummidipoondi (owner_provided, needs_review), Sri City (first_party), Tada (owner_provided), Ponneri, MAA. **No Pazhavanthangal, no Kannambakkam/Gummidipoondi staffed location modeled**; no CID.
- **get_service_area**: primaryStates + 13 named service areas + 49 published outstation destinations.
- **get_business_reputation**: ratingValue 4.8 · bestRating 5 · reviewCount 76 · platform Google · scope general business (not airport-specific) · `source.url = https://maps.google.com/?cid=15051048667743216335` · `canonicalUrl = https://maps.google.com/?cid=15051048667743216335` · verifiedAt 2026-08-18.

## CID finding

**MCP ACTIVE-CONFIG CID CONFLICT = YES.** `get_business_reputation` returns the superseded CID `15051048667743216335` as its canonical Google source URL. Source of the value: `src/lib/mcp/provenance.ts` and `supabase/functions/mcp/index.ts` (both in the inventory). Correcting this requires an MCP source edit + edge-function redeploy, which is deliberately **deferred to Phase 8**; MCP remains frozen in Phase 0.

## Other notes

- Reputation binding (4.8/76 → Profile A) is internally consistent; the fault is only the CID URL, not the rating values.
- No private customer/billing data exposed in any sampled tool.
- Profile B/C reputations (4.9/27, 5.0/47) are not surfaced by MCP — consistent with MCP being the City Cabs Chennai channel.
