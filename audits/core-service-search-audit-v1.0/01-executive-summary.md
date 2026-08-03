# 01 · Executive Summary — Core Service Area Search Visibility Audit v1.0

**Run date:** 2026-08-03 · **Mode:** audit only, zero source mutations
**Universe:** 174 sitemap URLs · 173 fetched live · **deep-audited:** 24 pages
**GSC window:** last 90 complete days (live data)

## Headline

| Metric | Value |
|---|---|
| Impressions across audited pages | 53,101 |
| Clicks across audited pages | 492 |
| Blended CTR | 0.93% |
| Potential lost clicks (90d, vs position-expected CTR) | 673 |
| Annualised lost clicks | 2,692 |
| Est. revenue opportunity (at ${ENQUIRY_RATE * 100}% enquiry rate × ₹${ENQUIRY_VALUE}) | ₹559,944 |
| Average overall page score | 57 / 100 |
| Average AI-search readiness | 8 / 100 |
| v3.1 knowledge assets in audited set | 0 |

## Top pages by impressions

| # | Path | Impr | Clicks | CTR | Pos | Score | AI |
|---|---|---|---|---|---|---|---|
| 1 | `/tariff` | 16719 | 310 | 1.85% | 6.4 | 64 | 0 |
| 2 | `/` | 13190 | 85 | 0.64% | 13.5 | 59 | 0 |
| 3 | `/sri-city` | 4873 | 20 | 0.41% | 7.3 | 65 | 15 |
| 4 | `/chennai-to-pondicherry-taxi` | 3034 | 5 | 0.16% | 24.8 | 63 | 23 |
| 5 | `/airport-transfers` | 2702 | 15 | 0.56% | 35.3 | 62 | 15 |
| 6 | `/chennai-to-bangalore-taxi` | 2091 | 2 | 0.10% | 27.2 | 60 | 0 |
| 7 | `/sullurupeta` | 1448 | 0 | 0.00% | 7.9 | 61 | 23 |
| 8 | `/chennai/velachery` | 1368 | 5 | 0.37% | 9 | 58 | 15 |
| 9 | `/contact` | 1248 | 11 | 0.88% | 8.9 | 58 | 0 |
| 10 | `/chennai-to-tirupati-taxi` | 1181 | 4 | 0.34% | 34.4 | 63 | 23 |
| 11 | `/chennai/thiruvanmiyur` | 1153 | 7 | 0.61% | 7.9 | 59 | 15 |
| 12 | `/chennai/porur` | 1114 | 6 | 0.54% | 7.5 | 57 | 15 |

## Why impressions rise while CTR stays flat

1. **Position, not snippet, is the binding constraint on the long tail.** 8 of 24 audited pages average below position 20 — they collect impressions from broad matches and were never in a clickable slot.
2. **Snippet triggers are thin where it matters.** 6 pages lack a price, trust or action trigger in the description that aggregator snippets always carry.
3. **AI Overview absorption on informational queries.** 261 of 693 recorded query rows classify as likely-AIO or featured-snippet — the answer is served without a click, so impressions grow and clicks do not.
4. **Local Pack queries do not resolve to the website at all.** "Near me" and "taxi in {town}" demand is settled in Maps; see `14-near-me-audit.csv`.
5. **Pre-render coverage gap — the largest technical finding.** 20 indexable URLs are served as the raw SPA shell: they inherit `index.html`'s default title and description, carry no per-route canonical, and expose no per-route JSON-LD to a non-executing crawler. Affected pages include `/`, `/sricity-to-chennai-taxi`, `/tada-to-chennai-taxi`, `/sullurupeta-to-chennai-taxi`, `/gummidipoondi-to-chennai-taxi`, `/nellore-to-chennai-taxi`, +14 more. Full list in `06-duplicate-analysis.csv` (`prerender_missing`).
6. **Duplicate / templated metadata** across 0 authored title groups and 0 description groups reduces per-page distinctiveness sitewide.


## Deliverables

24 files in `audits/core-service-search-audit-v1.0/`. Start with `24-lost-click-opportunities.csv` (where the money is), then `18-priority-fixes.md` and `20-master-roadmap.md`.

**Approval gate:** no change is applied in Phase 13. Pick the tiers in `20-master-roadmap.md` to start Phase 14.
