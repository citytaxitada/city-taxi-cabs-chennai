## Batch B2 — +10 Chennai Localities (Curated Knowledge Expansion)

Strictly additive, data-only. Same pattern as Batch B1.

### Scope

Append 10 new entries to `src/data/localityKnowledge.ts`. All slugs already have live `/chennai/{slug}` pages via `LocalityPage.tsx` and the `chennaiLocalities` registry, so the `LocalityKnowledgeBlock` hydrates without any routing or component changes.


| #   | Slug            | Why prioritized                                                            |
| --- | --------------- | -------------------------------------------------------------------------- |
| 1   | `egmore`        | Major rail hub (Chennai Egmore), museums, hotels — heavy outstation demand |
| 2   | `kilpauk`       | Premium central residential, hospitals (KMC), Poonamallee High Road        |
| 3   | `kodambakkam`   | Kollywood studios, central residential, GST/Arcot Road junction            |
| 4   | `vadapalani`    | Forum Vijaya Mall, Andhra Bank Colony, metro, multi-specialty hospitals    |
| 5   | `ashok-nagar`   | South-west residential, KK Nagar adjacent, 100 Feet Road corridor          |
| 6   | `kk-nagar`      | Premium residential, schools, AIIMS-adjacent corridor                      |
| 7   | `mogappair`     | West Chennai residential, IT-corridor feeder, Ambattur OT proximity        |
| 8   | `thiruvanmiyur` | OMR start, beach-side, RTO, Tidel Park feeder                              |
| 9   | `perungudi`     | OMR mid-belt, IT campuses, residential boom area                           |
| 10  | `pallikaranai`  | Velachery–OMR link, Camp Road, growing residential demand                  |


Pre-existing curated entries: `adyar`, `velachery`, `tambaram`, plus all 10 B1 entries (total 13 before B2 → 23 after B2). Existing entries remain untouched.

### Per-entry content (per Phase 1 Section G)

For every entry:

- Unique 2-3 sentence `intro`
- Distinct `residentialProfile` + `commercialProfile`
- 3-4 verified `itParks` / `hospitals` / `schools` / `malls` (omit cleanly if not applicable, e.g. no IT parks in Egmore)
- `metroStation` / `railwayStation` / `busStand` where they actually exist
- Verified `airportDistanceKm` + `airportDriveMin` (off-peak, Google-Maps-typical)
- Locality-specific `peakHours`
- 3-5 `recommendedPickupPoints` with real landmarks
- `parking` note
- 4-6 `popularRoutes` using existing route slugs (validated against shipped route pages: `airport-transfers`, `chennai-to-pondicherry-taxi`, `chennai-to-tirupati-taxi`, `chennai-to-mahabalipuram-taxi`, `chennai-to-bangalore-taxi`, `chennai-to-trichy-taxi`, `chennai-to-madurai-taxi`, etc.)
- `businessTravelNote` tailored to traveller profile
- `lastReviewed` = ship date

### Execution steps

1. Pre-flight reads (no edits): `src/data/localityKnowledge.ts`, `src/data/chennaiLocalities.ts`, `src/data/allRoutes.ts`, `src/pages/LocalityPage.tsx`, `src/components/locality/LocalityKnowledgeBlock.tsx` — confirm hydration path and route-slug validity.
2. Append the 10 new entries to the `localityKnowledge` map. No edits to the existing 13.
3. `bun run build` (runs prebuild sitemap validator, prerender plugin, postbuild validate-prerender, refresh-sitemap-index).
4. `bun run audit:all` — all 15 audits must remain green at Phase 1 thresholds.
5. Triage: any audit regression is fixed only within the new entries (trim snippet length, correct route slug, tighten intent wording). No structural changes. Re-run until green.
6. Confirm `public/sitemap-*.xml` reflects the 10 locality URLs with refreshed `lastmod`. Run `scripts/refresh-sitemap-index.mjs` only if `prebuild` didn't already.
7. Produce `audits/phase2-b2-report.md` with: build status, audit summary, quality-gate results, sitemap confirmation, manual GSC URL list (only successfully validated entries), regression confirmation.
8. Spot-check: `/chennai/adyar` (existing, must be unchanged) and `/chennai/egmore` (new, must render the curated block).

### Quality gates (must hold)

- `audit-content-uniqueness` avg ≥75%
- `audit-route-quality` ≥80
- `audit-snippet-length` 0 out-of-range
- `audit-schema-validation` 0 errors, 0 duplicate `@id`
- `audit-entity` 0 missing required entities on the 10 new pages
- `audit-intent-matrix` no drift on new pages
- `audit-https` clean
- All other Phase 1 audits remain at their gate-pass state

### Editorial validation (mandatory)

Every fact (hospital, school, mall, metro, station, distance, drive time) verified against authoritative current sources before commit. If a fact cannot be confidently verified, omit it. No filler, no boilerplate, no AI-generated prose.

### Out of scope

- B3+ localities, district entries, destination entries
- Any new component, route, schema type, or audit script
- Edits to existing 13 entries
- Edge functions, booking, pricing, admin, auth, payments, Supabase migrations, image generation

### Rollback

Any audit failure that can't be corrected in-place → delete the offending entry from `localityKnowledge.ts`. `LocalityKnowledgeBlock` no-ops without data, so the live page reverts to the existing template with zero side effects.

### Deliverables

- 10 new entries in `src/data/localityKnowledge.ts`
- Green `bun run build` and `bun run audit:all` (15/15 PASS)
- Refreshed sitemap reflecting new `lastmod`
- `audits/phase2-b2-report.md` with the GSC indexing URL list
- Confirmation that Batch B3 is authorized (only if B2 stays green with zero regression)  
  
For each locality, verify that the content matches the **actual page URL and geographic scope**. For example:
  - `/chennai/egmore` → Egmore-specific content only.
  - `/chennai/perungudi` → Perungudi-specific content only.
  - `/chennai/thiruvanmiyur` → Thiruvanmiyur-specific content only.
  Avoid copying nearby locality information simply because it is geographically close. If a landmark or facility is outside the locality, describe it as "near" rather than presenting it as belonging to that locality.
  This small editorial rule will help maintain factual accuracy and reduce the risk of similar locality pages drifting toward one another.
  ---
  ## My Final Approval
  # Batch B2 Authorization
  Batch B2 is approved.
  Proceed exactly as specified using the same additive, audit-gated implementation process established in Batch B1.
  Requirements:
  - Data-only additions to `src/data/localityKnowledge.ts`.
  - Preserve all existing architecture, routing, schema, components, audits, and business logic.
  - Every locality entry must be independently researched, factually verified, locality-specific, and editorially reviewed.
  - Verify that all landmarks, hospitals, schools, metro stations, railway stations, drive times, and business references belong to the correct locality or are clearly identified as nearby when appropriate.
  - Run `bun run build` and `bun run audit:all`.
  - Resolve any regressions only within the newly added entries.
  - Regenerate the sitemap and include only successfully validated URLs in the manual Google Search Console indexing list.
  - Produce `audits/phase2-b2-report.md` documenting build status, audit results, sitemap confirmation, indexing list, and regression summary.
  Batch B3 may begin only after Batch B2 completes with all audit thresholds remaining green, zero regression, and successful validation of the new locality content.