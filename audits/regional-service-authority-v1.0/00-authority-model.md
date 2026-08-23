# Regional Service Authority Layer v1.0

Generated: 2026-08-23 · Source: `src/data/regionalAuthority.ts`

## Purpose

A controlled, evidence-backed classification of the service geography that
City Cabs Chennai **already** serves. Build-time and server-side only. It is
**non-authoritative for transactions**: it never touches booking eligibility,
fares, vehicle selection or any client-side flow, and it is not imported by
booking code.

## Hierarchy

```text
CORE  (Chennai, MAA)
  └── CORE_CORRIDOR  (Gummidipoondi, Sri City, Tada, Sullurupeta)
        └── REGIONAL  (state-level, destination-scoped)
              └── SUPPORTED_DESTINATION  (published canonical routes)
```

Regional coverage is destination-scoped: a listed state indicates verified City Cabs Chennai outstation service to the specific destinations enumerated in supportedDestinations, not blanket coverage of every city in that state.

## Node counts

| Classification | Nodes |
|---|---|
| CORE | 2 |
| CORE_CORRIDOR | 4 |
| REGIONAL | 5 |
| SUPPORTED_DESTINATION | 49 |
| NOT_CLAIMED | 2 |
| **Total** | **62** |

Evidence levels: HIGH 17 · MEDIUM 7 · LOW 36 · UNVERIFIED 2

## CORE

- **Chennai** (HIGH) — 0 canonical route(s) · https://cabschennai.in
- **Chennai International Airport (MAA)** (HIGH) — 2 canonical route(s) · https://cabschennai.in/airport-transfers

## CORE_CORRIDOR

- **Chennai → Gummidipoondi** (HIGH) — 1 canonical route(s) · https://cabschennai.in/chennai-to-gummidipoondi-taxi
- **Chennai → Sri City** (HIGH) — 2 canonical route(s) · https://cabschennai.in/chennai-to-sricity-taxi
- **Chennai → Tada** (HIGH) — 1 canonical route(s) · https://cabschennai.in/chennai-to-tada-taxi
- **Chennai → Sullurupeta** (HIGH) — 1 canonical route(s) · https://cabschennai.in/chennai-to-sullurupeta-taxi

## REGIONAL

- **Tamil Nadu** (HIGH) — 37 canonical route(s) · https://cabschennai.in/routes
- **Andhra Pradesh** (HIGH) — 7 canonical route(s) · https://cabschennai.in/routes
- **Puducherry** (HIGH) — 4 canonical route(s) · https://cabschennai.in/routes
- **Karnataka** (MEDIUM) — 2 canonical route(s) · https://cabschennai.in/routes
- **Telangana** (MEDIUM) — 1 canonical route(s) · https://cabschennai.in/routes

## Authority gaps (NOT_CLAIMED)

- **Kerala** — Listed in businessFacts.primaryStates but no canonical route fact terminates in Kerala and no Kerala service surface exists. Not exposed as active coverage.
- **South India (blanket coverage)** — "South India" is not a service area. It is a secondary regional descriptor of the enumerated REGIONAL states; blanket coverage is never claimed.

## Boundaries respected

- Fares, distances, inclusions and route identity remain owned by
  `src/data/canonicalFacts.ts` / `src/lib/pricing.ts`. No commercial value is
  restated in the authority layer.
- MCP exposure is additive only: `get_service_area` gains a
  `serviceAuthority` object; every pre-existing field is unchanged.
- Zero client-side cost: no component, route, bundle entry or runtime work was
  added to the browser build.
