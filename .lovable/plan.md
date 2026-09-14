# Regional Location SEO + AI Search Authority Audit v1.0 — Audit Only

No code, content, schema, sitemap, pricing or MCP changes in this run. Output is a written
audit set under `audits/regional-location-ai-authority-v1.0/` plus one read-only analyzer
script used to build the matrices.

## What I can measure, and what I cannot

Being explicit up front, because several phases depend on access I do not have.

| Source | Status |
|---|---|
| Repository (all data, pages, prerender, schema, MCP, sitemaps, robots) | Full access — deterministic |
| Live published HTML (cabschennai.in) | Full access via fetch |
| Google Search Console (organic clicks, impressions, CTR, position, query/page, index state) | Connected — usable |
| GSC rich-result / AI-feature enhancement reports | Not exposed by the API — will be reported as unavailable, never estimated |
| Google AI Overview / AI Mode live results | No programmatic access. Can only record indirect evidence (SERP-level search data, competitor pages). Will be marked UNMEASURED unless you paste observed results |
| Gemini / ChatGPT Search / Perplexity grounded answers | Same — no first-party API for citation testing. UNMEASURED unless you supply observations |
| Bing Webmaster Tools AI Performance | No connector available in this project. UNMEASURED |
| Semrush (rankings, competitors, keyword demand, backlinks) | Available — used for the competitor/retrieval-gap phase |
| Crawl accessibility for OAI-SearchBot / PerplexityBot / Google-Extended | Verifiable from `robots.txt` and live response headers |

Any AI-platform row in the deliverables will carry platform, query, date and retrieval mode,
or be left blank. Nothing gets fabricated to fill a matrix.

### Evidence-separation rules

- Historical AI evidence already in `audits/` (ai-visibility, ai-citation-benchmark,
  ai-authority, external-entity-authority, mcp-health) is reproduced only in a clearly
  labelled HISTORICAL / NON-CURRENT section, preserving its original platform, query set,
  date, methodology and stated limitations.
- Historical evidence is never merged into, averaged with, or used to fill current
  measurement cells. Current platform status stays UNMEASURED unless observed during this
  audit or supplied by you.
- GSC supplies City Cabs query/page performance only. Semrush supplies SERP competitors,
  ranking context and estimated demand only. External competitor/retrieval evidence is
  reported in its own tables, never blended with GSC rows.

### P0 gating rule

No new location page, content expansion, AI enhancement or entity optimization may be
recommended until every P0 factual/entity contradiction on existing public surfaces is
either resolved or explicitly classified. A new page is never proposed as a workaround for
an unresolved authority conflict elsewhere on the site. Phase E therefore blocks Phase J:
the roadmap will state this dependency per item.

### Prohibited recommendations

Mass location pages, fake branches, fake addresses, duplicate GBPs, blanket "South India"
coverage, keyword stuffing, and "AI-only" schema are out of scope and will not appear in
any output.

## Phase A — Repository authority trace

Trace and map every producer of location/service-area identity: `businessFacts`,
`canonicalFacts`, `regionalAuthority`, `regionalIntents`, `serviceLocations`,
`destinationKnowledge`, `districtKnowledge`, `localityKnowledge`, `areaEntities`,
`routeDetails`, `routeContent`, `reverseRouteContent`, `forwardRouteKnowledge`,
`clusterQueryIntent`, `clusterLegFacts`, `sriCityHubPages`, `internalLinksMap`,
`intentMap`, `knowledgeEvidence`, the 18 MCP tools, `llms.txt`, `index.html` JSON-LD,
page-level JSON-LD, prerender metadata, sitemaps, robots, canonicals, hreflang,
footer/nav links, blog content.

Output: `01-authority-map.md` + `02-producer-inventory.csv` (location, file, kind of claim,
whether it is derived or hardcoded).

## Phase B — Location truth matrix

One row per location named anywhere in the repo, with the requested fields
(canonicalName, aliases, state, district, authorityClass, physicalPresence,
serviceAreaStatus, local/outstation/airport/reverse support, routeIds, pageIds,
canonicalUrls, GBP relevance, MCP exposure, JSON-LD exposure, llms exposure,
evidenceSource, lastVerified, risk) and classes CORE / CORE_CORRIDOR /
SERVICE_AREA_ONLY / DROP_OFF_ONLY / NOT_SUPPORTED / NOT_CLAIMED / AMBIGUOUS.

AMBIGUOUS is a hard stop: any such row is listed for owner decision, never resolved by me.

Output: `03-location-truth-matrix.csv`.

## Phase C — Query intent matrix

Build the full location × intent grid from your list (Chennai, MAA, Sri City,
Gummidipoondi, Tada, Sullurupeta, Ponneri, Kavaraipettai, plus Nellore / Naidupeta /
Gudur / Venkatagiri as drop-only), including spelling variants, "near me" variants and
both directions.

Columns: `query`, `location`, `queryIntent`, `businessMeaning`, `authorityClass`,
`localTaxiIntent`, `serviceAreaIntent`, `routeIntent`, `airportIntent`, `railwayIntent`,
`corporateIntent`, `pilgrimageIntent`, `currentOwnerPage`, `recommendedOwnerPage`,
`shouldTarget`, `reason`.

Intent vocabulary: LOCAL_TAXI, SERVICE_AREA, OUTSTATION, ROUTE, AIRPORT_TRANSFER,
RAILWAY_TRANSFER, CORPORATE, INDUSTRIAL, TOURISM, PILGRIMAGE, NEAR_ME, UNSUPPORTED,
AMBIGUOUS. AMBIGUOUS and UNSUPPORTED rows carry `shouldTarget = no` pending your decision.

Output: `04-query-intent-matrix.csv`.

## Phase D — Google Search measurement

From GSC: index/canonical state of each location page, and per-query and per-page
clicks, impressions, CTR, average position over the latest complete window, filtered
to the location query set. Organic reported separately; AI-feature data reported as
unavailable. Semrush adds ranking position and demand context, labelled as estimated.

Output: `05-gsc-location-performance.csv` + `06-search-findings.md`.

## Phase E — Live fact-conflict audit (P0)

Fetch the live published HTML for every location/corridor page (Chennai hub, airport hub,
Sri City, Sullurupeta, Gummidipoondi, Tada, route pages, reverse routes, locality pages,
TN district hubs) and diff rendered content, prerendered content and JSON-LD against
`regionalAuthority` + `canonicalFacts` for: fare, distance, direction, local-vs-service-area
wording, branch wording, airport relationships, "near me" claims, state/coverage claims.

Known risks explicitly checked: Kerala leakage, Sri City branch semantics, Ponneri and
Kavaraipettai exposure without evidence, duplicate coverage authority between
`businessFacts.primaryStates` and `regionalAuthority`, route-direction semantics.

Output: `07-live-fact-conflicts.csv` (severity-ranked, no repairs performed).

## Phase F — Entity, schema and GBP audit

Per priority location: presence and correctness of Organization, LocalBusiness,
TaxiService, Service, Place, `areaServed` / `serviceArea`, route relationships, canonical
URLs, justified `sameAs`, BreadcrumbList, FAQPage, Offer — and whether structured data
matches visible content. Plus a GBP/entity-signal gap list based on `officialProfiles`,
NAP data and public evidence. No fake branches, addresses, duplicate profiles or
AI-only schema will be recommended.

Output: `08-entity-schema-audit.md` + `09-gbp-entity-gaps.md`.

## Phase G — MCP coverage audit (kept separate)

Validate all 18 tools' location/service-area responses against `regionalAuthority`.
Reported in its own matrix and never counted as search or citation evidence.

Output: `10-mcp-coverage-matrix.csv`.

## Phase H — Page audit and cannibalization

Every existing location/corridor page scored on the listed dimensions and classified
KEEP / REPAIR / CONSOLIDATE / DE-EMPHASIZE / NOT_CLAIMED / NO NEW PAGE, with overlap
and cannibalization pairs identified. No mass page creation recommended; a new page is
proposed only where the matrix proves an unserved, evidenced intent.

Output: `11-page-audit.csv` + `12-cannibalization.md`.

## Phase I — Competitor and retrieval gap

For each core geography, the sources actually ranking (Semrush SERP + GSC competitors)
with reasoned causes, separating confirmed evidence from inference.

Output: `13-competitor-gap.md`.

## Phase J — Strategy and priority roadmap

Per location: intent to win, owning page, intent type, new page vs repair, first-party
evidence that makes us authoritative, missing external signals, and which AI systems
retrieve us (only where measured). Then P0/P1/P2/P3 with exact files each remediation
would touch, plus explicit "do nothing — current architecture is correct" calls.

The executive summary answers, per important location, in one table: what City Cabs
truthfully claims, which search intent it should own, the exact page that owns it, the
evidence proving the claim, what Google sees, what each AI system sees where measured, and
the single change that would most improve discoverability without creating a geographic or
entity contradiction.

Output: `14-strategy.md`, `15-priority-roadmap.md`, `16-do-nothing.md`,
`17-historical-ai-evidence.md` (labelled non-current), and `00-executive-summary.md`.

## Technical notes

- One new read-only script, `scripts/audit-regional-location-authority.mjs`, generates
  the deterministic matrices (Phases A, B, C, E-source side, G, H) and is registered in
  `scripts/audit-all.mjs` only if you approve that as part of the run.
- Live HTML checks use fetch against the published domain; no writes.
- Nothing under pricing, booking, database, payments, analytics, MCP transport, auth,
  `schemaSerializer`, `entityGraph`, URLs, canonicals, robots, hreflang, sitemap,
  rendering or bundle is modified.

## Open decision before I start

For Phases 6–10 (AI Overview, Gemini, ChatGPT Search, Perplexity, Copilot/Bing) I have
no measurement channel. Options: leave those matrices structurally complete but marked
UNMEASURED, or you paste observed results for the priority queries and I fold them in
with platform/query/date/mode recorded.
