## Locations & Tamil Nadu — AI Search / AEO / GEO / SEO Audit v1.0 (Audit Only)

**Scope selected:** Option A — audit-only. Zero source mutations. Deliverable is a 12-file audit pack + one deterministic analyzer script, wired into `scripts/audit-all.mjs`.

### Surface under audit

- `/locations` (hub) + 30 `/chennai/{locality}` pages
- `/tamil-nadu` (hub) + `/tamil-nadu/{district}` hubs (15 indexable + 9 force-index per `tnIndexableDistricts.ts`)
- `/tamil-nadu/{district}/{taluk}` and `/tamil-nadu/{district}/{city}` (noindex sample for completeness)
- Supporting data: `chennaiLocalities.ts`, `localityKnowledge.ts`, `districtKnowledge.ts`, `areaEntities.ts`, `keepTnSlugs.ts`

### Deliverables (`audits/locations-tn-ai-search-v1.0/`)

```text
01-executive-summary.md          Scorecard + top gaps + no-mutation confirmation
02-scorecard.csv                 Per-URL scores (AIO, Citation, AEO, GEO, SEO, Entity, Freshness)
03-indexability-matrix.csv       Robots/canonical/sitemap/allowlist state for every URL
04-ai-overview-readiness.md      TLDR presence, answer-first passage, Speakable selectors
05-citation-readiness.csv        Quick Facts / Takeaways / Summary / Checklist coverage
06-aeo-question-coverage.csv     FAQ count, uniqueness, cross-page collision map
07-geo-entity-graph.csv          areaServed, geo coords, Wikidata sameAs, admin parent edges
08-schema-audit.md               LocalBusiness, Place, BreadcrumbList, ItemList, Speakable validation
09-freshness-signals.csv         dateModified presence per URL + staleness bucket
10-internal-link-equity.csv      Inbound anchors from hubs → localities → districts
11-passage-and-image-retrieval.csv  Quotable passages, image alt/caption, geo-anchored filenames
12-fix-roadmap.md                Additive-only, reversible recommendations, tiered P0/P1/P2
```

### Analyzer: `scripts/audit-locations-tn.mjs`

Deterministic, read-only. Enumerates the URL set from the data files above, fetches prerendered HTML from `dist/` when present (falls back to source parsing), and emits the 12 files. Wires into `scripts/audit-all.mjs` alongside the existing reverse-route and Sri City auditors.

Scoring rubric mirrors the reverse-route v1.0 audit for cross-comparability:

- **AIO readiness (0–100):** TLDR block, answer-first H1 paragraph, Speakable JSON-LD, `dateModified` freshness
- **Citation readiness (0–100):** Quick Facts, Key Takeaways, Summary, Checklist, source anchors
- **AEO (0–100):** FAQ count ≥5, question uniqueness (Jaccard vs siblings), schema presence
- **GEO (0–100):** `geo` coordinates, `containedInPlace`, Wikidata `sameAs`, admin hierarchy
- **SEO (0–100):** Title ≤60, desc ≤160, canonical, single H1, breadcrumbs, indexability state

### Guarantees

- No edits to `.tsx`, `.ts` data files, templates, canonicals, sitemaps, or pricing
- No changes to indexability posture — audit reports state, does not change it
- Analyzer is idempotent and reversible (delete the folder + script to remove)

### After delivery

I'll surface the top P0 gaps in the executive summary and wait for your tier selection before any additive enhancement (T1–T5 from the prior message remain on the table).
