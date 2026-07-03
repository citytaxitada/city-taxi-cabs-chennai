# 05 · Routing Report

## Route Inventory
- 84 `<Route>` declarations in `src/App.tsx`.
- Dynamic patterns: `/chennai/:locality`, `/tamil-nadu/:district`, `/tamil-nadu/:district/:taluk`, `/blog/:slug`, generic `/:slug` reverse-route handler.
- Prerendered set: ~158 URLs (per `phase2-b4-report.md`).
- Sitemap: 55 priority + 115 long-tail = 170 URLs.

## Findings

### RT1 · Redirect vs page-alias inconsistency (Medium)
`src/App.tsx:192–199` — some old book-cab URLs use `<Navigate replace>` (correct 301 semantics via SPA) while `/book-reliable-cabs-in-chennai` and `/reliable-cab-booking-service-in-chennai` render *alias page components*. Only one canonical `/cab-booking-chennai` should serve real content; the others should redirect.

### RT2 · Six-URL fan-out on Sri City hub (Medium)
`App.tsx:161–166` — verify each URL carries a canonical pointing to itself and unique metadata. If two share metadata, GSC will drop them as duplicates. See report 07.

### RT3 · Sitemap ↔ route parity (Verify)
170 sitemap URLs vs 158 prerendered. Delta ~12 URLs. Reconcile via `scripts/audit-sitemap-canonicals.mjs` output; likely legitimate (dynamic locality/district paths not all prerendered).

### RT4 · Orphan pages (Low)
`/shop`, `/hotel-comparison`, `/travel-guide` — verify these are reached from Footer or nav. If not linked, they'll be classified "Discovered — not indexed". Manual verification recommended.

### RT5 · 404 handling (OK)
`NotFound.tsx` catches `*`. Lovable hosting SPA fallback confirmed via `mem://constraints/lovable-hosting-spa-fallback`.

### RT6 · Slug collisions (OK)
Generic `/:slug` catch-all is *after* named routes in `App.tsx`, so no collision.

## Severity Roll-up
Critical 0 · High 0 · Medium 2 (RT1, RT2) · Low 2 (RT3, RT4)
