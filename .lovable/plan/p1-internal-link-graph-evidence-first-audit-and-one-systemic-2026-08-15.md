# P1 Internal-Link Graph — Evidence-First Audit and One Systemic Fix

Graph built from the current generated build (`dist/`, 1,024 HTML files, 511 unique normalised URLs after removing trailing-slash twins, `.prerendered` scratch files and utility artefacts), not from source grep.

## A. Current internal-link scorecard


| Metric                                                    | Measured value                                                  |
| --------------------------------------------------------- | --------------------------------------------------------------- |
| Indexable URLs in generated HTML                          | 173                                                             |
| noindex / redirect documents                              | 338                                                             |
| Total internal anchors in generated HTML                  | 58,561                                                          |
| Distinct internal anchor strings                          | 95                                                              |
| Internal links on the served homepage (`dist/index.html`) | **0** (13 asset/manifest/sitemap hrefs only, 0 page links)      |
| Internal links on a typical prerendered page              | 120 anchors / 107 unique targets                                |
| Max crawl depth from `/` in static HTML                   | 0 — **172 of 173 indexable URLs unreachable from the homepage** |
| Indexable URLs with zero static inbound links             | **79**                                                          |
| Generic anchors ("click here", "learn more", …)           | 0                                                               |
| Anchors longer than 60 chars                              | 0                                                               |
| Empty anchors                                             | 0                                                               |
| Destination/anchor mismatches found                       | 0                                                               |


The 79 zero-inbound indexable URLs group as: all 8 blog assets plus `/blog`; the commercial service set (`/airport-transfers`, `/corporate-cab-chennai`, `/outstation-taxi-chennai`, `/one-way-cab-chennai`, `/drop-taxi-chennai`, `/round-trip-taxi-chennai`, `/night-taxi-chennai`, `/tempo-traveller-chennai`, `/luxury-car-rental-chennai`, `/wedding-car-hire-chennai`, `/tariff`, `/routes`, `/locations`, `/tamil-nadu`, `/services`, `/service-network`, `/contact`, `/faq`, `/about`); the 7 `fare-from-chennai-to-*` pages; the whole Pondicherry variant cluster; all 5 reverse routes (`sricity-`, `sullurupeta-`, `tada-`, `nellore-`, `gummidipoondi-to-chennai-taxi`); all 7 Sri City hub pages; and 9 kept Tamil Nadu districts that are outside the 15-entry hub list.

Important caveat, stated rather than assumed: at runtime the React Header/Footer do link `/blog`, `/airport-transfers`, `/tariff`, `/sri-city` and more. The failure is in the **raw HTML** surface — exactly the surface non-JS crawlers, AI retrieval crawlers and first-pass Googlebot read.

## B. Findings


| #   | Finding                                                                                                                                           | Evidence                                                                  | Class                                                             |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| F1  | Served homepage emits no internal page links; static crawl depth from `/` is a dead end                                                           | `dist/index.html` → 0 page anchors; BFS reaches 1 of 173 URLs             | **P1**                                                            |
| F2  | Static hub block covers only 3 URL families (routes, localities, 15 TN hubs = 107 targets), leaving 79 indexable URLs with 0 static inbound links | hub-block source at `scripts/vite-plugin-prerender.mjs:414`; inbound scan | **P1 (same root cause as F1)**                                    |
| F3  | Repeated "Chennai to X taxi" / "X cab service" anchors on every page                                                                              | 58,561 anchors, 95 distinct                                               | INTENTIONAL — semantically correct, no fix                        |
| F4  | Long / generic / empty / mismatched anchors                                                                                                       | 0 found in current build                                                  | RESOLVED (stale Semrush signal)                                   |
| F5  | Hidden off-screen hub `<nav>` on non-home pages                                                                                                   | `position:absolute;left:-9999px`                                          | NO FIX now — pre-existing, working, out of scope                  |
| F6  | Trailing-slash HTML twins (`/about.html` and `/about/index.html`)                                                                                 | build emits both by design for static hosting                             | INTENTIONAL                                                       |
| F7  | Reverse routes and Sri City hub pages have no lateral corridor links in static HTML                                                               | inbound = 0                                                               | P2 — folds into F2's fix at the inventory level; no content edits |


No P0 defect exists: every indexable URL is prerendered with unique metadata, is in the sitemap where intended, and is crawlable directly.

## C. Selected next priority (exactly one)

**Static crawl-entry dead end + incomplete static link inventory** — one root cause, one file.

- Affected URLs: 1 homepage (0 outbound page links) + **79** indexable URLs with 0 static inbound links; the depth graph affects all 173.
- Evidence: `dist/index.html` contains only asset hrefs; BFS from `/` reaches 1 URL; every other prerendered page carries 107 targets, proving the mechanism exists and simply is not applied to the homepage or to the missing URL families.
- Root cause (exact): in `scripts/vite-plugin-prerender.mjs` — (1) the `pathname === '/'` branch (~line 750) writes the homepage render to `home.prerendered.html` / `index.prerendered.html` and `continue`s, so the actually-served `dist/index.html` never receives `hubBlock`; (2) `buildComprehensiveHubBlock(routes, localities)` (line 414) derives its inventory from route + locality data plus the hardcoded `TN_HUB_LINKS` (line 391) instead of the authoritative INDEXABLE set in `scripts/lib/route-inventory.mjs`.
- Why higher priority than the rest: it is the only finding that blocks discovery. Anchor findings are cosmetic or already clean; this one determines whether a non-JS crawler can reach the commercially important pages at all.
- Expected search benefit: the homepage (highest-authority page) starts distributing equity; 79 URLs move from 0 to ≥1 static inbound link; static crawl depth becomes 1 for every indexable URL.
- Expected AI-retrieval benefit: the business → service → location → corridor → destination chain becomes traversable in raw HTML, so retrieval crawlers can associate Sri City / Sullurupeta / Tada / Gummidipoondi / Ponneri corridor pages with their service and airport counterparts without executing JS.
- Regression risk: low. The block is additive markup, already shipping on 170+ pages. Homepage risk is LCP — mitigated by appending after the hero and marking it `data-prerender="1"` so the existing `src/main.tsx` cleanup removes it at hydration.

## D. Minimum implementation

Files changed: **1 (+1 read-only import)**

`scripts/vite-plugin-prerender.mjs`

1. `buildComprehensiveHubBlock` takes its target list from `scripts/lib/route-inventory.mjs` (INDEXABLE class) instead of routes+localities+`TN_HUB_LINKS`, with a descriptive anchor per page type (existing patterns reused: "Chennai to X taxi", "X cab service", "Cabs in X", plus "X to Chennai taxi" for reverse routes and the page's own H1/short label for service, fare and blog pages). Result: ~173 targets instead of 107, no new URLs, no anchor rewriting of existing families.
2. The `pathname === '/'` branch additionally writes the hub block into the real `dist/index.html`, injected immediately before `</body>` with `data-prerender="1"`, keeping all existing homepage head/hero output byte-identical.

Not touched: URLs, routing, canonicals, sitemap membership, robots, pricing, booking, design/UI, React components, schema, metadata, and the five frozen knowledge assets. No content is rewritten; no page is edited individually.

Expected URLs affected: 1 homepage document gains links; 79 URLs gain static inbound links; all 173 indexable URLs reach depth ≤ 1.

## E. Validation (before/after required)

- `bun run build`
- `node scripts/validate-prerender.mjs`
- `node scripts/validate-sitemap.mjs`
- `node scripts/audit-schema-validation.mjs`
- `node scripts/audit-pricing-consistency.mjs`
- `node scripts/audit-all.mjs` (must stay 21/21)
- Issue-specific full-dist graph rescan reporting: homepage outbound page links (0 → ≥170), orphan count (79 → 0), unreachable-from-home count (172 → 0), max depth (unreachable → 1), distinct anchors, generic/long/empty anchor counts (must stay 0), and no link pointing at a noindex or redirect document.
- Confirm homepage `<title>`, description, canonical, H1 and hero markup are unchanged versus the pre-fix `dist/index.html`.

## F. Regression guards (only for this issue)

Add to `scripts/validate-prerender.mjs`:

- fail the build if any indexable prerendered URL has 0 inbound static links;
- fail the build if the homepage emits 0 internal page links;
- fail the build if any hub-block link targets a noindex path, a redirect document, or a path absent from the route inventory.

## G. Credit control

One phase, one file, one root cause. No content expansion, no schema changes, no metadata changes, no performance refactor, no new pages or URLs, no broad anchor rewriting.  
  
Modify the inbound-link regression guard so that:

Every INDEXABLE URL must have at least one meaningful static inbound internal link.

If an exception is genuinely required in the future, it must be explicitly declared in a small documented allowlist with:

- URL

- reason

- approving rationale.

Do not silently exempt URLs.

For the current implementation, the allowlist must remain empty unless the existing audit proves a legitimate exception.