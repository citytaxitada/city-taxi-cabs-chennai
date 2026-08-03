# Phase 13 — Core Service Area Search Visibility Audit v1.0 (Audit Only)

Diagnose why impressions are rising while CTR stays low across the top 20 revenue pages, benchmark against the competitors actually ranking in the Top 10, and produce an additive-only roadmap. No source, schema, URL, canonical, metadata or content changes in this phase.

## What gets audited

Top 20 pages, forward + reverse + service hubs:

- Sri City, Tada, Sullurpeta, Gummidipoondi, Nellore, Ponneri (both directions)
- Pondicherry, Vellore, Bangalore, Tirupati (forward + reverse where a page exists)
- `/airport-transfers`, `/tariff`, `/`, `/one-way-cab-chennai`, `/outstation-taxi-chennai`, `/corporate-cab-chennai`, `/contact`

Selection is data-driven: rank the sitemap universe by live GSC 90-day impressions, then force-include the corridor pages named above so the audit covers the strategic set even where impressions are still small.

**Site-wide sweep (all indexed URLs).** In addition to the deep top-20 report, every URL in the sitemap universe is scanned for duplicate/near-duplicate titles, descriptions, H1, OG/Twitter titles, canonical mismatches, missing or conflicting schema nodes, and thin entity coverage. Findings land in `06-duplicate-analysis.csv` (site-wide rows flagged `scope=sitewide`) so global issues surface even outside the top 20.

## Evidence sources

| Source | Used for |
|---|---|
| Google Search Console (90d, page + page/query + page/device) | Impressions, clicks, CTR, position, query intent, cannibalization |
| Live HTML fetch of `https://cabschennai.in` | Title, description, H1, OG/Twitter, JSON-LD, TLDR/answer blocks, passage structure, internal links |
| Semrush SERP + domain tools | Who actually ranks Top 10 per query, keyword difficulty, competitor authority |
| Live fetch of competitor pages (HJ Cabs, Savaari, Gozo, Bharat Taxi, Chiku, TaxiBazaar, MMT/Goibibo where they rank) | Snippet construction, feature coverage, trust wording — comparison only, never copied |
| Repo data (`reverseRouteContent.ts`, `knowledgeEvidence.ts`, `businessFacts.ts`, `internalLinksMap.ts`, `intentMap.ts`, GBP schema in `gbpLocalBusiness.ts`) | Entity graph, evidence coverage, link equity, GBP alignment |

Where a source is unavailable (e.g. GBP fields that live outside the repo), the report marks the row **Requires Manual Verification** rather than guessing.

## Scoring model

Each page is scored 0–100 across 15 dimensions matching the requested audit areas: CTR engineering, metadata uniqueness, query-intent coverage, GBP sync, local entity completeness, geo signals, E-E-A-T, AI-search readiness, competitor gap, reverse-route uniqueness, "near me" strength, trust signals, internal linking, snippet simulation, and impression-vs-CTR diagnosis. Scoring is deterministic and re-runnable so future phases can measure movement.

Every recommendation carries: current state · competitor benchmark · expected impact (CTR / SEO / AI citation / local) · risk (Low/Medium/High) · priority (P0/P1/P2).

## Deliverables

All 20 files under `audits/core-service-search-audit-v1.0/`:

```text
01-executive-summary.md        11-ai-overview-readiness.md
02-route-scorecard.csv         12-competitor-gap-analysis.md
03-meta-title-audit.csv        13-reverse-route-analysis.csv
04-meta-description-audit.csv  14-near-me-audit.csv
05-keyword-intent.csv          15-internal-linking.md
06-duplicate-analysis.csv      16-trust-signals.csv
07-google-business-sync.md     17-impression-vs-ctr-diagnosis.md
08-local-entity-audit.csv      18-priority-fixes.md
09-eeat-audit.md               19-quick-wins.md
10-ai-search-readiness.csv     20-master-roadmap.md
```

## Technical approach

- New read-only script `scripts/audit-core-service-visibility.mjs`, modelled on the existing `scripts/audit-ai-citation-ctr.mjs` (same sitemap parser, same GSC JSON staging pattern, same graceful degradation when a feed is stale). It writes only into `audits/core-service-search-audit-v1.0/`.
- Competitor SERP data is pulled through the Semrush tooling and cached as JSON alongside the deliverables so the run is reproducible.
- CTR gap is computed against a position-indexed CTR curve — expected clicks at the page's actual average position minus observed clicks — which is what turns "low CTR" into a per-page lost-clicks number.
- The only files created are the audit script and the 20 deliverables plus cached data. Nothing under `src/`, `public/`, or `supabase/` is touched.

## Out of scope for Phase 13

Applying any fix. The roadmap in `20-master-roadmap.md` ends at an approval gate; implementation becomes Phase 14 once you pick the tiers to execute.
