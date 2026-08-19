# City Cabs Chennai MCP v2 — Authoritative AI Service Interface

Upgrade the existing MCP server from four route/fare tools into a provenance-aware,
read-only AI service interface. No write tools, no booking mutations, no private data,
no website/content/SEO changes.

## Current state (verified by inspection)

- Entry: `src/lib/mcp/index.ts` (`defineMcp`, name `cabs-chennai-mcp`), tools in `src/lib/mcp/tools/`.
- Existing tools: `get_business_info`, `list_routes`, `get_route_fare`, `get_tariff`.
- Build: `mcpPlugin()` in `vite.config.ts` emits `supabase/functions/mcp/index.ts` (Streamable HTTP).
- Manifest `.lovable/mcp/manifest.json` records `auth: none` (public server), SDK 0.20.0.
- No provenance/freshness metadata on any response today; no MCP audits, docs or tests exist.
- Authoritative sources already in repo: `businessFacts.ts`, `officialProfiles.ts`, `airportFacts.ts`,
`editorialPolicy.ts`, `contentFreshness.ts`, `ratingConfig.ts`, `lib/pricing.ts`,
`data/allRoutes.ts`, `data/fareDestinations.ts`.

Gap to flag rather than invent: `businessFacts.branches` currently contains only
Anna Nagar HQ and Sri City. The owner's six-location baseline (adds Gummidipoondi, Tada,
Ponneri, MAA Airport) is not in any authoritative source. These four will be exposed as
owner-provided **service locations** (not legal branches) in a small MCP-side registry that
re-uses HQ/Sri City from `businessFacts`, each marked `sourceType: owner_provided`,
`freshnessStatus: needs_review`. No website file is touched.

## Work

### 1. Inventory audit (before code)

Write `audits/mcp-v2/00-current-mcp-inventory.md` documenting the above: entry point,
transport, auth, tool registration, schemas, descriptions, data sources, error handling,
caching/freshness (none today), endpoint, metadata.

### 2. Provenance layer

New `src/lib/mcp/provenance.ts`:

- `SOURCES` registry — City Cabs Chennai (first-party, `https://cabschennai.in/`),
Airports Authority of India (official_authority, URL unavailable → `url: null`),
Google Business Profile (third_party, GBP CID URL), owner_provided.
- `fact(value, { source, verifiedAt, scope, confidence, freshnessStatus })` helper and
`withProvenance(payload, meta)` wrapper so every fact response carries
`answer/value`, `source {name,type,url}`, `canonicalUrl`, `verifiedAt`, `scope`,
`confidence`, `freshnessStatus` (`verified` | `needs_review` | `source_unknown`).
- `verifiedAt` pulled from the underlying module (`businessFacts.lastVerified`,
`GOOGLE_RATING.lastVerified`, `contentFreshness` entries); never fabricated. Airport facts
get `needs_review` when older than 90 days (volatile-fact rule).

### 3. New tools (all read-only, all sourced from existing modules)

Business: `get_business_profile`, `get_branch_locations`, `get_service_area`,
`get_business_reputation` (4.8 / 76 / Google / scope `general business` /
`airportSpecific: false`, from `ratingConfig.ts`; no review text).

Airport (from `airportFacts.ts` only): `get_airport_service`, `get_airport_terminals`
(T1/T4 Domestic, T2 International, attributed to AAI), `get_airport_pickup_guidance`
(West MLCP + PRM kerb exception, with `airportAuthorityRule` and `cityCabsProcedure`
kept as separate fields), `get_airport_operating_policy`.

Routes: `search_routes` (natural-language matcher over `allRoutes` handling
"Chennai Airport to X" / "Chennai to X" phrasing) and `compare_vehicle_options`
(sedan/SUV/Crysta/tempo from `lib/pricing.ts` rates). No second route database.

Policies: `get_booking_policy`, `get_availability_policy`, `get_flight_monitoring_policy`,
`get_fare_policy` — text composed strictly from `airportFacts.ts`, `editorialPolicy.ts` and
`lib/pricing.ts`. Anything not backed by a source is returned as `NEEDS SOURCE`, not invented.

Existing four tools are kept with unchanged names and input schemas; only additive optional
provenance fields are added to their responses.

### 4. Consistency audit

`scripts/audit-mcp-fact-consistency.mjs` — imports the MCP tool modules and the website
source modules, invokes each tool handler, and asserts agreement on business name, website,
phone/email, rating/review count, branch/service locations, airport terminals, pickup
guidance, 24/7 scope, flight monitoring, charge policy, route fares and tariff rates.
Exits non-zero on mismatch; never auto-corrects data.

### 5. Tests

`src/lib/mcp/__tests__/mcp-v2.test.ts` (vitest) covering the 12 listed test queries plus:
provenance present on every fact tool, scope correctness, backward compatibility of the four
existing tools, and safety assertions (no customer/driver/GST/trip-row/margin/credential
strings in any serialized response).

### 6. Documentation & self-audit

`audits/mcp-v2/01-tool-inventory.md`, `02-source-map.md`, `03-provenance-model.md`,
`04-fact-consistency.md`, `05-security-review.md` (public/private classification,
prompt-injection notes, rate limiting/timeouts/error handling at the edge-function layer,
no stack traces), `06-ai-discovery.md` (ChatGPT / Claude / Gemini / Perplexity / Copilot
readiness, Streamable HTTP, connection steps, explicit "no guaranteed citation, no permanent
AI memory" statement), `07-final-report.md`.

### 7. Verify & deploy

`npm run build`, run the existing audit suite, run the new consistency audit, run the MCP
tests, regenerate `.lovable/mcp/manifest.json`, then deploy the `mcp` edge function.
No external AI platform connection is made.

## Notes / decisions to confirm

- The server stays **public (no OAuth)** — every v2 tool returns published marketing/policy
facts only, matching the existing public deployment.
- The four owner-provided service locations are exposed as `scope: "service location"` with
`freshnessStatus: needs_review` until an authoritative source is added.  
  
                  City Cabs Fact Layer
                                               │
          ┌────────────────┼────────────────┐
          ↓                         ↓                ↓
       Website           MCP            llms.txt
          │                         │
          ↓                          ↓
    Search / AIO      AI agents/tools