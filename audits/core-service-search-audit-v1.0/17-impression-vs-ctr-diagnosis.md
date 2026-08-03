# 17 · Impression vs CTR Diagnosis

## The arithmetic

| Path | Impr | Pos | Expected CTR | Actual CTR | Lost clicks (90d) | Primary cause |
|---|---|---|---|---|---|---|
| `/tariff` | 16719 | 6.4 | 4.4% | 1.9% | 426 | Competitor / AIO |
| `/sri-city` | 4873 | 7.3 | 3% | 0.4% | 126 | Competitor / AIO |
| `/sullurupeta` | 1448 | 7.9 | 2.1% | 0% | 30 | Competitor / AIO |
| `/chennai/velachery` | 1368 | 9 | 1.9% | 0.4% | 21 | Snippet |
| `/chennai/porur` | 1114 | 7.5 | 2.1% | 0.5% | 17 | Snippet |
| `/chennai/thiruvanmiyur` | 1153 | 7.9 | 2.1% | 0.6% | 17 | Snippet |
| `/chennai/pallikaranai` | 1065 | 7.5 | 2.1% | 0.6% | 16 | Snippet |
| `/contact` | 1248 | 8.9 | 1.9% | 0.9% | 13 | Snippet |
| `/chennai-to-bangalore-taxi` | 2091 | 27.2 | 0.2% | 0.1% | 3 | Position |
| `/chennai-to-pondicherry-taxi` | 3034 | 24.8 | 0.3% | 0.2% | 3 | Position |
| `/chennai-to-vellore-taxi` | 1030 | 27.7 | 0.2% | 0.2% | 0 | Position |
| `/one-way-cab-chennai` | 458 | 45 | 0.1% | 0% | 0 | Position |
| `/chennai-to-nellore-taxi` | 84 | 39.4 | 0.1% | 0% | 0 | Position |
| `/outstation-taxi-chennai` | 57 | 37.9 | 0.1% | 0% | 0 | Position |
| `/nellore-to-chennai-taxi` | 5 | 11.2 | 1% | 0% | 0 | Competitor / AIO |

Total potential lost clicks across the audited set: **673 in 90 days** (~2,692/yr).

## Cause breakdown

| Cause | Pages | What it means |
|---|---|---|
| Position (>20) | 8 | Impressions come from broad matches with no realistic click. CTR work here is wasted; ranking work is not. |
| Snippet weakness | 6 | In a clickable slot but the title/description carries no price, trust or action trigger. |
| AI Overview absorption | 10 | Query set is dominated by informational phrasings Google answers inline. |
| Competitor snippet strength | 10 | Snippet is fine; the aggregator brand and star ratings win the click. |

## SERP-type distribution

| SERP type | Query rows |
|---|---|
| Traditional Search | 419 |
| Likely AI Overview / Featured Snippet | 254 |
| Local Pack | 13 |
| Likely AI Overview | 7 |

## Intent-cluster distribution (why impressions are growing)

| Cluster | Query rows | Impressions |
|---|---|---|
| Generic / brand | 343 | 9,302 |
| Airport | 133 | 3,634 |
| Outstation | 29 | 2,288 |
| One way | 73 | 1,954 |
| Price / tariff | 65 | 1,709 |
| Pilgrimage | 29 | 885 |
| Industrial | 9 | 74 |
| Corporate | 6 | 70 |
| Near me | 5 | 33 |
| Night travel | 1 | 4 |

## Knowledge Asset v3.1 vs legacy

| Cohort | Pages | Impr | Clicks | CTR | Avg AI readiness |
|---|---|---|---|---|---|
| v3.1 knowledge assets | — | — | — | — | — |
| Legacy pages | 24 | 53,101 | 492 | 0.93% | 7.9 |

v3.1 pages were published recently, so impression share is still small — the meaningful comparison is AI readiness now and impression trajectory at the Phase 14 re-measure. Treat this table as the baseline, not a verdict.
