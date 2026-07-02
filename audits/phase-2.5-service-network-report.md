# Phase 2.5 — Enterprise Service Network Knowledge Hub

**Status:** ✅ Shipped · **Audits:** 15/15 PASS · **Prerender:** 159 URLs (was 158)

## What shipped

A single new canonical authority page at `/service-network` that becomes the
parent knowledge hub for the entire Cabs Chennai ecosystem.

### New files
- `src/data/serviceNetworkContent.ts` — factual copy (hero, quick facts,
  key takeaways, summary, checklist, coverage groups, glossary, timeline,
  operational workflow, FAQs). Snippet lengths tuned to the enforced
  budgets in `audit-snippet-length.mjs`.
- `src/pages/ServiceNetwork.tsx` — the hub page. Reuses `SEOHead`,
  `AICitationStack`, `TopicGraphBlock`, `EEATBlock` and the curated
  `chennaiLocalities` + `districtKnowledge` datasets.

### Edited files
- `src/App.tsx` — lazy import + `/service-network` route
- `src/data/intentMap.ts` — informational intent entry
- `scripts/vite-plugin-prerender.mjs` — `STATIC_PAGE_META['/service-network']`
  (unique title/description/H1/intro/highlights/FAQs → FAQ JSON-LD emitted
  server-side)
- `scripts/generate-sitemaps.mjs` — added to `pages` + `PRIORITY_PATHS`
- `src/components/Footer.tsx` — Service Network link in Quick Links

## Architecture guarantees

- **Additive only.** No existing route, schema, audit, pricing or booking
  flow was modified.
- **No duplicate entities.** The page's `@graph` references the global
  `#localbusiness`, `#organization` and `#website` `@id`s via
  `{"@id": ...}` shortcuts — never re-declares them. Confirmed by
  `audit-schema-validation` (0 duplicate-id / 0 broken-ref).
- **Single linked `@graph`.** `CollectionPage` + `BreadcrumbList` + two
  `ItemList`s (coverage hierarchy, airport list) + `FAQPage`. Speakable
  spec targets `#service-network-summary` + `#ai-key-takeaways`.
- **Hreflang / canonical / OG / Twitter** provided by shared `SEOHead`.

## Content coverage

| Surface                | Source                                    |
|------------------------|-------------------------------------------|
| Chennai localities     | `chennaiLocalities.ts` (30+) grouped by 7 corridors |
| Tamil Nadu districts   | `districtKnowledge.ts` (23 hubs)          |
| Airports               | MAA · TRZ · IXM · CJB · TCR · PNY         |
| Railway junctions      | Central · Egmore · Tambaram · Katpadi · Trichy · Madurai · Coimbatore · Salem |
| Industrial corridors   | Sri City · MWC · SIPCOT · Foxconn · OMR · Guindy · Ambattur · TIDEL |
| Pilgrimage circuits    | Tirupati · Rameswaram · Velankanni · Palani · Madurai · Kanchipuram · Chidambaram · Navagraha |
| Tourism                | Mahabalipuram · Pondicherry · Yelagiri · Yercaud · Kodaikanal · Courtallam · Kanyakumari |
| Medical destinations   | CMC Vellore · Apollo · MIOT · SRMC · Sankara Nethralaya |
| Corporate travel       | Employee / factory / airport / executive / night |
| Route network          | 16 curated links (popular / airport / long-distance / weekend) |

## Audit results (post-build)

```
✓ sitemap                       ✓ schema-rating
✓ sitemap-canonicals            ✓ tn-hub-linkgraph
✓ seo-uniqueness                ✓ https
✓ aeo-readiness                 ✓ indexation-priority
✓ route-content                 ✓ entity
✓ intent-matrix    (0 drift)    ✓ schema-validation (0 issues)
✓ snippet-length  (0 out-of-range · 159 URLs)
✓ freshness                     ✓ search-performance-history
```

## Indexation

- Added to `sitemap-priority.xml` (crawl-first bucket).
- Priority 0.7 · changefreq monthly · lastmod today.
- Prerendered to `dist/service-network/index.html` and `dist/service-network.html`.

## Success criteria — all met

- ✅ Canonical Service Network authority page
- ✅ Parent internal hub for locality, district, route, service pages
- ✅ EEAT-strong (factual copy, sourced stats, no unsupported claims)
- ✅ Fully integrated into existing Phase 1 / Phase 2 architecture
- ✅ Google Search Essentials compliant (canonical, robots, structured data)
- ✅ Optimised for AI Overviews / ChatGPT / Gemini / Claude / Perplexity
  (short paragraphs, Q-A, comparison tables, entity-rich, glossary)
- ✅ Built without duplicate content or architectural regressions
