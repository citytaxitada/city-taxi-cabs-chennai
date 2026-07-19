# 01 · Executive Summary — AI Citation & CTR Audit v1.0

**Scan window:** last 90 days (GSC live).
**URL universe:** 172 indexable URLs in sitemap · 146 with recorded impressions.
**Top-30 pages fetched and scored:** 30.

## Headline metrics

| Metric | Value |
|---|---|
| Total impressions (90d) | 83,186 |
| Total clicks (90d) | 647 |
| Site CTR | 0.78% |
| Est. lost clicks vs. AWR CTR curve | **~906** |
| Avg AI Overview readiness (top-30) | 27 / 100 |
| Avg AI Citation probability (top-30) | 48 / 100 |

## Top 10 by impressions

| # | Path | Impr | Clicks | CTR | Pos |
|---:|---|---:|---:|---:|---:|
| 1 | `/tariff` | 16719 | 310 | 1.85% | 6.4 |
| 2 | `/` | 13190 | 85 | 0.64% | 13.5 |
| 3 | `/sri-city` | 4873 | 20 | 0.41% | 7.3 |
| 4 | `/chennai-to-pondicherry-taxi` | 3034 | 5 | 0.16% | 24.8 |
| 5 | `/airport-transfers` | 2702 | 15 | 0.56% | 35.3 |
| 6 | `/chennai-to-bangalore-taxi` | 2091 | 2 | 0.10% | 27.2 |
| 7 | `/sullurupeta` | 1448 | 0 | 0.00% | 7.9 |
| 8 | `/chennai/velachery` | 1368 | 5 | 0.37% | 9.0 |
| 9 | `/contact` | 1248 | 11 | 0.88% | 8.9 |
| 10 | `/chennai-to-tirupati-taxi` | 1181 | 4 | 0.34% | 34.4 |

## Key findings

1. **/tariff is the single biggest impression funnel** (16,719 impr) but converts at only 1.85% — this is the P0 rewrite target.
2. **Homepage `/` ranks pos ~13.5** with 13,190 impressions but 0.64% CTR — brand-query CTR gap.
3. **Long-tail route pages** (Pondicherry, Bangalore, Tirupati) sit at position 24-35 — passage-ranking and entity depth win here, not title tweaks.
4. Cannibalization detected across 474 shared queries — see `09-cannibalization-map.csv`.

## Deliverables

All 16 files land in `audits/ai-citation-ctr-v1.0/`. Roadmap in `15-fix-roadmap.md`; per-action backlog in `16-fix-backlog.csv`.

## Next step

**Approval gate:** review `15-fix-roadmap.md` and confirm which priority tiers to execute. All fixes are additive and reversible.
