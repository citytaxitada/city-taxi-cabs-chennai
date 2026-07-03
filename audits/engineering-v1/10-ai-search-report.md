# 10 · AI Search Readiness

## Scored Dimensions

| Dimension | Score | Notes |
|---|---|---|
| Entity clarity | 8 / 10 | Central `entityGraph.ts` + consistent `@id` use |
| Content structure (H1/H2/H3) | 7 / 10 | Strong on Phase-2 pages, hand-written route pages inconsistent |
| Question coverage (FAQ) | 8 / 10 | Wide FAQ coverage; verify uniqueness |
| Definition quality | 7 / 10 | Glossary blocks on ServiceNetwork; extend to top routes |
| Comparison tables | 6 / 10 | Present on route-comparison pages; missing on service hubs |
| Summary blocks (TL;DR) | 8 / 10 | `TLDR.tsx` used on most templates |
| Citation readiness | 7 / 10 | `AICitationStack.tsx` present; verify source URLs are canonical |
| Answer extraction (chunk quality) | 7 / 10 | 400–800 word chunks with clear headings |
| Retrieval quality | 6 / 10 | `llms.txt` present in `public/` — verify it lists top URLs |
| Speakable coverage | 4 / 10 | Only ServiceNetwork |

**Overall AI-Search Readiness: 68 / 100** (Good, room for structured-answer expansion.)

## Findings

### AI1 · `llms.txt` completeness (Medium)
Present at `public/llms.txt`. Verify it lists the top 25 revenue URLs plus ServiceNetwork.

### AI2 · Speakable expansion (Medium)
Extend `SpeakableSpecification` to Airport, One-Way, Pondy, Bangalore, Tirupati route pages.

### AI3 · Definition + comparison depth (Medium)
Add glossary + comparison table to top 5 service hubs (`/outstation-taxi-chennai`, `/one-way-cab-chennai`, `/tempo-traveller-chennai`, `/corporate-cab-chennai`, `/airport-transfers`).

## Severity Roll-up
Critical 0 · High 0 · Medium 3 · Low 0
