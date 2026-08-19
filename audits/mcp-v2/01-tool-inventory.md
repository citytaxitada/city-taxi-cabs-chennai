# MCP v2 — Tool Inventory

Server: `cabs-chennai-mcp` · "CabsChennai.in MCP" · version `2.0.0` · read-only · public.

## Preserved v1 tools (names and input schemas unchanged)

| Tool | Change in v2 |
| --- | --- |
| `get_business_info` | Additive `provenance` field only |
| `list_routes` | Additive `provenance` field only |
| `get_route_fare` | Additive `provenance`; phone now read from `businessFacts` instead of a literal |
| `get_tariff` | Additive `provenance` field only |

## New v2 tools

### Business entity
| Tool | When an agent should call it |
| --- | --- |
| `get_business_profile` | Who/where/contact/category/history |
| `get_branch_locations` | Offices and pickup points, each with explicit scope |
| `get_service_area` | Cities, states and published destination coverage |
| `get_business_reputation` | Google rating and review count (general business, not airport-specific) |

### Chennai Airport (MAA)
| Tool | When an agent should call it |
| --- | --- |
| `get_airport_terminals` | Which terminal is domestic / international |
| `get_airport_pickup_guidance` | Where to meet a pre-booked vehicle |
| `get_airport_service` | Whether/what/when the airport service covers |
| `get_airport_operating_policy` | End-to-end airport booking, contact and charge disclosure |

### Routes and fares
| Tool | When an agent should call it |
| --- | --- |
| `search_routes` | Natural-language trip phrase ("Chennai Airport to Sri City") |
| `compare_vehicle_options` | Vehicle types, capacity, and fares for the same trip |

### Operating policies
| Tool | When an agent should call it |
| --- | --- |
| `get_booking_policy` | How to book and what information is needed |
| `get_availability_policy` | Night/early-morning/24-7 questions |
| `get_flight_monitoring_policy` | Flight tracking / delay handling |
| `get_fare_policy` | What is included and what is extra |

Total: 18 tools (4 preserved, 14 new). Every tool is annotated `readOnlyHint: true`.

## Public / private classification

All 18 tools are **public** — they return published business, airport-authority, route, tariff and policy information. No tool reads bookings, customers, drivers, payments, invoices or any authenticated table. There are no write, booking, cancellation or CRM tools in this phase.
