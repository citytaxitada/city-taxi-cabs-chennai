## Batch B1 — +10 Chennai Localities (Curated Knowledge Expansion)

Strictly additive. Data-only changes to `src/data/localityKnowledge.ts`. Reuses existing `LocalityKnowledgeBlock`, entity graph, intent map, sitemap generator, and Phase 1 audit suite. No new components, no routing changes, no schema/edge/booking/admin/auth/pricing edits.

### Scope

Currently shipped in `localityKnowledge.ts`: `adyar`, `velachery`, `tambaram` (3 entries).

Batch B1 adds the next 10 highest-priority Chennai localities by GSC impressions + booking demand, all of which already have live `/locality/{slug}` pages via `LocalityPage.tsx` and the `chennaiLocalities.ts` registry:

1. `t-nagar` — retail/commercial core, Pondy Bazaar
2. `anna-nagar` — premium residential west Chennai
3. `nungambakkam` — consulates, hotels, business district
4. `omr` (Old Mahabalipuram Road / Thoraipakkam pickup zone) — IT corridor flagship
5. `porur` — west Chennai IT (DLF/RMZ Centennial), GST/Mount-Poonamallee junction
6. `guindy` — industrial estate, Race Course, Olympia Tech Park
7. `mylapore` — heritage, Kapaleeshwarar, Marina
8. `besant-nagar` — Elliot's Beach, premium residential
9. `sholinganallur` — OMR SEZ midpoint, Accenture/TCS campus belt
10. `chromepet` — GST corridor, MIT campus, southern airport feeder

Each slug verified against `src/data/chennaiLocalities.ts` so the curated block hydrates on the live page without route changes.

### Per-entry content (binding, per Phase 1 plan Section G)

For every entry:

- Unique 2-3 sentence `intro` (no boilerplate, no AI-generated prose)
- Distinct `residentialProfile` + `commercialProfile`
- `itParks`, `hospitals` (3-4), `schools` (3-4), `malls` (1-3) — real, verified names
- `metroStation` / `railwayStation` / `busStand` where they exist (omit cleanly otherwise)
- `airportDistanceKm` + `airportDriveMin` (verified against Google Maps typical drive time, off-peak)
- `peakHours` specific to the locality's congestion pattern
- 3-5 `recommendedPickupPoints` with landmarks
- `parking` note
- 4-6 `popularRoutes` with existing route slugs (validated against `allRoutes.ts` / shipped route pages: `airport-transfers`, `chennai-to-pondicherry-taxi`, `chennai-to-tirupati-taxi`, `chennai-to-mahabalipuram-taxi`, `chennai-to-bangalore-taxi`, `chennai-to-trichy-taxi`, `chennai-to-madurai-taxi`, etc.)
- `businessTravelNote` tailored to the locality's traveller profile
- `lastReviewed` = ship date

### Execution steps

1. **Pre-flight reads** (no edits): `src/data/chennaiLocalities.ts`, `src/data/allRoutes.ts`, `src/pages/LocalityPage.tsx`, current `src/data/localityKnowledge.ts` — confirm slugs, hydration path, and route slug validity.
2. **Append** 10 new entries to the `localityKnowledge` map. Keep alphabetical-by-shipping-order. No edits to existing 3 entries.
3. **Build:** `bun run build` (runs prebuild sitemap validator, prerender plugin, postbuild validate-prerender). Sitemap generator auto-picks new `lastReviewed`.
4. **Audit:** `bun run audit:all` — all 15 audits must remain green at Phase 1 thresholds.
5. **Triage:** If any audit regresses, fix only within the new entries (trim snippet length, correct route slug, adjust intent wording). No structural changes. Re-run until green.
6. **Sitemap:** Confirm `public/sitemap-*.xml` includes the 10 locality URLs with refreshed `lastmod`. Run `scripts/refresh-sitemap-index.mjs` if needed.
7. **GSC indexing list:** Produce a markdown list of the 10 `https://cabschennai.in/locality/{slug}` URLs for the user to submit manually in Search Console. Excludes any entry whose audit failed.
8. **Regression check:** `tsgo` clean; existing vitest suites untouched (no test changes); spot-check `/locality/adyar` (existing) + `/locality/t-nagar` (new) render unchanged structurally.

### Quality gates (must hold before declaring B1 green)

- `audit-content-uniqueness` avg ≥75%
- `audit-route-quality` ≥80
- `audit-snippet-length` all rows in-range
- `audit-schema-validation` 0 errors, 0 duplicate `@id`
- `audit-entity` 0 missing required entities on the 10 new pages
- `audit-intent-matrix` no drift on new pages
- `audit-https` clean
- All other Phase 1 audits remain at their gate-pass state

### Out of scope (deferred to later batches per `.lovable/plan.md`)

- B2/B3+ localities, district entries, destination entries, taluk pages
- Any new component, route, schema type, or audit script
- Image generation, edge functions, booking flow, pricing, admin, auth, payments, Supabase migrations
- Editing the existing 3 shipped entries (`adyar`, `velachery`, `tambaram`)

### Rollback

Any audit failure that can't be corrected in-place → delete the offending entry from `localityKnowledge.ts`. `LocalityKnowledgeBlock` silently no-ops without data, so the live page reverts to the existing template with zero side effects.

### Deliverables at end of B1

- 10 new entries in `src/data/localityKnowledge.ts`
- Green `bun run audit:all`
- Regenerated sitemap reflecting new `lastmod`
- `audits/phase2-b1-report.md` (short pass summary + GSC indexing URL list)
- Confirmation that Batch B2 is authorized to begin  
  
Editorial Validation (Mandatory)  

  Before each locality entry is committed, verify all factual information against authoritative and current sources (such as official government websites, Chennai Metro Rail, Airports Authority of India, hospitals, educational institutions, and official business or tourism sources where applicable). If a fact cannot be confidently verified, omit it rather than guessing. Every locality entry should provide genuinely useful, destination-specific information that improves user experience and aligns with Google's Search Essentials and Helpful Content guidance.