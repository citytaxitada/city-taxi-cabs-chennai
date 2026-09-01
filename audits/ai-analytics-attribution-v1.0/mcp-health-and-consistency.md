# MCP Health and Source-of-Truth Consistency

Endpoint: `POST https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/mcp`
Probed live: 2026-09-01, this turn.

## Transport and protocol — VERIFIED

| Probe | Result |
|---|---|
| `initialize` | success, protocolVersion `2025-06-18`, server `cabs-chennai-mcp` v2.0.0 |
| `tools/list` | **18 tools** returned |
| `tools/call` ×6 sampled | all success with structured content |
| Response transport | SSE (`event: message` frames) |
| `Accept: application/json` only | **HTTP 406** — `Client must accept both application/json and text/event-stream` |
| Manifest `.lovable/mcp/manifest.json` | `auth: none`, every tool `readOnlyHint: true` |

Status: **LIVE / HEALTHY**. Not expired, not disconnected, not stale, not
incorrectly exposed. No write, booking, cancellation or mutation tool exists.

The 406 on a JSON-only `Accept` header is spec-correct MCP Streamable-HTTP behaviour,
not a defect. It is recorded here only because any future client written by hand must
send both media types.

## Tool inventory — VERIFIED (18/18 match `src/lib/mcp/index.ts`)

v1: `get_business_info`, `list_routes`, `get_route_fare`, `get_tariff`
Business: `get_business_profile`, `get_branch_locations`, `get_service_area`, `get_business_reputation`
Airport: `get_airport_service`, `get_airport_terminals`, `get_airport_pickup_guidance`, `get_airport_operating_policy`
Routes: `search_routes`, `compare_vehicle_options`
Policy: `get_booking_policy`, `get_availability_policy`, `get_flight_monitoring_policy`, `get_fare_policy`

## Source-of-truth comparison — VERIFIED, no repair performed

| Tool | Live output | Authority | Match |
|---|---|---|---|
| `get_service_area` | primaryStates TN, AP, Puducherry, Karnataka; Kerala outbound drop-off only, no Kerala-origin/local; 49 published destinations | `regionalAuthority.ts`, `public/llms.txt` | PASS |
| `get_business_profile` | City Cabs Chennai, since 2015, Anna Nagar West HQ, 600101, +91 84282 97982 | `businessFacts.ts` NAP | PASS |
| `get_business_reputation` | 4.8 / 76 Google reviews, general business, `airportSpecific: false`, CID `13392160875195607514` | `ratingConfig.ts`, `officialProfiles.ts` | PASS |
| `get_airport_terminals` | T1 + T4 Domestic, T2 Anna International | `airportFacts.ts` | PASS |
| `get_fare_policy` | single pricing engine; tolls/parking/permits/airport charges/night surcharge extra | `pricing.ts` policy text | PASS |
| `get_route_fare("Sri City")` | 90 km, sedan ₹2,600 / SUV ₹3,680 / Crysta ₹4,310 / Maxi ₹6,230, `fareStatus: ESTIMATED` | `canonicalFacts.ts` (90 km confirmed) | PASS on distance |

### Recorded inconsistency risk (NOT repaired)

**M-1 — fare-context ambiguity, severity P2.** `get_route_fare("Sri City")` returns the
**Chennai → Sri City city-leg one-way** estimate (₹2,600 sedan). Public Sri City pages quote
the **airport-leg** fares (₹3,000 / ₹4,500 / ₹5,500). Both are legitimate and separately
canonical, but the MCP response labels neither leg explicitly, so a consuming agent could
present ₹2,600 in an airport-transfer answer. This is a **labelling/disambiguation**
observation only; no fare is wrong and nothing was changed.

## Attribution finding — VERIFIED

The MCP server records **no request log, no client identity, no referral parameter and no
correlation id** that could later be tied to a website visit, enquiry or booking. Any AI
agent that consumes these tools and then recommends City Cabs is, from the project's point
of view, **invisible**. MCP is therefore a publishing surface with **zero measurement
surface**. This is a design consequence, not a fault.
