# Canonical Commercial Fact Consistency — test run

Generated: 2026-08-22T15:54:40.040Z

BLOCKING checks: 38/41 passed
REPORTED findings (owner decision required, non-blocking unless STRICT=1): 14

## Blocking checks

| Check | Result | Expected | Actual |
|---|---|---|---|
| route IDs are unique | PASS | 51 | 51 |
| no alias resolves to two canonical routes | PASS | 0 | 0 |
| mandatory route present: CHENNAI_PONDICHERRY | PASS | present | present |
| mandatory route present: CHENNAI_GUMMIDIPOONDI | PASS | present | present |
| mandatory route present: CHENNAI_AIRPORT_SRI_CITY | PASS | present | present |
| mandatory route present: CHENNAI_TIRUPATI | PASS | present | present |
| mandatory route present: CHENNAI_NELLORE | PASS | present | present |
| every canonical URL is a registered route (no SPA fallback) | PASS | 0 invalid | 0 invalid |
| every fact carries validFrom + lastVerified + source + status | PASS | 0 |  |
| no derived estimate is labelled PUBLISHED | PASS | 0 |  |
| MCP still exposes 18 tools | PASS | 18 | 18 |
| MCP is read-only (no write/mutating tool) | PASS | all readOnlyHint:true | all readOnlyHint:true |
| MCP canonical URL matches record (CHENNAI_PONDICHERRY) | PASS | https://cabschennai.in/chennai-to-pondicherry-taxi | https://cabschennai.in/chennai-to-pondicherry-taxi |
| MCP distance matches record (CHENNAI_PONDICHERRY) | PASS | 150 | 150 |
| MCP sedan fare matches record (CHENNAI_PONDICHERRY) | PASS | 2900 | 2900 |
| MCP labels fare status (CHENNAI_PONDICHERRY) | PASS | ESTIMATED | ESTIMATED |
| MCP canonical URL matches record (CHENNAI_GUMMIDIPOONDI) | PASS | https://cabschennai.in/chennai-to-gummidipoondi-taxi | https://cabschennai.in/chennai-to-gummidipoondi-taxi |
| MCP distance matches record (CHENNAI_GUMMIDIPOONDI) | PASS | 60 | 60 |
| MCP sedan fare matches record (CHENNAI_GUMMIDIPOONDI) | PASS | 2600 | 2600 |
| MCP labels fare status (CHENNAI_GUMMIDIPOONDI) | PASS | ESTIMATED | ESTIMATED |
| MCP canonical URL matches record (CHENNAI_AIRPORT_SRI_CITY) | **FAIL** | https://cabschennai.in/chennai-airport-to-sri-city | https://cabschennai.in/chennai-to-sricity-taxi |
| MCP distance matches record (CHENNAI_AIRPORT_SRI_CITY) | **FAIL** | 95 | 100 |
| MCP sedan fare matches record (CHENNAI_AIRPORT_SRI_CITY) | **FAIL** | 2300 | 2600 |
| MCP labels fare status (CHENNAI_AIRPORT_SRI_CITY) | PASS | ESTIMATED | ESTIMATED |
| MCP canonical URL matches record (CHENNAI_TIRUPATI) | PASS | https://cabschennai.in/chennai-to-tirupati-taxi | https://cabschennai.in/chennai-to-tirupati-taxi |
| MCP distance matches record (CHENNAI_TIRUPATI) | PASS | 135 | 135 |
| MCP sedan fare matches record (CHENNAI_TIRUPATI) | PASS | 2675 | 2675 |
| MCP labels fare status (CHENNAI_TIRUPATI) | PASS | ESTIMATED | ESTIMATED |
| MCP canonical URL matches record (CHENNAI_NELLORE) | PASS | https://cabschennai.in/chennai-to-nellore-taxi | https://cabschennai.in/chennai-to-nellore-taxi |
| MCP distance matches record (CHENNAI_NELLORE) | PASS | 180 | 180 |
| MCP sedan fare matches record (CHENNAI_NELLORE) | PASS | 3350 | 3350 |
| MCP labels fare status (CHENNAI_NELLORE) | PASS | ESTIMATED | ESTIMATED |
| search_routes returns the canonical URL | PASS | https://cabschennai.in/chennai-to-pondicherry-taxi | https://cabschennai.in/chennai-to-pondicherry-taxi |
| list_routes emits only registered canonical URLs | PASS | 0 |  |
| no retired Google CID in any MCP response | PASS | absent | absent |
| no double-origin URL in any MCP response | PASS | absent | absent |
| no sensitive token in MCP output: SUPABASE_SERVICE_ROLE | PASS | absent | absent |
| no sensitive token in MCP output: service_role | PASS | absent | absent |
| no sensitive token in MCP output: process.env | PASS | absent | absent |
| no sensitive token in MCP output: @gmail.com | PASS | absent | absent |
| retired CID removed from MCP provenance source | PASS | absent | absent |

## Reported findings

```
FACT_CONSISTENCY_FAILURE
  check: UNRESOLVED_COMMERCIAL_FACT CHENNAI_PONDICHERRY.distanceKm
  expected: single authoritative value
  found: 150 (src/data/allRoutes.ts + public/llms.txt) vs 160 (route page title / src/data/fareDestinations.ts)
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: UNRESOLVED_COMMERCIAL_FACT CHENNAI_PONDICHERRY.publishedSedanOneWay
  expected: single authoritative value
  found: 3000 (src/data/allRoutes.ts band minimum, route page title) vs 3200 (public/llms.txt (hub + one-way entries))
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: UNRESOLVED_COMMERCIAL_FACT CHENNAI_AIRPORT_SRI_CITY.publishedSedanOneWay
  expected: single authoritative value
  found: 2800-3300 (src/pages/SriCity.tsx visible 'Sedan One-Way' card) vs 3000 (src/pages/SriCity.tsx meta description, OG, FAQ JSON-LD, MGR Central block)
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_TIRUPATI
  expected: 135 km
  found: 140 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_NELLORE
  expected: 180 km
  found: 175 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_SRICITY
  expected: 100 km
  found: 90 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_MAHABALIPURAM
  expected: 60 km
  found: 58 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_COIMBATORE
  expected: 510 km
  found: 500 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_RAMESWARAM
  expected: 580 km
  found: 575 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_KODAIKANAL
  expected: 465 km
  found: 525 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_OOTY
  expected: 560 km
  found: 555 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_HOSUR
  expected: 45 km
  found: 305 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_HYDERABAD
  expected: 630 km
  found: 625 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

FACT_CONSISTENCY_FAILURE
  check: llms.txt distance drift CHENNAI_TIRUNELVELI
  expected: 620 km
  found: 625 km
  status: BLOCKED (not synchronised — awaiting owner confirmation)

```

## Route validation matrix

See `route-validation-matrix.csv`.