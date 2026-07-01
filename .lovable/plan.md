## Batch B4 — +10 Tamil Nadu District Authority Hubs (Demand-ranked, Travel-focused)

Strictly additive, audit-gated. Same surface as B3: appends to `src/data/districtKnowledge.ts` and renders via the existing `DistrictKnowledgeBlock` travel card stack. No interface, schema, route, audit, or component changes.

After B4 the curated district count moves to **23 of 24 indexable** districts (only Kallakurichi deferred to a later batch as the lowest-demand entry in the indexable set).

### Scope — ranked by your demand criteria

Ranking weights: search/taxi demand, pilgrimage pull, tourism pull, industrial/business pull, Chennai connectivity.

| # | Slug | District | Primary demand driver |
|---|------|----------|----------------------|
| 1 | `krishnagiri` | Krishnagiri | Hosur industrial corridor (NH44), Chennai-Bangalore axis, mango trade |
| 2 | `villupuram` | Villupuram | ECR junction, Auroville/Gingee gateway, NH32 pivot |
| 3 | `cuddalore` | Cuddalore | ECR coast, Chidambaram Nataraja pilgrimage, SIPCOT industrial |
| 4 | `nagapattinam` | Nagapattinam | Velankanni basilica pilgrimage, Nagore dargah, delta tourism |
| 5 | `thoothukudi` | Thoothukudi | VOC port, Tiruchendur Murugan pilgrimage, industrial logistics |
| 6 | `ramanathapuram` | Ramanathapuram | Rameswaram Jyotirlinga pilgrimage, Dhanushkodi tourism |
| 7 | `virudhunagar` | Virudhunagar | Sivakasi fireworks/printing B2B, Srivilliputhur Andal temple |
| 8 | `karur` | Karur | Home-textiles export hub, Kongu region pivot, NH44 |
| 9 | `tenkasi` | Tenkasi | Courtallam falls tourism, Kasi Viswanathar pilgrimage |
| 10 | `tirupathur` | Tirupathur | Ambur leather export cluster, Yelagiri hill-station gateway |

Deferred (lowest-demand indexable district, picked up in B5 alongside any Phase-2 widening): `kallakurichi`.

Existing 13 curated entries untouched.

### Implementation

1. Append 10 new entries to the `districtKnowledge` map in `src/data/districtKnowledge.ts`. Each entry uses the full B3 travel-focused shape:
   - Unique 2–3 sentence intro framed around travel intent.
   - Geography, economy, industries (with explicit "why business travellers come" angle).
   - Tourism, food, temples (with pilgrimage-travel framing).
   - Airports (primary + nearest), railway (onward connectivity from Chennai), highways (taxi routing logic), bus terminals, nearby districts.
   - `popularRoutes` validated against the live `allRoutes` registry — only existing `/chennai-to-{x}-taxi` slugs. Where no direct route page exists, link via the nearest covered hub (e.g. Tirupathur via `chennai-to-vellore-taxi`/`chennai-to-hosur-taxi`; Karur via `chennai-to-trichy-taxi`/`chennai-to-coimbatore-taxi`; Tenkasi via `chennai-to-tirunelveli-taxi`; Ramanathapuram via `chennai-to-rameswaram-taxi` if present else `chennai-to-madurai-taxi`).
   - `outstationNote` (distance from Chennai, drive time, ideal departure window, recommended vehicle).
   - Five travel fields: `pilgrimageTravel`, `businessTravel`, `medicalTravel`, `recommendedVehicles`, `travelTips[]`.

2. Editorial discipline (per your final rule — every section must answer "how does this help someone travelling to/from/within this district?"):
   - No copy-pasted phrasing across districts.
   - Cross-district landmarks marked as "nearest" / "via" (e.g. Velankanni → "nearest major airport TRZ ~140 km"; Rameswaram → "MDU railhead 165 km, nearest airport IXM"; Sivakasi → "MDU airport ~85 km").
   - Facts verified against authoritative sources (district admin sites, IRCTC station codes, NHAI corridor numbers, ASI temple listings, official tourism boards). Anything not confidently verifiable is omitted, not approximated.

3. No changes to: `DistrictKnowledge` interface (B3 already covers all needed fields), `DistrictKnowledgeBlock.tsx`, `TNLocationPage.tsx`, entity graph, audit scripts, sitemap generators, routing, edge functions, booking/pricing/admin/auth/payments.

### Validation

- `bun run build` — must produce 158 prerendered routes with no new warnings.
- `bun run audit:all` — must hold 15/15 PASS at Phase 1 thresholds.
- Any audit failure is fixed strictly within the 10 new entries (trim wording, swap to a valid route slug). Re-run until green.
- Spot-checks: existing `/tamil-nadu/madurai`, `/tamil-nadu/tiruchirappalli`, `/tamil-nadu/salem` render unchanged; the 10 new district URLs render the full travel card stack.

### Deliverables

- 10 new entries appended to `src/data/districtKnowledge.ts`.
- Refreshed sitemap via existing `refresh-sitemap-index.mjs` (`lastmod` bump).
- `audits/phase2-b4-report.md` covering: build status, 15/15 audit summary, sitemap confirmation, the 10 `/tamil-nadu/{slug}` URLs queued for manual GSC indexing, zero-regression confirmation, and the single deferred slug (`kallakurichi`) explicitly noted for B5.

### Out of scope

- Kallakurichi (deferred to B5).
- Any new localities, destinations, route pages, schema types, audit scripts, or components.
- Edits to the existing 13 curated district entries or any locality entry.
- Edge functions, booking, pricing, admin, auth, payments, Supabase migrations.

### Rollback

Any audit failure that cannot be corrected in-place → delete the offending entry. `DistrictKnowledgeBlock` already no-ops when data is missing, so the live page reverts cleanly to the generic `TNLocationPage` render.
