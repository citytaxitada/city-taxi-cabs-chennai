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

Each page is scored 0–100 across the requested audit areas: CTR engineering, metadata uniqueness, query-intent coverage, GBP sync, local entity completeness, geo signals, E-E-A-T, AI-search readiness, competitor gap, reverse-route uniqueness, "near me" strength, trust signals, internal linking, snippet simulation, and impression-vs-CTR diagnosis. Scoring is deterministic and re-runnable so future phases can measure movement.

Every recommendation carries: current state · competitor benchmark · expected impact (CTR / SEO / AI citation / local) · risk (Low/Medium/High) · priority (P0/P1/P2).

## Added in this revision

1. **AI visibility baseline (not just readiness).** For each audited page, run its head queries through Google AI Overview, Gemini, Bing Copilot, ChatGPT Search and Perplexity and record `cited` / `partial` / `not cited` / `competitor cited`, plus the passage that was actually retrieved. This is the before-picture Phase 14 gets measured against.
2. **Rendered SERP snippet comparison.** Side-by-side snippet blocks — ours vs HJ Cabs vs Savaari vs the other Top-10 holders — with a winner call and the reason (offer clarity, price visibility, trust wording, freshness, brand).
3. **Search-intent clustering.** The 50+ queries each page ranks for are grouped into clusters (Airport, Industrial, Corporate, Pilgrimage, Night, Family, One-way, Round-trip, Outstation, Near-me) so rising impressions can be attributed to a cluster rather than a page.
4. **AI passage competition.** Per question: which page answers best today, the competitor passage, our passage, and the specific missing fact.
5. **Knowledge Asset score comparison.** v3.1 pages (Sullurpeta, Gummidipoondi, Sri City) vs non-v3.1 pages on impressions, CTR, position and AI citation rate — does the knowledge architecture actually outperform.
6. **E-E-A-T consistency, not just presence.** Phone, address, GST, hours, policies, review count, corporate identity and NAP compared across website, GBP, social profiles and directories; mismatches listed.
7. **AI citation opportunity scoring (0–100).** Ranked by information gain, competitor weakness and evidence availability — so effort goes where citation is winnable.
8. **Lost-click / revenue opportunity.** Expected CTR at the page's actual position minus observed CTR × impressions = potential lost clicks, converted to an enquiry-value range.
9. **AI Overview cannibalization classification.** Each query labelled likely AI Overview / traditional / featured snippet / local pack, to separate "bad snippet" from "Google answered it".
10. **Local Pack audit.** Near-me and "taxi in {town}" queries mapped to Top-3 / Top-10 / absent in the Maps pack, with GBP proximity notes.
11. **Entity competition.** Entity richness (cities, industrial areas, stations, ports, hotels, landmarks, airports, universities) counted for us vs HJ / Savaari / Gozo — who owns the entity graph.
12. **AI prompt coverage run.** Reuse the existing prompt-set method: 50+ real prompts, recording retrieved source, competitor, winner and missing section.

## Deliverables

24 files under `audits/core-service-search-audit-v1.0/`:

```text
01-executive-summary.md        13-reverse-route-analysis.csv
02-route-scorecard.csv         14-near-me-audit.csv
03-meta-title-audit.csv        15-internal-linking.md
04-meta-description-audit.csv  16-trust-signals.csv
05-keyword-intent.csv          17-impression-vs-ctr-diagnosis.md
06-duplicate-analysis.csv      18-priority-fixes.md
07-google-business-sync.md     19-quick-wins.md
08-local-entity-audit.csv      20-master-roadmap.md
09-eeat-audit.md               21-ai-visibility-baseline.md
10-ai-search-readiness.csv     22-serp-snippet-comparison.md
11-ai-overview-readiness.md    23-ai-citation-opportunities.csv
12-competitor-gap-analysis.md  24-lost-click-opportunities.csv
```

Items 3, 4, 5, 9, 10, 11 and 12 fold into the files above: intent clusters into `05`, passage competition and prompt coverage into `12`, Knowledge Asset comparison and cannibalization into `17`, Local Pack into `14`, entity competition into `08`, E-E-A-T consistency into `09`.

## Technical approach

- New read-only script `scripts/audit-core-service-visibility.mjs`, modelled on `scripts/audit-ai-citation-ctr.mjs` (same sitemap parser, same GSC JSON staging, same graceful degradation on stale feeds). Writes only into `audits/core-service-search-audit-v1.0/`.
- Competitor SERP and entity data pulled via the Semrush tooling plus live competitor page fetches; cached as JSON beside the deliverables so the run reproduces.
- AI-engine visibility checks are live queries against each assistant's public surface where reachable; anything not programmatically reachable is recorded as **Requires Manual Verification** with the exact prompt to run, never guessed.
- Lost-click maths uses a position-indexed CTR curve; every row shows position, expected CTR, actual CTR and the delta so the number is auditable.
- Site-wide duplicate/canonical/schema sweep runs over the full sitemap universe in the same pass.
- Nothing under `src/`, `public/`, or `supabase/` is touched.

## Out of scope for Phase 13

Applying any fix. `20-master-roadmap.md` ends at an approval gate. **The audit framework freezes after this phase** — Phase 14 onward is execution and measurement, not more audit surface.

