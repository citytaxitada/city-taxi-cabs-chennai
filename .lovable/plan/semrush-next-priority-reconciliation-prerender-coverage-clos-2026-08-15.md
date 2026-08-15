# Semrush Next-Priority Reconciliation — Prerender Coverage Closure

## A. Current audit reconciliation

Evidence base: `public/sitemap-priority.xml` + `public/sitemap-long-tail.xml` (172 indexable URLs), `src/App.tsx` route table (86 path declarations, 4 dynamic), `scripts/vite-plugin-prerender.mjs` (inventory + `noindexPaths` + `META_MANIFEST`), `public/robots.txt`, `audits/tn-retired-slug-report.md` (256/256 Class 1), `audits/schema-validation.csv`, static link-graph scan of `src/**`.


| Issue                                             | Historical Semrush count | Current actual count                                                                                                             | Status                          | Root cause                                                                | Priority        |
| ------------------------------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- | ------------------------------------------------------------------------- | --------------- |
| Duplicate LocalBusiness / invalid structured data | 273 items / 20 schema    | 0 (schema-validation 0 issues)                                                                                                   | RESOLVED                        | Review stubs now `@id` refs                                               | —               |
| Duplicate meta descriptions                       | 19 metadata              | 0 in covered inventory; 5 uncovered routable URLs still inherit the shell description                                            | CURRENT — FIX                   | Prerender inventory derived from sitemap data, not the route table        | P0              |
| Missing title / missing H1                        | reported                 | same 5 URLs only                                                                                                                 | CURRENT — FIX                   | Same root cause                                                           | P0              |
| Title over 60 chars                               | reported                 | 0 (build guard active)                                                                                                           | RESOLVED                        | Guard in prerender                                                        | —               |
| Retired TN taluk slugs (soft 404s)                | n/a                      | 256 → 256 Class-1 redirects                                                                                                      | RESOLVED (prior phase)          | Handled by `scripts/lib/tn-retired-slugs.mjs`                             | —               |
| Duplicate content (SPA shell)                     | 95-page sample           | limited to the 5 uncovered URLs                                                                                                  | CURRENT — FIX                   | Same root cause                                                           | P0              |
| Repeated internal anchor text                     | 1 internal-link failure  | Systemic: hub/footer/route templates emit one anchor pattern (`Chennai to X taxi`) per destination                               | CURRENT — MONITOR               | Shared components (`PopularRoutes`, footer, `buildComprehensiveHubBlock`) | P1 (next phase) |
| Anchor text too long                              | flagged Aug              | 0 literal anchors >80 chars found in `src/**/*.tsx`                                                                              | STALE                           | Crawl sample included generated hub copy                                  | —               |
| Orphan pages / crawl depth                        | flagged                  | 0 true orphans — every route/locality URL is reachable via `/routes`, `/locations`, `/tamil-nadu`, `/sitemap` (depth 2)          | RESOLVED                        | Hub pages generate links from data maps                                   | —               |
| Thin content / low text-HTML ratio                | 46 content issues        | Concentrated on intentionally `noindex` taluk/district shells                                                                    | INTENTIONAL                     | Long-tail noindex policy                                                  | —               |
| Response time                                     | flagged Aug              | Origin TTFB (~3.1 s) measured in Phase 9; not source-resolvable                                                                  | CURRENT — DO NOT FIX (document) | Hosting/CDN origin, not app code                                          | —               |
| Image alt coverage                                | flagged Aug              | No systemic gap found in shared components; prerender fallback logo carries alt                                                  | CURRENT — MONITOR               | —                                                                         | P2              |
| Crawler accessibility / robots                    | —                        | All major search + AI crawlers explicitly allowed; only `/admin`, `/auth`, `/reports`, parameter URLs, `/best-practices` blocked | INTENTIONAL                     | —                                                                         | —               |
| Schema types per page ("5 types")                 | 20 schema                | Valid graph, 1 LocalBusiness/page                                                                                                | CURRENT — DO NOT FIX            | Audit heuristic, not a defect                                             | —               |


## B. Next priority

**Issue:** Routable URLs that exist in the React route table but in no prerender input set are still served as the raw SPA shell — homepage title, homepage description, no page H1, no canonical, `index,follow`.

**Current affected URL count: 5**
`/chennai-to-tirupati-cab`, `/review`, `/sitemap`, `/sullurpet`, `/best-practices` (the last is robots-blocked, so it is handled as noindex-only, not metadata-bearing).

**Why genuine:** each returns HTTP 200 with content duplicated from the homepage. `/chennai-to-tirupati-cab` is a live commercial route URL; `/sullurpet` is a knowledge-cluster entry point. Verified: none appears in `STATIC_PAGE_META`, in either child sitemap, or in the TN/locality extras loop.

**Why higher priority than the alternatives:** it is the only remaining Priority-0 class (indexability + duplicate-shell). More importantly the fix is not the five patches — the fix is the *inventory derivation*: the prerender input set is built from sitemap XML plus two data files, so any route added to `src/App.tsx` outside those sources silently regresses into the SPA shell. Every duplicate-title / duplicate-description / missing-H1 cluster already repaired came from this same gap. Internal-link anchor diversity (P1) cannot be safely designed until the routable inventory is authoritative.

**Expected benefit:** removes the last duplicate-shell surface, restores canonical + unique metadata on live commercial URLs, and makes the defect class structurally impossible to reintroduce.

**Regression risk:** low. Additive registry entries plus a build assertion. No URL, canonical, pricing, schema, design or booking change.

## C. Root cause

- File: `scripts/vite-plugin-prerender.mjs`
- Function: the `closeBundle()` hook.
- Lines ~517–585: `urls` is composed as `readSitemapUrls('sitemap-priority.xml') ∪ readSitemapUrls('sitemap-long-tail.xml') ∪ extraUrls`, where `extraUrls` is generated only from `KEEP_TN_SLUGS` (`src/data/keepTnSlugs.ts`) and `chennaiLocalities` (`src/data/chennaiLocalities.ts`).
- Consequence: the React route registry in `src/App.tsx` is never consulted. A `<Route path="…">` that is neither in a sitemap nor in those two data files produces no `dist/<path>/index.html` and no `META_MANIFEST` entry, so Lovable's static SPA fallback serves `dist/index.html` verbatim.
- Secondary: `STATIC_PAGE_META` (line 41) is a hand-maintained map, so coverage depends on a human remembering to add each new static page.

## D. Minimum safe implementation

Files expected to change:

1. `scripts/lib/route-inventory.mjs` (new, shared) — parses `src/App.tsx` for all literal `path="…"` declarations, drops dynamic (`:param`), wildcard, asset and private paths (`/admin*`, `/auth`, `/reports`), and exports the authoritative routable-path list plus a classification (`indexable` when in a sitemap, `noindex` otherwise, `redirect` when already in the retired/soft-404 map).
2. `scripts/vite-plugin-prerender.mjs` — feed that list into the existing `urls`/`noindexPaths` composition; add the handful of newly discovered paths to `STATIC_PAGE_META` with real title/description/H1/intro; add a build-time assertion that fails when any routable path lacks a `META_MANIFEST` entry.
3. `scripts/validate-prerender.mjs` — assert the same coverage invariant against `dist/`.
4. `scripts/audit-all.mjs` — no new script; the existing entries keep running.

Logic to change: inventory derivation only. Rendering, metadata templating, JSON-LD emission, hub-block generation, redirect emission and the retired-slug map are untouched.

What will NOT change: URLs, canonical strategy, robots.txt, sitemap membership, pricing, booking flow, design, schema architecture, and the five frozen knowledge assets (Gummidipoondi, Sullurpeta, Sri City, Tada, Ponneri).

Shared/systemic: yes — one derivation source replaces the sitemap-plus-two-data-files heuristic; the new paths are covered as a by-product, not as five patches. No per-page edits.

## E. Validation

- `bun run build`
- `node scripts/validate-prerender.mjs`
- `node scripts/validate-sitemap.mjs`
- `node scripts/audit-sitemap-canonicals.mjs`
- `node scripts/audit-schema-validation.mjs`
- `node scripts/audit-pricing-consistency.mjs`
- `node scripts/audit-tn-retired-slugs.mjs --dist`
- `node scripts/audit-all.mjs` (all 21 must pass)

Issue-specific:

- Full `dist/` scan: every routable path from the new inventory has a generated `index.html`; zero missing title/description/H1; zero duplicate title or description; every file has exactly one canonical.
- Assert the 5 previously uncovered paths now carry unique metadata and correct robots directives.
- Assert sitemap membership is unchanged (172 URLs) — coverage must not silently promote noindex pages into the sitemap.

## F. Regression guards

Added at build time (fail the build):

- Routable-path coverage: any `src/App.tsx` literal route without a `META_MANIFEST` entry.
- Duplicate `<title>` and duplicate `<meta name="description">` across `dist/` (extend existing guard to the widened inventory).
- Missing `<h1>` in any generated document.
- Sitemap ↔ robots conflict: no sitemap URL may emit `noindex`.

No alt-text, schema-count or anchor-length guards in this phase — out of scope.

## G. Before / after report

To be reported after implementation:

- Affected pages before: 5 uncovered routable URLs (of the full routable inventory).
- Affected pages after: 0.
- Resolved percentage.
- Files changed (expected 3–4, all under `scripts/`).
- URLs changed: 0 (no URL, redirect or canonical target altered).
- URLs newly covered by prerender, with their assigned index/noindex state.
- URLs intentionally unchanged: 172 sitemap URLs, 256 retired-slug redirects, all noindex taluk/district shells.
- Audits passed: 21/21 plus the two validators.
- New issues introduced: expected 0; report any delta in title length, description uniqueness or schema validation.

## Deferred (not this phase)

- P1 internal-link anchor diversity and contextual link placement (shared components + `src/data/topicGraph.ts`).
- P2 image alt review.
- Origin TTFB: documented as hosting-layer, not source-resolvable.  
  
Approved for implementation.  

  One final constraint before mutation:
  The authoritative route inventory must distinguish ROUTE EXISTENCE from SEO INDEXABILITY.
  Do not automatically classify every literal App.tsx route as an indexable/noindex SEO page.
  Preserve each route's existing intended policy.
  Specifically review /review, /sitemap, /best-practices and any utility/private/system routes before assigning metadata or robots directives.
  For /chennai-to-tirupati-cab, treat it as a genuine commercial route and provide the correct route-specific prerender metadata.
  For utility/system routes, preserve their appropriate existing behaviour rather than inventing SEO content merely to satisfy the coverage guard.
  The new invariant should be:
  Every routable path must have an explicit classification:
  INDEXABLE
  NOINDEX
  REDIRECT
  UTILITY/SYSTEM
  and every classification must resolve to an appropriate generated/handled output.
  Do not change sitemap membership, canonical strategy, robots policy or URL structure as a side effect of creating the inventory.
  Then implement the approved plan and run all validation gates listed in Section E.