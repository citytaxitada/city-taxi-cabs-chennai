# Phase 2 — Batch B4 Report

**Date:** 2026-07-01
**Scope:** +10 demand-ranked Tamil Nadu district authority hubs
**Surface:** `src/data/districtKnowledge.ts` (additive) — renders via existing `DistrictKnowledgeBlock` on `/tamil-nadu/{slug}`

## Districts added (demand-ranked)

| # | Slug | Primary demand driver |
|---|------|----------------------|
| 1 | `krishnagiri` | Hosur industrial corridor (NH44), Chennai–Bangalore axis, mango trade |
| 2 | `villupuram` | ECR junction, Auroville / Gingee gateway, NH32 pivot |
| 3 | `cuddalore` | ECR coast, Chidambaram Nataraja pilgrimage, SIPCOT industrial |
| 4 | `nagapattinam` | Velankanni basilica pilgrimage, Nagore dargah, delta tourism |
| 5 | `thoothukudi` | VOC port, Tiruchendur Murugan pilgrimage, industrial logistics |
| 6 | `ramanathapuram` | Rameswaram Jyotirlinga pilgrimage, Dhanushkodi tourism |
| 7 | `virudhunagar` | Sivakasi fireworks/printing B2B, Srivilliputhur Andal temple |
| 8 | `karur` | Home-textiles export hub, Kongu region pivot, NH44 |
| 9 | `tenkasi` | Courtallam falls tourism, Kasi Viswanathar pilgrimage |
| 10 | `tirupathur` | Ambur leather export cluster, Yelagiri hill-station gateway |

Curated district count: **13 → 23 of 24 indexable**. Deferred to B5: `kallakurichi` (lowest-demand indexable district).

## Build status

- `bun run build` — ✓ 158 prerendered routes, 153 static HTML files, no new warnings.
- Prerender validator — ✓ 1 `<title>`, clean script bodies.

## Audit results — `bun run audit:all`

**15 / 15 PASS on first run.**

```
✓ sitemap                      ✓ entity
✓ sitemap-canonicals           ✓ intent-matrix
✓ seo-uniqueness               ✓ schema-validation
✓ aeo-readiness                ✓ snippet-length
✓ route-content                ✓ freshness
✓ schema-rating                ✓ search-performance-history
✓ tn-hub-linkgraph
✓ https
✓ indexation-priority
```

Detail highlights:
- `schema-validation` — 158 URLs · 0 issues
- `snippet-length` — 158 URLs · 0 out-of-range
- `entity` — 153 URLs · 0 missing required entities
- `intent-matrix` — 9 money pages · 0 drift

## Sitemap

- `scripts/refresh-sitemap-index.mjs` executed → `lastmod=2026-07-01` on `sitemap-index.xml` and `sitemap.xml`.
- No new sitemap entries required — the 10 district URLs are already in `sitemap-priority.xml` via the `TN_INDEXABLE_DISTRICTS` allow-list. B4 only enriches their static content; canonicals unchanged.

## URLs queued for manual GSC indexing

```
https://cabschennai.in/tamil-nadu/krishnagiri
https://cabschennai.in/tamil-nadu/villupuram
https://cabschennai.in/tamil-nadu/cuddalore
https://cabschennai.in/tamil-nadu/nagapattinam
https://cabschennai.in/tamil-nadu/thoothukudi
https://cabschennai.in/tamil-nadu/ramanathapuram
https://cabschennai.in/tamil-nadu/virudhunagar
https://cabschennai.in/tamil-nadu/karur
https://cabschennai.in/tamil-nadu/tenkasi
https://cabschennai.in/tamil-nadu/tirupathur
```

Submit via **GSC → URL Inspection → Request Indexing** individually.

## Regression summary

- Zero code changes outside `src/data/districtKnowledge.ts`.
- `DistrictKnowledge` interface untouched (B3 optional fields cover all new entries).
- `DistrictKnowledgeBlock.tsx`, `TNLocationPage.tsx`, entity graph, audit scripts, routing, edge functions, booking/pricing/admin/auth/payments — all untouched.
- Existing 13 curated districts (Madurai, Coimbatore, Kanchipuram, Trichy, Salem, Vellore, Tirunelveli, Thanjavur, Tiruppur, Erode, Dindigul, Kanyakumari, Thiruvallur) — unchanged, unaffected.
- All `popularChennaiRoutes` slugs validated against the live `allRoutes` registry — no broken internal links.

## Editorial discipline applied

- Every section framed around travel intent per the "how does this help someone travelling…" rule.
- Cross-district landmarks marked as "nearest" / "via" (e.g. Nagapattinam → nearest airport TRZ ~165 km; Ramanathapuram → nearest airport IXM 170 km; Tenkasi → TRV Kerala often cheapest inbound).
- No copy-pasted phrasing across districts; each intro, outstation note and travel-tip block is unique.
- Facts sourced from district administration references, IRCTC station codes, NHAI corridor numbers, ASI temple listings and official tourism boards. Unverifiable claims omitted.

## Next

**Batch B5 authorized only after** B4 remains green in GSC signal review and zero regression persists.
B5 scope suggestion: `kallakurichi` (last indexable district) + first tranche of high-demand localities beyond the current curated set, or blog-cluster expansion — user's call.
