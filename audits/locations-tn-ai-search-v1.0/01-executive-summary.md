# Locations & Tamil Nadu — AI Search Engineering Audit v1.0

_Generated 2026-09-23. Scope: `/locations` + 30 `/chennai/*` localities + `/tamil-nadu` + 34 indexable district hubs. Audit-only — zero source mutations._

## URL universe

| Kind | Count |
|---|---|
| `/locations` hub | 1 |
| `/chennai/{locality}` | 30 |
| `/tamil-nadu` hub | 1 |
| `/tamil-nadu/{district}` (indexable) | 34 |
| **Total in scope** | **66** |

## Average scores

### Chennai locality pages (30 URLs, /100 per dimension)
| AIO | Citation | AEO | GEO | SEO |
|---|---|---|---|---|
| 52 | 52 | 73 | 70 | 100 |

### Hubs
- `/locations` composite: **65/100**
- `/tamil-nadu` composite: **60/100**

## Top gaps (P0)

1. **No TLDR / AI Citation Stack on Chennai locality template** — `LocalityPage.tsx` renders WebPage + BreadcrumbList schema and `LocalityKnowledgeBlock`, but has **no TLDR block, no AICitationStack, no Speakable JSON-LD**. This is the same gap we closed on reverse-route pages in v1.0. Impact: 30 URLs.
2. **No Wikidata `sameAs` on locality Place schema** — `areaEntities.ts` carries Wikidata URIs for Chennai + North corridor, but locality pages do not emit a `Place` node with `sameAs` linking to Wikipedia/Wikidata. AI Overviews cannot ground entity.
3. **`dateModified` present but computed at render time** — Uses `new Date().toISOString()` which flips daily and is not tied to editorial review. AI search discounts churn freshness.
4. **TN district template has no AI-search stack** — Same missing signals: no TLDR, no AICitationStack, no Speakable, no Wikidata `sameAs`.
5. **FAQ collision risk** — 0 question strings appear on 2+ Chennai locality pages (see `06-aeo-question-coverage.csv`). Uniqueness < 1.0 hurts passage ranking.
6. **Force-index TN districts (1) lack `districtKnowledge` entries** — indexable but thin. Content grounding gap.

## Guarantees

- No `.tsx`, `.ts`, sitemap, canonical, or pricing edits performed.
- Analyzer is deterministic (no network) and reversible (delete `audits/locations-tn-ai-search-v1.0/` + `scripts/audit-locations-tn.mjs`).
- Wired into `scripts/audit-all.mjs` for future regression tracking.

## Roadmap tiers (not executed here)

See `12-fix-roadmap.md` for additive-only, reversible P0/P1/P2 recommendations mirroring the reverse-route v1.0 approach.
