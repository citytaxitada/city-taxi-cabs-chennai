## Batch B3 — +10 Tamil Nadu District Authority Hubs (Travel-focused)

Strictly additive, audit-gated. Same pattern as B1/B2 but the surface is `src/data/districtKnowledge.ts` (hydrates `/tamil-nadu/{slug}` via `DistrictKnowledgeBlock`). Currently 3 districts are curated (`madurai`, `coimbatore`, `kanchipuram`); B3 brings the curated count to 13 of the 24 indexable districts.

Per your editorial guidance, each new entry is built around travel/transportation intent — not generic tourism prose.

### Scope


| #   | Slug              | District                                             |
| --- | ----------------- | ---------------------------------------------------- |
| 1   | `tiruchirappalli` | Trichy — Force-indexed, landing page already shipped |
| 2   | `salem`           | Salem — NH44/NH544 pivot, Yercaud gateway            |
| 3   | `vellore`         | Vellore — CMC medical tourism + Sripuram             |
| 4   | `tirunelveli`     | Tirunelveli — Nellaiappar + south-TN base            |
| 5   | `thanjavur`       | Thanjavur — UNESCO Brihadeeswarar + Navagraha        |
| 6   | `tirupur`         | Tiruppur — Knitwear-export B2B hub                   |
| 7   | `erode`           | Erode — Turmeric/textiles + Bhavani Sangameswarar    |
| 8   | `dindigul`        | Dindigul — Kodaikanal gateway + Palani               |
| 9   | `kanniyakumari`   | Kanyakumari — Land's end + Vivekananda Rock          |
| 10  | `thiruvallur`     | Thiruvallur — Tiruttani Murugan + Avadi defence      |


Pre-existing 3 entries untouched.

### Implementation

1. Extend `DistrictKnowledge` interface with five optional travel-focused fields: `pilgrimageTravel`, `businessTravel`, `medicalTravel`, `recommendedVehicles`, `travelTips[]`. Optional → zero breakage on existing 3 entries.
2. Extend `src/components/district/DistrictKnowledgeBlock.tsx` to render a new "Travel & Transportation Guide" card stack at the end of the section — renders only when at least one optional field is present. No schema, route, or audit-script changes.
3. Append 10 new entries to `districtKnowledge` map. Every entry covers: unique 2-3 sentence intro, geography, economy, industries, tourism, food, temples, airports, railway, highways, bus terminals, nearby districts, popular Chennai routes (validated against `allRoutes.ts` — only existing `/chennai-to-{x}-taxi` pages), `outstationNote` (distance/drive time/timing/vehicle), plus the five new travel fields.
4. All route-slug references validated against the live `allRoutes` registry (e.g. Tiruppur and Thiruvallur use `chennai-to-coimbatore-taxi`/`chennai-to-tiruttani-taxi` because no direct route page exists).
5. Editorial discipline: every fact district-specific; neighbouring-district landmarks marked "near" / "nearest" (e.g. TRZ as "primary airport" for Trichy/Thanjavur). No copy-pasted phrasing across districts.

### Validation

- `bun run build` (prebuild sitemap validator, prerender plugin, postbuild validate-prerender, refresh-sitemap-index).
- `bun run audit:all` — 15/15 PASS at Phase 1 thresholds.
- Any audit regression fixed only within the 10 new entries (trim wording, correct route slug). Re-run until green.
- Spot-check: `/tamil-nadu/madurai` unchanged; `/tamil-nadu/tiruchirappalli` renders the new travel card stack.

### Deliverables

- 10 new entries in `src/data/districtKnowledge.ts` (+ optional interface fields).
- `DistrictKnowledgeBlock.tsx` extended to render the travel section conditionally.
- Refreshed sitemap (`lastmod` bump via existing `refresh-sitemap-index.mjs`).
- `audits/phase2-b3-report.md` documenting build status, 15/15 audit summary, sitemap confirmation, manual GSC URL list (the 10 `/tamil-nadu/{slug}` URLs), regression summary.
- B4 authorized only if B3 stays green with zero regression.

### Out of scope

B4+ districts, additional localities, destination entries, any new component beyond the conditional travel section, any new route/schema type/audit script, edits to the existing 3 curated district entries or any locality entry, edge functions, booking, pricing, admin, auth, payments, Supabase migrations.

### Rollback

Any audit failure that can't be corrected in-place → delete the offending entry. `DistrictKnowledgeBlock` no-ops without data, so the live page reverts cleanly to `TNLocationPage`.  
  
One Final Editorial Rule

I recommend adopting this rule for **every district page**:

> **Every section must answer the question: "How does this information help someone travelling to, from, or within this district?"**

For example:

- Economy → explain why business travellers visit.
- Hospitals → explain medical travel demand.
- Temples → explain pilgrimage travel.
- Highways → explain taxi routing.
- Airports → explain transfer options.
- Railway stations → explain onward connectivity.

This keeps the page focused on the user's travel intent rather than becoming a general encyclopedia article