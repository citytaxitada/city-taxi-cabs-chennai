# 05 · AI Overview Readiness

## Findings across all 5 reverse routes

| Signal | Status | Evidence |
|---|---|---|
| TL;DR / Speakable answer block | ❌ Missing | Template exposes `.speakable-intro` but no lead-with-answer 40-word block; `<TLDR/>` component unused. |
| Answer-first paragraph after H1 | ⚠ Partial | `routeDescription` starts with "Booking a…" or "Book a…" — not a direct answer to a query. |
| Chunk sizes 25–70 words | ✅ FAQ answers largely in band (see `17-passage-ranking.csv`). |
| Question-based headings | ⚠ Only inside FAQ; H2s are noun-phrases. |
| Comparison blocks | ❌ No sedan-vs-SUV-vs-Tempo comparison paragraph; only a fare table. |
| Fact blocks | ⚠ Facts live in prose; not chunked as callouts. |
| Decision blocks ("choose X if …") | ❌ None. |
| Tables | ✅ Fare table present. |
| Journey summary | ⚠ Distance/duration in prose only; no compact "trip card" chunk. |
| Speakable JSON-LD | ✅ Present on WebPage, targets `.speakable-intro` and `h1` only. |

## Safe additive fixes (roadmap)

1. Add a `<TLDR>` block below H1 with a 35-word direct answer that includes the ₹-fare + km + hours.
2. Add a `<DecisionBlock>`: "Choose Sedan if 1-3 passengers with 2 bags; SUV if 4-6 or 4+ bags; Tempo if 7+."
3. Extend `SpeakableSpecification.cssSelector` to include `.tldr-answer`, `.decision-block`, and the first FAQ answer.
