# Reverse Route AI Search Engineering Audit v1.0

Audit-only. No content rewrites, no UI changes, no destructive edits. All output lands under `audits/reverse-route-ai-search-engineering-v1.0/` plus one governance script.

## Scope discovered

`src/data/reverseRouteContent.ts` currently defines **5** reverse routes wired in `src/App.tsx`:

- `sricity-to-chennai-taxi`
- `gummidipoondi-to-chennai-taxi`
- `sullurupeta-to-chennai-taxi`
- `nellore-to-chennai-taxi`
- `tada-to-chennai-taxi`

All render through `src/pages/routes/ReverseRoutePage.tsx` with a shared JSON-LD graph (WebPage + BreadcrumbList + TaxiService + FAQPage). Priority routes from the brief that are **not yet on the site** — Pondicherry→Chennai, Ponneri→Chennai, and every `→ Chennai Airport` reverse variant — are logged as gaps in the roadmap, not created in this audit.

## Deliverables (all under `audits/reverse-route-ai-search-engineering-v1.0/`)

1. `01-executive-summary.md` — headline scores, top findings, top quick wins.
2. `02-scorecard.csv` — per route: `slug, ai_search_/100, seo, geo, aeo, ai_overview_readiness, ai_citation_probability, information_gain, entity_strength, schema_strength, semantic_completeness, reverse_intent_quality, local_authority, trust_signals, priority, risk, estimated_impact`.
3. `03-reverse-vs-forward-uniqueness.csv` — heading/paragraph/FAQ overlap % between each reverse slug and its `forwardSlug` twin (Jaccard on 5-token shingles).
4. `04-intent-coverage.csv` — commercial / transactional / navigational / informational / conversational / follow-up matrix.
5. `05-ai-overview-readiness.md` — TL;DR, answer-first, chunk sizes, question-headings, tables, decision blocks, speakable coverage.
6. `06-citation-readiness.md` — originality / operational-data / local-expertise scoring with citable-fact inventory.
7. `07-entity-graph-gaps.csv` — expected vs. referenced entities (City, Airport, Terminal, Railway, Industrial Area, Landmarks, Hotels, Hospitals, Metro, Transport Hub, Fleet, Driver, Company).
8. `08-schema-audit.md` — current JSON-LD vs. missing nodes (Place + GeoCoordinates for both endpoints, AdministrativeArea, `knowsAbout`, `sameAs`, nested `provider` `@id` refs, Offer completeness, AggregateRating rule).
9. `09-information-gain.csv` — pricing/toll/waiting/luggage/pickup/terminal/seasonal/night-travel/rain/festival/rest-stop coverage.
10. `10-internal-linking.csv` — inbound counts per reverse slug (from `internalLinksMap.ts`, homepage, `SriCity.tsx`, cluster pages, forward siblings, related-routes rails) + orphan risk.
11. `11-competitive-gap.md` — feature-only gap vs. Savaari, Gozo, MakeMyTrip, Goibibo, Chiku, NoBroker, Ola Outstation. No content copied.
12. `12-retrieval-and-freshness.csv` — chunk independence, `dateModified`, sitemap `lastmod` consistency.
13. `13-trust-signals.csv` — contact/support/policy/GST/driver-verification/fleet-transparency/photo-evidence coverage.
14. `14-indexability-diagnosis.md` — per-route most-likely reason Google under-serves it (soft-clustering with forward twin, weak unique tokens, weak entity separation, canonical/hreflang state).
15. `15-engineering-roadmap.md` — consolidated roadmap grouped **Critical / High-Impact Additive / Medium / Long-term / Quick Wins**. Every item additive + reversible + rank-preserving. Missing-page gaps (Pondicherry, Ponneri, all airport-reverse variants) live in a "Long-term" section — flagged, not built.

### Additions from your review (v1.0 scope)

16. `16-prompt-coverage.csv` — **AI Prompt Coverage Audit.** Columns: `route, primary_prompt, prompt_type (booking|logistics|policy|comparison|follow_up), covered (yes/partial/no), evidence_selector, missing, suggested_section, priority`. Seeded with a curated bank of ~25 conversational prompts per route derived from GSC intent (e.g. *"Need cab from Sri City to Chennai Airport tonight"*, *"Can driver wait 45 minutes at MAA arrivals?"*, *"Toll charges Sri City to Chennai?"*, *"Sedan boot space for 3 large suitcases?"*, *"Extra charge for night pickup after 10pm?"*).
17. `17-passage-ranking.csv` — **Passage Ranking Audit.** Per extracted passage (H2/H3 + following paragraph, and each FAQ Q/A): `route, passage_id, heading, word_count, standalone_score (0-5), answer_first (bool), entities_present, has_number_or_fact, retrieval_confidence (0-100), boundary_clean (bool), notes`. Scores every passage, not just the page — surfaces which chunks Google can safely lift into AI Overviews.
18. `18-image-retrieval.csv` — **Image Retrieval Audit.** Per image on each reverse route + linked hero assets: `route, image_src, format (webp/jpg/png), width, height, filename_descriptive (bool), alt_present, alt_entity_rich (bool), caption_present, nearby_heading, imageobject_schema (bool), is_airport_photo, is_pickup_photo, is_route_map, exif_stripped (bool)`. Includes a companion `18b-image-gap-checklist.md` listing which route/airport/pickup photos are missing entirely (recommendation only — no assets generated).
19. `19-hallucination-risk.csv` — **AI Hallucination Risk.** Scans each page for vague adjectives (`affordable, reliable, fast, comfortable, best, premium, top, cheap, quick, safe`) and reports whether the same section contains a **grounding fact** nearby (average pickup time, travel time, waiting policy, toll amount, luggage capacity, fare number). Columns: `route, section, vague_term, grounded (bool), missing_fact_types, hallucination_risk (low/med/high), suggested_grounding`.
20. `20-knowledge-graph-connectivity.md` + `20-knowledge-graph-edges.csv` — **Knowledge Graph Connectivity.** Not just entity presence — actual **relationship edges** between entities. CSV columns: `source_entity, edge_type (locatedIn|servesAirport|nearLandmark|operatedBy|partOf|connectsTo|hasTerminal|employsAt), target_entity, present_on_page (bool), present_in_schema (bool), route`. Emits a Mermaid graph in the MD (e.g. `Sri City → APIIC → Kimberly-Clark → Industrial Park → NH16 → Chennai Airport → Terminal 4 → Airport Taxi → City Cabs Chennai`) and flags broken edges per route.
21. `21-ai-citation-simulation.md` — **AI Citation Simulation.** For a curated set of ~15 realistic prompts, run a deterministic head-to-head between the reverse page and its two closest competitors on-site (the forward twin + the nearest cluster/hub page). Rubric-based scoring (answer-first, entity coverage, unique facts, freshness, schema strength, passage retrievability). Output per prompt: `prompt, winner, runner_up, why_winner, why_page_lost, safe_additive_fix`. This is the engineering feedback loop.

## Governance (new, non-destructive)

- `scripts/audit-reverse-routes.mjs` — static analyzer that:
  - Loads `reverseRouteContent.ts`, prerendered HTML from `dist/`, and JSON-LD blocks.
  - Computes reverse↔forward overlap, chunk sizes, entity mentions + edges, schema-node presence, internal inbound counts, vague-term/grounding-fact ratio, image metadata.
  - Emits CSV deliverables 02, 03, 04, 07, 09, 10, 12, 13, 16, 17, 18, 19, 20-edges deterministically.
  - Read-only. No source-file mutations.
- Wire into `scripts/audit-all.mjs`.

## What this plan explicitly will NOT do

- No edits to `reverseRouteContent.ts`, `ReverseRoutePage.tsx`, `App.tsx`, schema emitters, sitemap generator, or prerender logic.
- No new reverse-route pages, slugs, redirects, images, or copy.
- No changes to titles, meta, canonicals, or JSON-LD emitters.

## Technical notes

- Overlap: normalize + Jaccard on 5-token shingles across intro paragraph, FAQ answer bodies, H2 sets.
- Entity + edge extraction: regex + curated gazetteer from `areaEntities.ts`, `chennaiLocalities.ts`, `destinationKnowledge.ts`, `sriCityHubPages.ts`. Deterministic, no LLM calls.
- Passage extraction: split on H2/H3 + FAQ items; grade each with a documented rubric so scores are reproducible.
- Citation simulation: rubric-based (documented at the top of `21-ai-citation-simulation.md`), not model-generated.
- Prerendered HTML source: `dist/<slug>/index.html` from `scripts/vite-plugin-prerender.mjs`.

## Acceptance

- All 21 deliverables produced under `audits/reverse-route-ai-search-engineering-v1.0/`.
- `scripts/audit-reverse-routes.mjs` runs clean and is registered in `audit-all`.
- Zero changes to `src/`, `public/`, `supabase/`, `index.html`.
- Roadmap in `15-engineering-roadmap.md` lists only additive, reversible actions with expected AI/SEO benefit per item.
