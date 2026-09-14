# 05 — Google Search Console (measured organic)

**Source:** connected Search Console property, gateway connection `std_01krgsrb44e5sbbtnhz3kx4026`.
**Window:** 2026-08-15 → 2026-09-11 (28 complete days). Previous window used only where stated.
**Scope of this file:** organic web search only. No AI-surface data exists in the GSC API; nothing here may be read as AI visibility.

## Site level

| Metric | Current 28d | Previous 28d | Change |
|---|---|---|---|
| Clicks | 506 | 405 | +101 |
| Impressions | 58,299 | 53,192 | +5,107 |
| Avg. position | 11.3 | 12.4 | improved 1.1 |

Homepage state: **Submitted and indexed**, canonical correct, last crawled 2026-09-13.

## Corridor-town query cluster

Regex-filtered on `sri city|tada|gummidipoondi|sullur|ponneri|kavaraipettai|nellore|naidupeta|gudur|venkatagiri`:

| Metric | Value |
|---|---|
| Impressions | ~1,800 |
| Clicks | **0** |
| Avg. position | ~8 |

Position 8 with zero clicks over 28 days is the signature of **informational demand** — distance, travel time, "how far" — resolved in the SERP itself. It is not a ranking problem.

## Page level

| Page | Impressions | Clicks | Avg. position |
|---|---|---|---|
| `/sri-city` | 4,354 | 6 | 7.0 |
| `/airport-transfers` | 2,461 | 8 | 19.8 |
| `/sullurupeta` | 1,196 | 6 | 8.4 |
| `/chennai-to-sricity-taxi` | 920 | 3 | 6.6 |
| `/chennai-to-gummidipoondi-taxi` | 60 | 1 | 7.5 |
| reverse corridor routes | low | **0** | — |

## Reading

1. The corridor pages **already rank** (positions 6.6–8.4). More corridor content would not change position materially.
2. `/airport-transfers` at **position 19.8** is the only high-impression page ranking off page one — the largest measured organic gap in the set.
3. Reverse-direction route pages draw impressions but no clicks; demand for *destination → Chennai* is weaker than for the forward leg.

## Method notes / limits

- GSC `dimensionFilterGroups` accepts only `groupType: "and"`; OR conditions were expressed with `includingRegex` alternation. An `"or"` group returns HTTP 400 `INVALID_ARGUMENT`.
- GSC omits low-volume queries. Absence of a query here is **not** evidence of zero demand.
- The API exposes no rich-result or AI-surface history.
