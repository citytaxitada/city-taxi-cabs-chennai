# Core Business, Authority & Intent Organization Audit v1.0 (Audit Only)

## 1. Executive Assessment

The project already carries a real, evidence-governed authority architecture: a single business-identity module, a single commercial-fact authority, a geographic authority layer with a frozen 4-corridor core, and an internal intent layer. The Chennai → MAA → corridor → destination chain exists and is explicit, not accidental.

The gaps are not structural collapse — they are **authority leakage at the edges**: a few surfaces (business facts, llms.txt, MCP branch/service-area tools) still assert coverage and physical presence that the authority layer deliberately does not claim. That is the highest-risk finding, because those are exactly the surfaces AI systems read.

Verdict is at section 24.

## 2. Target Organization Structure

As supplied in the brief (Business Entity → Chennai Core → MAA Hub → Core Corridors → Regional Scope → Supported Destinations → Services → Vehicles → Commercial Facts → Intents → Journey → AI Access).

## 3. Current Project Organization Structure (verified)

| Layer | Module verified |
|---|---|
| Business entity | `src/data/businessFacts.ts`, `src/data/officialProfiles.ts` |
| Chennai core / MAA core | `src/data/regionalAuthority.ts` → `coreServiceAreas` = `core:chennai`, `core:maa-airport` |
| Core corridors | `CORRIDOR_SEEDS` = Gummidipoondi, Sri City, Tada, Sullurupeta (4, frozen) |
| Regional scope | `REGIONAL_STATE_SEEDS` = Tamil Nadu, Andhra Pradesh, Puducherry, Karnataka (Telangana removed with an explicit comment) |
| Supported destinations | derived from `canonicalRouteFacts`, one node per destination name |
| Not claimed | only 2 nodes: Kerala, "South India (blanket)" |
| Commercial facts | `src/data/canonicalFacts.ts` (fares derived from `src/lib/pricing.ts`, owner pins for Pondicherry + MAA→Sri City) |
| Intents | `src/data/regionalIntents.ts` (internal only, `physicalPresence: false` everywhere) |
| Vehicles | `src/data/fleetSchemas.ts` (sedan/suv/crysta/tempo) |
| Services | page-level only (`ServicesPage`, `AirportTransfers`, `OneWayCabChennai`, `RoundTripTaxiChennai`, `OutstationTaxiChennai`, `TempoTravellerChennai`, `LuxuryCarRental`) — no canonical registry module |
| AI access | website + JSON-LD + `public/llms.txt` + server MCP (18 tools) |

## 4. Target vs Current Comparison Matrix

| Target element | Current location | Status | Authority source | Gap | Priority |
|---|---|---|---|---|---|
| Business entity | businessFacts / officialProfiles | IMPLEMENTED | businessFacts | none | — |
| Chennai core | regionalAuthority `core:chennai` | IMPLEMENTED | regionalAuthority | none | — |
| MAA hub | `core:maa-airport` + airportFacts | IMPLEMENTED | regionalAuthority + airportFacts | none | — |
| Core corridors (4) | CORRIDOR_SEEDS | IMPLEMENTED | regionalAuthority | reverse route IDs are `null` (path-only evidence) | P2 |
| Regional scope | regionalStates | IMPLEMENTED | regionalAuthority | Kerala still asserted elsewhere | P0 |
| Destinations | derived nodes | IMPLEMENTED | canonicalFacts | 8 no-evidence locations have no explicit NOT_CLAIMED node | P1 |
| Services | pages only | PARTIAL | none (page-level) | no canonical service registry | P1 |
| Vehicles | fleetSchemas / businessFacts / pricing | PARTIAL + DUPLICATED | three lists disagree | Luxury/Premium exists as a page but not as a fleet category | P1 |
| Commercial facts | canonicalFacts | IMPLEMENTED | canonicalFacts | none found | — |
| Local intents | regionalIntents | IMPLEMENTED (internal) | regionalIntents | not surfaced anywhere (by decision) | P3 |
| Reverse routes | reverseRouteContent + App routes | IMPLEMENTED | App.tsx | reverse legs lack their own canonical fact IDs | P2 |
| Booking journey | booking form / confirmation / review | PARTIAL | booking modules | no journey-stage model | P2 |
| AI access | site + JSON-LD + llms.txt + MCP | IMPLEMENTED | mixed | MCP + llms.txt contradict the authority layer | P0 |

## 5. Core Business / Chennai Hub Assessment

`core:chennai` is CORE with HIGH evidence (HQ address, pickup-zone register, homepage and tariff surfaces). Every corridor seed sets `origin: "Chennai"`, and destination nodes derive from Chennai-origin canonical facts. The parent relationship is genuinely modelled, not implied.

| Relationship | Exists | Authority | Gap |
|---|---|---|---|
| City Cabs → Chennai | Yes | businessFacts + regionalAuthority | none |
| Chennai → MAA | Yes | regionalAuthority core nodes | relationship is sibling-level (both CORE), not explicitly parent→child |
| Chennai → corridors | Yes | corridor `origin` | none |
| Chennai → destinations | Yes | canonicalFacts origin | none |
| Chennai → services | Partial | pages only | no registry to bind to |
| Chennai → booking | Yes | booking flow | not modelled semantically |
| Chennai → AI/MCP | Yes | get_service_area | payload restates businessFacts coverage alongside authority — two answers in one response |

## 6. MAA Airport Hub Assessment

IMPLEMENTED. Terminal register (T1/T4 domestic, T2 international), West MLCP pickup guidance, airport answer layer, dedicated hub route, and two airport canonical route IDs. Correctly CORE, correctly Chennai-located. The only modelling nuance: MAA is a peer CORE node rather than a child of `core:chennai` — semantically acceptable but the parent link is not machine-explicit.

## 7. Core Corridor Assessment

All four verified: canonical fact present, forward page present, registered reverse page present, v3.1 reverse knowledge assets present, directionality `VERIFIED/VERIFIED`. Sri City additionally carries the airport leg and hub pages.

Two honest weaknesses:
- `reverseRouteId` is `null` for all four — reverse legs are evidenced by registered path only, with no canonical commercial fact of their own.
- Corridor nodes and same-named destination nodes coexist (by design), which is correct but means an unaware consumer could double-count Sri City / Tada / Sullurupeta / Gummidipoondi.

Sri City is correctly modelled as a destination of a Chennai corridor, **except** that `businessFacts.branches` records a "City Cabs — Sri City operations" branch with coordinates. That single record turns Sri City into a quasi-independent operating entity in schema and MCP output.

## 8. Regional Scope Assessment

`regionalStates` = TN, AP, Puducherry, Karnataka. Telangana removed as decided. Blanket South India explicitly NOT_CLAIMED. Disclaimer states state membership never implies city coverage — correct.

Contradiction found: `businessFacts.primaryStates` still includes **Kerala**, and `public/llms.txt` states coverage "across Tamil Nadu, Andhra Pradesh, Karnataka and Kerala". The authority layer flags Kerala as NOT_CLAIMED, yet `get_service_area` returns `primaryStates` verbatim. This is an OVER-BROAD claim reaching AI consumers.

## 9. Destination Assessment

| Location | Canonical route | Dedicated page | Reverse | Classification today |
|---|---|---|---|---|
| Pondicherry | Yes (owner-pinned) | Yes | Yes | SUPPORTED_DESTINATION, HIGH |
| Tirupati | Yes | Yes | No | SUPPORTED, HIGH |
| Nellore | Yes | — | Yes | SUPPORTED, HIGH |
| Kanchipuram | Yes | generated | No | SUPPORTED, LOW/MEDIUM |
| Mahabalipuram | Yes | generated | No | SUPPORTED |
| Sriperumbudur | Yes | generated | No | SUPPORTED |
| Gummidipoondi | Yes | — | Yes | corridor + destination, HIGH |
| Tada | Yes | — | Yes | corridor + destination, HIGH |
| Sri City | Yes (+airport leg) | Yes | Yes | corridor + destination, HIGH |
| Sullurupeta | Yes | Yes | Yes | corridor + destination, HIGH |
| Chengalpattu | **No** | mentions only | No | unclassified |
| Ponneri | **No** | mentions + MCP service location | No | unclassified |
| Kavaraipettai | **No** | mentions only | No | unclassified |
| Karanodai | **No** | mentions only | No | unclassified |
| Thiruvallur | **No** | mentions only | No | unclassified |
| Sri Kalahasthi | **No** | mentions only | No | unclassified |
| Naidupeta | **No** | mentions only | No | unclassified |
| Guntur | **No** | mentions only | No | unclassified |

## 10. No-Evidence Location Assessment

Eight locations appear in TN location pages, long-tail sitemap, knowledge/intent data and (for Ponneri) MCP output, but have **no canonical route fact**. `notClaimed` contains only Kerala and blanket South India — so none of these eight is explicitly declared unclaimed. They are neither claimed nor disclaimed: the worst state for machine interpretation.

Correct treatment is to register them as explicit NOT_CLAIMED nodes with a gap reason — **not** to create routes.

## 11. Service Architecture Assessment

No canonical service registry exists. Service identity lives implicitly in three places: `ServiceType` in `canonicalFacts.ts`, `AuthorityServiceType` in `regionalAuthority.ts`, and page content. `businessFacts` has no `services` field. Consequence: no single ID binds "Airport Transfer" across page, schema, fare engine and MCP; group transport and luxury exist as pages with no authority node.

## 12. Vehicle Architecture Assessment

Three disagreeing lists:
- `pricing.ts` / `canonicalFacts` → `sedan | suv | crysta | tempo`
- `fleetSchemas.ts` → same four
- `businessFacts.fleetTypes` → six strings including "Luxury (Camry / Fortuner / BMW / Mercedes on request)"

Luxury/Premium is a marketed service with a page but has no fare vehicle, no schema entry and no MCP representation. Vehicles are correctly connected to fares and booking for the four canonical types.

## 13. Local / Reverse / Near-Me Intent Assessment

`regionalIntents.ts` covers 7 evidenced locations across the nine intent types, with `physicalPresence: false` and `presence: "SERVICE_AREA_ONLY"` everywhere, plus an explicit near-me disclaimer. The near-me rule is satisfied **in the intent layer**.

It is violated elsewhere: `businessFacts.branches` (Sri City, with lat/long) and `mcpServiceLocations` (Gummidipoondi, Tada, Ponneri, MAA) present operating points. The MCP tool hedges them as "owner-provided service locations, not verified legal branches" — good — but the Sri City entry is a full `BranchLocation` with coordinates and feeds schema, which is a physical-presence claim.

## 14. Customer Journey Assessment

Discover (routes/locations/blog), Evaluate (tariff/comparisons), Quote (fare engine), Book (booking form), Confirm (email + reference), Complete (admin status + invoicing), Review (review page) all exist as working modules. What is missing is any *model* of the journey — no stage IDs, no linkage from authority/intent nodes to a funnel stage. This is a semantic gap only; the funnel itself is intact.

## 15. AI / Search / MCP Architecture Assessment

Four separate channels exist and are correctly separated: crawlable HTML (prerendered), JSON-LD, `llms.txt`, server MCP (18 read-only tools with provenance). WebMCP absent — correctly so.

Findings: `get_service_area` mixes two authorities in one payload (businessFacts coverage + authority classification); `get_branch_locations` surfaces Ponneri and other non-route locations; `llms.txt` restates Kerala. No client-side import of `regionalAuthority` or `regionalIntents` was found — the performance guard is holding.

## 16. Authority Graph Status

- **CONNECTED** — entity, Chennai core, MAA core, 4 corridors, destination derivation, regional states, commercial facts, intent layer, MCP provenance.
- **PARTIAL** — Chennai→MAA parentage; service layer; journey model; reverse-leg canonical facts.
- **ORPHAN** — the 8 no-evidence locations; `regionalIntents` (internal by decision, so benign); Luxury/Premium fleet.
- **DUPLICATE AUTHORITY** — coverage stated in both `businessFacts` and `regionalAuthority`; vehicle lists in three modules.
- **MISSING** — canonical service registry; explicit NOT_CLAIMED nodes for the 8; journey stage model.
- **OVER-BROAD** — Kerala in `primaryStates` + `llms.txt`; Sri City branch record; Ponneri as an MCP location.

## 17. Gap Register

**P0 — structural authority**
1. Kerala asserted as a primary state in `businessFacts` and `llms.txt` while classified NOT_CLAIMED.
2. `get_service_area` emits unfiltered `primaryStates` / `serviceAreas` beside the authority block — two competing coverage answers in one AI response.
3. Sri City recorded as a branch with coordinates, contradicting `physicalPresence: false` and CORE-only-Chennai/MAA.

**P1 — major semantic**
4. No explicit NOT_CLAIMED nodes for Ponneri, Kavaraipettai, Karanodai, Thiruvallur, Chengalpattu, Sri Kalahasthi, Naidupeta, Guntur.
5. No canonical service registry binding the 6 service categories across pages, schema, fares and MCP.
6. Vehicle taxonomy split three ways; Luxury/Premium unrepresented.

**P2 — useful**
7. Reverse legs have no canonical route IDs (`reverseRouteId: null` on all 4 corridors).
8. Chennai→MAA parent link not machine-explicit.
9. Journey stage model absent.

**P3 — experimental**
10. Exposing the intent layer through MCP (deliberately deferred; no demonstrated need).

## 18. What Must NOT Be Built

Mass location pages for the 8 unclaimed places; duplicate corridor pages; any fake branch, address or GeoCircle; blanket South India or Kerala coverage; a second fare system; WebMCP; new MCP tools without demonstrated need; client-side imports of the authority/intent layers; artificial intent phrasing or keyword stuffing.

## 19. Recommended Future Architecture

Keep the current shape. Make `regionalAuthority` the **only** coverage answer, demote `businessFacts` coverage fields to inputs, add a services registry alongside the existing fact layers, unify vehicle identity on the pricing vocabulary, and record unclaimed geography explicitly instead of leaving it silent.

## 20. Recommended Build Sequence (not executed)

1. P0 coverage-truth alignment (Kerala, MCP payload, Sri City presence semantics).
2. P1 explicit NOT_CLAIMED registry for the 8 locations.
3. P1 canonical service registry.
4. P1 vehicle taxonomy unification.
5. P2 reverse-leg fact IDs and Chennai→MAA parentage.
6. P2 journey stage model.

Each step is data/server-side only; none touches booking, pricing values, UI or the client bundle.

## 21. Performance Protection

Static inspection found no import of `regionalAuthority` or `regionalIntents` from `src/pages`, `src/components` or `src/hooks`. All authority modules are consumed by build-time audits and the server MCP bundle. No client bundle impact; no broad performance test warranted.

## 22. Booking KPI Protection

No authority, intent or AI module participates in booking eligibility, fare calculation, confirmation, cancellation or the airport/outstation funnels. Fares flow one way: `pricing.ts` → `canonicalFacts` → representations. Risk to the booking KPI from the recommended sequence is nil provided `pricing.ts`, the booking form and the edge functions remain untouched.

## 23. Final Organization Diagram

```text
CITY CABS CHENNAI
├── BUSINESS ENTITY ........................ IMPLEMENTED (coverage fields OVER-BROAD)
├── CORE BUSINESS HUB — CHENNAI ............ IMPLEMENTED
├── CORE OPERATIONAL HUB — MAA ............. IMPLEMENTED (parent link PARTIAL)
├── CORE SERVICE AREAS (2) ................. IMPLEMENTED
├── CORE CORRIDORS (4) ..................... IMPLEMENTED
│   ├── Gummidipoondi ...................... IMPLEMENTED
│   ├── Sri City ........................... IMPLEMENTED (branch record OVER-BROAD)
│   ├── Tada ............................... IMPLEMENTED
│   └── Sullurupeta ........................ IMPLEMENTED
├── REGIONAL SCOPE ......................... IMPLEMENTED
│   ├── Tamil Nadu / Andhra Pradesh ........ IMPLEMENTED
│   ├── Puducherry / Karnataka ............. IMPLEMENTED
│   └── Kerala ............................. OVER-BROAD (claimed outside authority)
├── SUPPORTED DESTINATIONS ................. IMPLEMENTED
│   └── 8 no-evidence locations ............ MISSING (no NOT_CLAIMED node)
├── SERVICES ............................... PARTIAL (no registry)
├── VEHICLES ............................... DUPLICATED (3 lists)
├── COMMERCIAL FACTS ....................... IMPLEMENTED
├── LOCAL / ROUTE INTENTS .................. IMPLEMENTED (internal only)
├── CUSTOMER JOURNEY ....................... PARTIAL (no stage model)
└── AI / SEARCH / MCP ...................... IMPLEMENTED
    └── WebMCP ............................. NOT_APPLICABLE
```

## 24. Final Recommendation

**STRUCTURAL GAPS EXIST — BUILD SEQUENCE REQUIRED**

The authority model itself is sound and does not need redesign. Three P0 truth-alignment gaps and three P1 semantic gaps remain, all fixable in data/server layers without touching booking, pricing values, UI or the client bundle.

Audit complete. No code, data, fares, routes, MCP or content were modified.
