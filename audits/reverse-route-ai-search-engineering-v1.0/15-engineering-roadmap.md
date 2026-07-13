# 15 · Engineering Roadmap — Reverse Route AI Search v1.0

All items **additive, reversible, rank-preserving**. Grouped by priority.

## Critical (P0)

1. **Add `dateModified` + `datePublished` to WebPage node** on every reverse route. AI retrievers deprioritize undated pages. One-line JSON-LD change.
2. **Add `Place + GeoCoordinates` for origin + destination** inside `TaxiService.areaServed`. Closes the missing "where exactly" signal.
3. **Add MAA `Airport` + Terminal 1/Terminal 4 `Place` sub-nodes** via `knowsAbout`. Enables airport-terminal disambiguation citations.

## High-Impact Safe Additive Fixes (P1)

4. Add `<TLDR>` 35-word answer-first block under H1 (reuse existing `src/components/TLDR.tsx`). Extend `SpeakableSpecification` to include `.tldr-answer`.
5. Add a **Terminal disambiguation chip row** (T1 domestic / T4 international) with buffer minutes — component only, no copy edit.
6. Add a **Vehicle spec strip** (seats, boot litres, luggage count) sourced from existing `fleetSchemas.ts`.
7. Reword the FAQ collision: Sri City & Sullurupeta both use "Do you drop at Chennai International Airport (MAA)?" — vary one to preserve FAQ uniqueness across the sitemap.
8. Wire 3 new inbound links per reverse route from: (a) homepage priority routes ribbon, (b) matching `SriCity.tsx` / `FareClusterPage` hub, (c) sibling reverse routes' "Popular stops" chip row.

## Medium Priority

9. Add `<DecisionBlock>` component ("Choose Sedan if… SUV if… Tempo if…") — one universal block reused across all 5 routes.
10. Add a **"Trip pickup steps 1-2-3-4"** timeline block.
11. Add `sameAs` to Wikidata URIs for MAA (Q503667) and NH-16 in `TaxiService.knowsAbout`.
12. Ground every vague adjective flagged in `19-hallucination-risk.csv` with a nearby ₹/minute/km fact.
13. Add 1 origin-exclusive FAQ per route (not present in forward twin) to break duplicate-cluster risk.
14. Add `ImageObject` schema + at least one WebP hero per route (see `18b-image-gap-checklist.md`).

## Long-term / New Pages (flagged, NOT built by this audit)

15. New reverse pages missing entirely: `pondicherry-to-chennai-taxi`, `ponneri-to-chennai-taxi`, `sricity-to-chennai-airport-taxi`, `gummidipoondi-to-chennai-airport-taxi`, `nellore-to-chennai-airport-taxi`, `tada-to-chennai-airport-taxi`, `sullurupeta-to-chennai-airport-taxi`, `ponneri-to-chennai-airport-taxi`, `pondicherry-to-chennai-airport-taxi`.
16. Live pickup-counter (last-30-day trip count per route) sourced from `bookings` table — proprietary operational fact no competitor can replicate.
17. `Person` entity for driver-of-the-week (E-E-A-T).

## Quick Wins (< 1 hour each)

- Add `meta name="last-modified"` to prerendered HTML.
- Add `hreflang="en-in"` self-reference (already sitewide — verify per reverse page).
- Add BreadcrumbList item 4 pointing to the sibling forward route so users + AI can cross-navigate.
- Add `aria-labelledby` on the fare table caption for accessibility + retrieval.

## Preservation guarantees

- No URL changes.
- No copy rewrites.
- No canonical changes.
- All schema patches are ADD-only (no removals).
- Every change reversible by reverting one PR.
