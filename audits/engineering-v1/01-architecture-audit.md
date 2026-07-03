# 01 · Architecture Audit

**Scope:** folder structure, route hierarchy, component hierarchy, data flow, dead code, duplicate components, circular deps.

## Method
Static inventory of `src/`, `scripts/`, `supabase/functions/`. Route enumeration from `src/App.tsx`. Cross-reference with sitemap + prerender manifest.

## Snapshot
| Bucket | Count |
|---|---|
| Public routes (App.tsx) | 84 declared, ~158 prerendered (with dynamic slugs) |
| Pages (`src/pages`) | ~90 |
| Components (`src/components`) | 100+ |
| Data modules (`src/data`) | 30 |
| Edge functions | 19 |
| npm deps / dev deps | 42 / 21 |

## Findings

### A1 · Alias-route proliferation (Medium)
`src/App.tsx:192–199` — `/book-reliable-cab-in-chennai`, `/reliable-cab-booking-service`, `/reliable-cab-booking-in-chennai`, `/book`, `/booking` all redirect or alias to `/cab-booking-chennai`. Two aliases (`BookReliableCabsAlias`, `ReliableCabBookingServiceAlias`) render pages instead of redirecting → potential duplicate-content signal.
**Repair:** consolidate to a single canonical + `Navigate` for the rest (see repair-plan A-1).

### A2 · Six identical Sri City hub routes (Medium)
`App.tsx:161–166` — six URLs all render `SriCityHubPage`. Uniqueness relies on prerender injecting distinct titles/meta. Verify each has unique H1, meta desc, and JSON-LD (see 06/08).

### A3 · Data-file size (Medium)
`src/data/routeDetails.ts` = 1,480 LOC; `destinationKnowledge.ts` = 1,024; `districtKnowledge.ts` = 995; `localityKnowledge.ts` = 924. Monolithic; hard to review. Not a defect but a maintainability drag. **Repair:** split by district/locality slug in a follow-up refactor (D-tier).

### A4 · Oversized page/component files (High for maintainability)
- `src/components/admin/SystemReportGenerator.tsx` — 1,454 LOC
- `src/pages/HotelComparison.tsx` — 1,328 LOC
- `src/components/admin/BulkContentGenerator.tsx` — 1,134 LOC
- `src/components/admin/ContentUniquenessScanner.tsx` — 1,095 LOC
- `src/pages/ChennaiToPondicherryTaxi.tsx` — 1,150 LOC (violates single-responsibility)
- `src/pages/Tariff.tsx` — 1,073 LOC
- `src/pages/TNLocationPage.tsx` — 1,055 LOC

### A5 · Duplicate/parallel route pages (Low)
`ChennaiToPondicherryTaxi.tsx`, `ChennaiToPondicherryOneWay.tsx`, `ChennaiToPondicherryRoundTrip.tsx`, `ChennaiToPondicherryTourPackage.tsx`, `PondicherryToChennaiTaxi.tsx`, `ChennaiAirportToPondicherryTaxi.tsx` — six near-identical hand-written pages. Consider migrating to the generic `RoutePageTemplate` pattern.

### A6 · Edge-function sprawl (Low)
19 functions in `supabase/functions/`. Two generation functions (`batch-generate-content`, `generate-location-content`) and two sitemap functions (`generate-sitemap`, `generate-sitemap-index`) look like drafts superseded by `scripts/generate-sitemaps.mjs`. **Requires Manual Verification** that they are still referenced.

### A7 · Dead-code candidates (Requires Manual Verification)
`public/sitemap-locations.xml`, `public/sitemap-pages.xml`, `public/sitemap-routes.xml` — retained on disk but explicitly not referenced (see `mem://seo/sitemap-no-cross-duplicates`). Recommend deleting after confirming no external tooling references them.

### A8 · Circular dependencies (Low, Requires Manual Verification)
No obvious cycles from grep on cross-imports between `src/data/*` and `src/components/*`. Recommend a one-time `madge --circular src/` run in CI.

## Severity Roll-up
Critical 0 · High 1 (A4) · Medium 3 (A1, A2, A3) · Low 3 (A5, A6, A7)
