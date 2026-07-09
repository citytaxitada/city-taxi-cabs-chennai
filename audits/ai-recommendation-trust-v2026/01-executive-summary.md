# AI Recommendation & Trust Audit v2026 — Executive Summary

**Audit date:** 2026-07-09
**Corpus:** 154 live prerendered URLs (5 redirect stubs excluded)
**Scope:** full audit — all URLs, no sampling.
**Methodology:** static extraction from `dist/**/index.html` + registry cross-reference. No runtime probes.

---

## AI Business Impact Score

**59 / 100**

| Sub-score | Weight | Value |
|---|---:|---:|
| Recommendation Confidence | 30% | 60 |
| Trust | 20% | 60 |
| Citation Readiness | 15% | 59 |
| Conversion | 15% | 92 |
| Operational Authority | 10% | 9 |
| Real AI Referrals | 10% | 55 |

**Interpretation.** City Cabs has crossed the AI-readable threshold and is now demonstrably AI-recommended (ChatGPT-sourced corporate contract with 15+ trips; Gemini-sourced booking with repeat business). The **59/100** score reflects a site that is already earning recommendations but still leaves the last 5–10% on the table — primarily in evidence density, operational SOP depth, and cross-surface citation readiness.

---

## Recommendation-confidence distribution

| Tier | URLs | % |
|---|---:|---:|
| Very High (≥85) | 1 | 0.6% |
| High (72–84) | 64 | 41.6% |
| Medium (58–71) | 21 | 13.6% |
| Low (42–57) | 49 | 31.8% |
| Very Low (<42) | 19 | 12.3% |

## Top 10 wins (already working)

1. `/sri-city` — composite 85, 43 facts, 3/9 SOPs

## Top 10 gaps (biggest recommendation-confidence leaks)

1. `/` — composite 33, Low factual density; Thin content; H1 count 2
2. `/blog/chennai-airport-to-omr-cab-fare-guide` — composite 35, Low factual density; H1 count 2
3. `/blog/chennai-airport-transfer-guide` — composite 35, Low factual density; H1 count 2
4. `/blog` — composite 35, Low factual density; H1 count 2
5. `/hotel-comparison` — composite 35, Low factual density; H1 count 2
6. `/travel-guide` — composite 35, Low factual density; H1 count 2
7. `/contact` — composite 36, Low factual density; H1 count 2
8. `/about` — composite 37, Low factual density; H1 count 2
9. `/blog/essential-tips-outstation-travel-from-chennai` — composite 37, Low factual density; H1 count 2
10. `/blog/top-10-tourist-destinations-near-chennai` — composite 37, Low factual density; H1 count 2

## The "last 5–10%" thesis

Three additive levers move the AI Business Impact Score fastest:

1. **Evidence density on money pages** — 4 high-intent pages carry fewer than 5 numeric facts. Adding ₹, km, duration, terminal, seat count moves them from "helpful" to "quotable".
2. **Operational SOPs at page-level** — 7 route/airport pages document fewer than 4/9 SOPs. Flight-delay handling, pillar-meet point, waiting rules and cancellation windows are the single biggest hallucination-risk reducer.
3. **Citation stack coverage** — 74 pages score ≥60 but lack the AICitationStack (Quick Facts + Key Takeaways + Summary + Checklist). Adding it to 30 more pages doubles Perplexity/AI-Overviews quotability.

Full 30-file deliverable set in this directory; execution roadmap in `28-top-100-roi-backlog.md` and `36-business-growth-roadmap.md`.
