
# Enterprise Engineering Audit v1.0 — Execution Plan

## Objective
Produce a **read-only** audit of the CabsChennai.in codebase and generate the 25 deliverables in the specification plus a Final Scorecard, a phased Repair Plan, and a `business-impact-report.md`. **No feature work, no content expansion, no architectural changes.** Every finding must be traceable to a file:line or an existing audit artifact.

## Guiding Rules
- Additive only: audit outputs are new files under `audits/engineering-v1/`. No source files touched.
- Reuse existing signals first (`audits/*.csv`, `seo-audit-report.*`, `route-content-audit.md`, `https-audit-report.json`, `sitemap-audit-report.csv`, Phase 1/2/2.5 reports).
- Any claim not verifiable from repo state is labeled **"Requires Manual Verification"** (e.g. real Lighthouse/CWV, live GSC counts, GBP data, real screen-reader passes).
- No new npm scripts, no new audit runners in this phase. If a gap needs tooling, it is filed as a repair item, not built now.
- Preserve constraints already in memory: single AggregateRating in `index.html`, no per-type sitemaps, non-www canonical, `has_role`/user_roles pattern, etc.

## Deliverables Layout
```text
audits/engineering-v1/
├── 01-architecture-audit.md
├── 02-code-quality-report.md
├── 03-typescript-report.md
├── 04-react-report.md
├── 05-routing-report.md
├── 06-technical-seo-report.md
├── 07-gsc-readiness-report.md
├── 08-schema-audit.md
├── 09-entity-graph-report.md
├── 10-ai-search-report.md
├── 11-eeat-report.md
├── 12-helpful-content-report.md
├── 13-content-audit.csv
├── 14-internal-link-report.md
├── 15-sitemap-report.md
├── 16-rich-results-report.md
├── 17-performance-report.md
├── 18-accessibility-report.md
├── 19-security-report.md
├── 20-international-seo-report.md
├── 21-gbp-alignment-report.md
├── 22-ai-trust-report.md
├── 23-completion-report.md
├── 24-technical-debt.md
├── 25-final-scorecard.md
├── business-impact-report.md
└── repair-plan.md
```

## Execution Phases (audit-only)

### Phase 1 — Evidence Collection (read-only)
1. Inventory: `src/pages`, `src/components`, `src/data`, `scripts/`, `supabase/functions`, `public/sitemap-*.xml`, `index.html`, `vite.config.ts`, all files in `audits/`.
2. Route map: extract every `<Route>` from `src/App.tsx` + dynamic route generators (localities, districts, TN slugs, routes, fare clusters).
3. Prerender + schema inventory: parse `scripts/vite-plugin-prerender.mjs`, `src/lib/entityGraph.ts`, `src/components/SEOHead.tsx`, all page-level `<script type="application/ld+json">` usages.
4. Reuse existing CSVs/JSONs as raw evidence rather than re-deriving them.

### Phase 2 — Report Authoring (parallel where independent)
Group A (structural): 01, 02, 03, 04, 05, 24.
Group B (SEO/schema): 06, 07, 08, 09, 15, 16, 20.
Group C (content/AI/EEAT): 10, 11, 12, 13, 14, 22, 23.
Group D (ops): 17, 18, 19, 21.
Each report follows a fixed shape: **Scope · Method · Findings (with file:line refs) · Severity · Repair recommendation · Manual-verification items**.

### Phase 3 — Consolidation
- `25-final-scorecard.md`: 20-dimension table (Current / Target / Gap / Repair Priority), scored 0–100 using the evidence gathered.
- `business-impact-report.md`: ranks pages/clusters by likely booking value using existing `intent-matrix.csv`, `indexation-priority.csv`, `search-performance-history.csv`, and route commercial signals (airport, one-way, Pondy, Tirupati, Bangalore, corporate, tempo).
- `repair-plan.md`: Phase A/B/C/D roadmap. Each item = {Reason, Expected benefit, Risk, Effort, Regression risk, Dependencies}.

## Method Notes per Report (abridged)

- **01 Architecture** — dependency direction, cycles (via `rg` import graph), dead files (unreferenced under `src/`), duplicate components (e.g. `BookReliableCab*`, alias pages), Supabase edge-function sprawl.
- **02 Code Quality** — grep for `TODO|FIXME|console\.(log|debug)|@ts-ignore|as any|!\.` across `src/` + `supabase/functions/`, plus file size / component length outliers.
- **03 TypeScript** — `tsconfig` strictness flags actually in force, `any`/`unknown` density, generic Supabase typing usage, duplicate interface names.
- **04 React** — Hook-rule risks, missing `key` on list renders, `useEffect` fetch-without-cleanup, memo/callback opportunities in hot components (Header, Hero, Chatbot, Assistant), ErrorBoundary coverage vs lazy routes.
- **05 Routing** — enumerate every route, cross-check against sitemaps + prerender manifest, list orphaned routes and duplicate URLs (Book/ReliableCab aliases, hub aliases).
- **06 Technical SEO** — title/desc length distribution vs 60/160 caps (reuse `snippet-length.csv`), canonical uniformity, heading hierarchy sampling on top 20 templates, indexability flags.
- **07 GSC Readiness** — predict per-cluster risk using `indexation-priority.csv` + duplicate-canonical memory + freshness CSV.
- **08 Schema** — validate every JSON-LD emitter (index.html graph, SEOHead ReserveAction, per-page schemas in destinations/districts/localities/routes, ServiceNetwork graph). Flag missing required props, invalid `@type`, broken `@id`.
- **09 Entity Graph** — verify `@id` linkage from `entityGraph.ts` across pages; identify disconnected nodes.
- **10 AI Search** — coverage of TL;DR, FAQ, definitions, comparison tables, speakable, citation stacks across template types.
- **11 EEAT** — About, Contact NAP, author/editorial signals, `EEATBlock` presence per template.
- **12 Helpful Content** — commercial/informational balance per cluster.
- **13 Content Audit** — CSV: url, words, unique%, boilerplate%, headings, faq-unique. Derive from existing `route-content-audit.md` + spot sampling; mark computed cells vs Requires Manual Verification.
- **14 Internal Linking** — hub→spoke coverage from `internalLinksMap.ts`, `topicGraph.ts`, Footer, PopularRoutes; orphan detection.
- **15 Sitemap** — cross-check `sitemap-priority.xml` + `sitemap-long-tail.xml` vs route registry vs canonical rules; confirm no per-type sitemaps regressed.
- **16 Rich Results** — per-type eligibility matrix (LocalBusiness ✓, Breadcrumb, FAQ where visible, CollectionPage on ServiceNetwork, SearchAction, Speakable, Review sitewide-only).
- **17 Performance** — static signals only (bundle chunking config, image formats present in `src/assets/`, PWA/runtime caching). Real Lighthouse/CWV → Manual Verification.
- **18 Accessibility** — static grep for contrast tokens, icon-only Buttons without `aria-label`, single `<main>`, duplicate ids, tap-target sizing. Live screen-reader → Manual Verification.
- **19 Security** — RLS presence via existing migrations, edge-function `verify_jwt` posture (`config.toml`), secret leaks in client code, CSP/headers currently shipped, dependency review via `code--dependency_scan`.
- **20 International SEO** — hreflang registry vs pruning memory, `x-default`, en-IN OG locale.
- **21 GBP Alignment** — NAP vs `mem://project/company-nap-identity`; service-area vs district/locality coverage. Live GBP data → Manual Verification.
- **22 AI Trust** — factual density, transparency blocks, entity consistency across pages.
- **23 Completion** — placeholder/mock/stub search, missing alt text, empty section detection.
- **24 Technical Debt** — merge findings from 01–23, rank Critical/High/Medium/Low with effort + risk.
- **25 Scorecard** — 20-row table + one-paragraph executive summary.
- **business-impact-report.md** — top 25 pages by booking-likelihood, indexing priority tier, ROI class.
- **repair-plan.md** — Phase A/B/C/D with full metadata per item.

## Out of Scope (explicit)
- No code fixes, no schema edits, no sitemap edits, no new scripts, no dependency upgrades.
- No Batch B5 or further content expansion.
- No live third-party calls (GSC/GBP/Lighthouse) unless the user later approves them; those items are captured as Manual Verification.

## Approval Gate
On approval, I will switch to build mode and generate the 27 files in a single pass (batched writes), then summarize the scorecard and the top-10 Phase A repair items. No source files will be modified in this audit run.
