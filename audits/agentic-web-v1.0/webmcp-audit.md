# WebMCP Audit

## 1. Why Lighthouse reports the three WebMCP checks as N/A

Not a configuration problem, not a detection failure: **there is no WebMCP on the site at all.**

Evidence:

- Repository scan for `modelContext`, `registerTool`, `getTools`, `WebMCP`, `toolname`,
  `tooldescription`, `toolparamdescription` across `src/`, `index.html`, `public/`,
  `scripts/`, `supabase/` → **zero occurrences** outside audit prose.
- Production homepage fetched live (44,654 bytes of HTML): `grep -c "modelContext\|toolname"` → **0**.
- No WebMCP dependency in `package.json`; the only externally referenced script in the served
  HTML is `/~flock.js` (deferred platform script).
- No `<form>` in the shipped HTML carries the declarative WebMCP attributes.

Lighthouse's Agentic Browsing category marks an audit **N/A** when the page never registers a
tool and never declares a tool-annotated form — there is nothing to evaluate. So:

| Lighthouse audit | Status | Reason |
|---|---|---|
| WebMCP form coverage | N/A | no tool-annotated forms exist |
| WebMCP tools registered | N/A | `document.modelContext.registerTool()` is never called |
| WebMCP schemas are valid | N/A | no schemas to validate |
| Accessibility tree well-formed | PASS | existing baseline |
| CLS = 0 | PASS | 0.0000, from the perf-recovery work |
| llms.txt follows recommendations | PASS | `/llms.txt` → 200 |

The 3/3 score is genuine; the three N/A rows are simply unimplemented capability, not failures.

## 2. API surface — current, not deprecated

Chrome's current WebMCP surface is **`document.modelContext`**, with
`document.modelContext.registerTool()` for imperative registration and
`document.modelContext.getTools()` for inspection
(https://developer.chrome.com/docs/ai/webmcp).

`navigator.modelContext` is the **deprecated** earlier shape and must not be used. Any future
implementation must feature-detect the current surface:

```js
if (typeof document !== "undefined" && "modelContext" in document) { /* register */ }
```

No polyfill, no dependency, no `navigator.*` fallback.

## 3. Platform context checked

- **Permissions-Policy**: not sent by the origin (checked live response headers). Nothing
  currently blocks or allows an agentic feature; a future phase would decide explicitly.
- **CSP**: no `Content-Security-Policy` header and no `<meta http-equiv>` CSP in `index.html`
  (`grep -ic` → 0). Imperative registration from a first-party module is therefore not
  CSP-blocked today; note that adding a CSP later must keep the module first-party (no inline
  script) so registration survives.
- **Origin isolation**: single canonical origin `https://cabschennai.in`; the MCP server lives on
  a different origin (Supabase functions). A WebMCP tool that fetched the MCP origin would be a
  cross-origin call — it works today because the MCP sends `access-control-allow-origin: *`, but
  it adds a network dependency to a browser-agent interaction (see `recommended-architecture.md`,
  which prefers in-page canonical data over a cross-origin fetch).

## 4. Declarative vs imperative for City Cabs

| | Declarative (form attributes) | Imperative (`document.modelContext.registerTool`) |
|---|---|---|
| What it exposes | the booking form as an agent-operable action | arbitrary read-only lookups |
| Fit for a read-only first version | poor — it inherently targets a **mutating** flow (creating a booking) | good — pure reads, no writes |
| Data source | whatever the form posts | can call `pricing.ts` / `allRoutes.ts` directly, in-page |
| Perf cost | attributes only, ~0 JS — but only meaningful if the booking form is exposed | one small lazily-registered module |
| Risk | agent-initiated bookings, spam, no human confirmation | none beyond information disclosure already public |

**Recommendation: imperative, read-only, and explicitly NOT the booking form in v1.** Declarative
form coverage should be considered only after a read-only tool layer has been running and a
human-confirmation step for agent-initiated bookings has been designed. Note the consequence:
with imperative-only tools, *"WebMCP tools registered"* and *"WebMCP schemas are valid"* become
applicable and can pass, while *"WebMCP form coverage"* legitimately stays N/A. That is the
correct outcome — it must not be gamed.

## 5. Candidate read-only tool set (documented, NOT implemented)

Every tool below reads the canonical in-page data layer. None duplicates fare logic.
All would carry `readOnlyHint: true`.

| Tool | Purpose | Input | Output | Source of truth | Security | Perf |
|---|---|---|---|---|---|---|
| `search_routes` | find routes from a free-text trip phrase | `query: string`, `limit?: number` | array of `{from,to,distanceKm,duration,slug,canonicalUrl}` | `allRoutes.ts` | public data only | in-memory filter, µs |
| `get_route_fare` | fare for a named destination | `destination: string`, `vehicle?: enum` | `{route, distanceKm, fares{}, inclusions{}, canonicalUrl, verifiedAt}` | **`pricing.ts`** (must not use the hardcoded `allRoutes` bands) | public | one `calculateFare()` call |
| `compare_vehicle_fares` | side-by-side sedan/SUV/Crysta/tempo | `distanceKm`, `serviceType`, `days?` | array of per-vehicle fares | `pricing.ts` | public | 4 calculator calls |
| `get_vehicle_options` | fleet, seats, luggage | — | fleet array | `businessFacts.fleetTypes` / `fleetSchemas.ts` | public | static |
| `get_service_details` | what services are offered | `service?: enum` | service descriptors + canonical URLs | service data modules | public | static |
| `get_fare_inclusions` | what is / is not in the price | `serviceType?` | `{tollIncluded, gst, permit, parking, driverBata}` | fare policy data | public | static |
| `get_business_information` | identity, contact, hours, rating | — | business profile | `businessFacts.ts`, `ratingConfig.ts` | no PII; public profile only | static |
| `check_service_area` | do we serve X? | `place: string` | `{served, nearestHub, canonicalUrl}` | `serviceLocations.ts` | public | in-memory |

Explicitly excluded from any v1: booking creation, booking lookup, quote persistence, customer
records, driver data, payment data, admin operations.

## 6. Blocking prerequisite

**Do not build WebMCP before the fare-source question in `fact-consistency.md` is resolved.**
Shipping browser tools on top of the current divergence would publish a fourth conflicting fare
channel directly into agents' hands.
