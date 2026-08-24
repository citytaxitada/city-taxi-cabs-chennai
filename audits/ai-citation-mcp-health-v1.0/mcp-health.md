# MCP Health Probe — v1.0

Endpoint: `https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/mcp`
Probed: 2026-08-24

## Protocol

| Probe | Result |
| --- | --- |
| `GET /.mcp/list-tools` | HTTP 200 |
| `POST` `initialize` | success, protocolVersion `2025-06-18` |
| `POST` `tools/list` | 18 tools |
| `POST` `tools/call` → `get_service_area` | success |
| CORS | `access-control-allow-origin: *` |

## Tool surface (18, all `readOnlyHint: true`)

v1: `get_business_info`, `list_routes`, `get_route_fare`, `get_tariff`
Business: `get_business_profile`, `get_branch_locations`, `get_service_area`, `get_business_reputation`
Airport (MAA): `get_airport_service`, `get_airport_terminals`, `get_airport_pickup_guidance`, `get_airport_operating_policy`
Routes: `search_routes`, `compare_vehicle_options`
Policy: `get_booking_policy`, `get_availability_policy`, `get_flight_monitoring_policy`, `get_fare_policy`

No write, booking, cancellation or mutation tool is exposed.

## Source-vs-live parity

- Deployed `supabase/functions/mcp/index.ts` matches `src/lib/mcp/` (tool list and provenance rules).
- `get_service_area` live output derives `primaryStates` from `regionalAuthoritySummary()` and
  reports Kerala as `DROP_OFF_ONLY` with `originServiceStatus: NOT_SUPPORTED` — i.e. the P0
  geographic-truth alignment is live, not just in source.
- Retired CID `15051048667743216335` absent from repo and from provenance output.

## Safety

`audit-commercial-facts.mjs` blocking set confirms MCP output contains no `service_role`,
no `SUPABASE_SERVICE_ROLE_KEY`, no `process.env`, no personal email, no customer/driver/ledger fields.

## Conclusion

No MCP defect contributes to the current Gemini citation gap. Root cause was on the public
web surface (homepage canonical/og gap), documented in `executive-summary.md`.
