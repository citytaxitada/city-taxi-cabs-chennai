# Server MCP — Reachability, Tools, Defects

Endpoint under test: `https://ihgybpoknhzdaqcbaytl.supabase.co/functions/v1/mcp`
Probed 2026-08-21 from outside the app, with no credentials.

## 1. Reachability matrix — each state measured separately

"MCP exists" is not the same as "an agent can use it". Measured states:

| State | Result | Evidence |
|---|---|---|
| Endpoint exists (code) | YES | `src/lib/mcp/index.ts` + `mcpPlugin()` in `vite.config.ts`, generated `supabase/functions/mcp/index.ts` |
| Endpoint publicly reachable | YES | `OPTIONS` → `HTTP/2 204`, served by `supabase-edge-runtime` behind Cloudflare |
| MCP handshake succeeds unauthenticated | YES | `initialize` → 200, `protocolVersion 2025-06-18`, `serverInfo {cabs-chennai-mcp, 2.0.0}` |
| Unauthenticated tool discovery | YES | `tools/list` → 200, 18 tool descriptors, 10,175 bytes, no bearer token sent |
| Unauthenticated tool invocation | YES | `tools/call get_route_fare`, `get_business_reputation` both returned data with no token |
| CORS permits browser access | YES | `access-control-allow-origin: *`, allow-methods `GET, POST, DELETE, OPTIONS`, allow-headers include `Mcp-Session-Id`, `Mcp-Protocol-Version`; `max-age 86400` |
| Authentication actually required | NO | No `Authorization` header used in any successful call |
| OAuth protected-resource metadata | ABSENT | `/.well-known/oauth-protected-resource` → 404 (consistent with an unauthenticated public server) |
| Accept-header enforcement | YES | POST without `Accept: application/json, text/event-stream` → 406 |
| GET SSE stream | NOT OFFERED | `GET` → 406 |
| Transport | Streamable HTTP, SSE-framed responses (`event: message`) | observed |
| TLS / HSTS | YES | `strict-transport-security: max-age=31536000; includeSubDomains; preload` |

**Conclusion:** the MCP is a fully public, unauthenticated, read-only, browser-callable server.
Any MCP client that is *given the URL* can use it today. That is a deliberate posture for public
commercial facts — but see `security.md` for the abuse-surface consequences.

## 2. Configuration gap (finding, not fixed)

`supabase/config.toml` declares `verify_jwt = false` for `log-seo-mismatch` and
`resubmit-sitemap` but has **no `[functions.mcp]` block**. The deployed function is nevertheless
reachable anonymously. The public posture therefore rests on deploy-time state rather than on a
checked-in declaration — a redeploy under different defaults could silently 401 every agent.
Recommend making the intent explicit in a later phase.

## 3. Tool inventory — all 18 verified live (not assumed)

All 18 carry `readOnlyHint: true`, `idempotentHint: true`, `openWorldHint: false`.
**None** declares an `outputSchema`.

| Tool | Params (required) | Source of truth | Issues |
|---|---|---|---|
| `get_business_info` | — | `businessFacts.ts` | legacy v1 tool, overlaps `get_business_profile` |
| `list_routes` | destinationType, distanceRange, limit | `allRoutes.ts` | hardcoded fare bands, not `pricing.ts` |
| `get_route_fare` | **destination** | `allRoutes.ts` | malformed `bookingUrl` (§4); fares diverge from site (§`fact-consistency.md`) |
| `get_tariff` | tripType | tariff data | ranges only |
| `get_business_profile` | — | `businessFacts.ts` | — |
| `get_branch_locations` | — | `businessFacts.ts` / `serviceLocations.ts` | notes 4 of 6 entries are owner-provided, pending authoritative record |
| `get_service_area` | — | `serviceLocations.ts` | — |
| `get_business_reputation` | — | `ratingConfig` + `provenance.ts` | returns 4.8 / 76 correctly, but provenance source URL uses the **retired CID** (§4) |
| `get_airport_service` | — | `airportFacts.ts` | — |
| `get_airport_terminals` | — | `airportFacts.ts` (AAI) | correct T1/T2/T4 mapping |
| `get_airport_pickup_guidance` | — | `airportFacts.ts` | West MLCP guidance present |
| `get_airport_operating_policy` | — | `airportFacts.ts` | — |
| `search_routes` | **query**, limit | `allRoutes.ts` | same fare source issue |
| `compare_vehicle_options` | distanceKm, serviceType, days | `pricing.ts` | the only fare tool wired to the canonical engine |
| `get_booking_policy` | — | policy data | some fields returned as `NEEDS SOURCE` (correct behaviour) |
| `get_availability_policy` | — | policy data | — |
| `get_flight_monitoring_policy` | — | `airportFacts.ts` | — |
| `get_fare_policy` | — | policy data | cancellation/GST returned as `NEEDS SOURCE` |

The four legacy tools named in the brief (`get_business_info`, `list_routes`, `get_route_fare`,
`get_tariff`) all exist and all respond.

## 4. Two concrete defects found live (recorded, NOT fixed)

**D-1 — MCP hands agents non-canonical URLs.**
`get-route-fare.ts` builds `https://cabschennai.in/chennai-to-${match.id}-taxi` while
`match.id` already begins with `chennai-`. Live output for Pondicherry:

```
"bookingUrl":   "https://cabschennai.in/chennai-to-chennai-pondicherry-taxi"
"canonicalUrl": "https://cabschennai.in/chennai-to-chennai-pondicherry-taxi"
```

That URL returns **HTTP 200** — the SPA fallback — with the generic homepage title
`City Cabs Chennai — Outstation, Airport & One-Way Drop Taxi` and **no canonical link**.
The real page is `/chennai-to-pondicherry-taxi` (title `Chennai to Pondicherry Taxi ₹3,000 | 160 km ECR · 3 hrs`).
Every route returned by `get_route_fare` is affected (Gummidipoondi, Tirupati, Nellore, Sri City
all reproduced). Impact: an agent citing City Cabs cites a soft-duplicate URL, and the
`provenance.canonicalUrl` field — the thing the whole provenance layer exists to guarantee — is
wrong. This is the highest-severity finding in the audit.

**D-2 — Retired Google CID still live in MCP provenance.**
`src/lib/mcp/provenance.ts` (and the generated bundle) still returns
`https://maps.google.com/?cid=15051048667743216335`. Phase 1 replaced this everywhere else with
the owner-confirmed `13392160875195607514`, deliberately freezing the MCP. The MCP is therefore
the only public surface still publishing the retired identifier. Deferred to the MCP phase.

## 5. Not present

Rate limiting (application-level), request logging/observability hooks, response caching headers
(`cf-cache-status: DYNAMIC`), pagination, resources/prompts capabilities, `outputSchema` on any tool.
