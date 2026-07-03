# Business Impact Report

Ranks pages by likely booking value using `audits/intent-matrix.csv`, `audits/indexation-priority.csv`, historical search demand (Chennai taxi vertical), and route commercial signals.

## Tier S — Highest Booking Probability (index & optimise first)
| Rank | URL | Reason |
|---|---|---|
| 1 | `/` | Brand + all-intent entry |
| 2 | `/chennai-to-pondicherry-taxi` | Highest-volume outstation route |
| 3 | `/airport-transfers` | Constant 24/7 demand |
| 4 | `/chennai-airport-drop-taxi` | High-conversion airport intent |
| 5 | `/one-way-cab-chennai` | Core commercial hub |
| 6 | `/outstation-taxi-chennai` | Core commercial hub |
| 7 | `/chennai-to-bangalore-taxi` | Second-highest outstation |
| 8 | `/chennai-to-tirupati-taxi` | Pilgrimage — recurring |
| 9 | `/drop-taxi-chennai` | Category-defining keyword |
| 10 | `/tariff` | Bottom-funnel |

## Tier A — Strong Commercial Value
| Rank | URL | Reason |
|---|---|---|
| 11 | `/corporate-cab-chennai` | High LTV B2B |
| 12 | `/tempo-traveller-chennai` | Group bookings, high per-order value |
| 13 | `/round-trip-taxi-chennai` | Multi-day outstation |
| 14 | `/luxury-car-rental-chennai` | Premium margin |
| 15 | `/wedding-car-hire-chennai` | High per-order value |
| 16 | `/night-taxi-chennai` | Airport + hospital demand |
| 17 | `/chennai-to-pondicherry-one-way-taxi` | Long-tail Pondy variant |
| 18 | `/chennai-to-pondicherry-round-trip-taxi` | Long-tail Pondy variant |
| 19 | `/chennai-airport-to-pondicherry-taxi` | Airport-to-outstation combo |
| 20 | `/service-network` | Authority hub for AI Overviews |

## Tier B — Authority & Discovery
| Rank | URL | Reason |
|---|---|---|
| 21 | `/tamil-nadu` | State-hub AI-Overview candidate |
| 22 | `/chennai/nungambakkam` | Top Chennai locality demand |
| 23 | `/chennai/t-nagar` | Top locality |
| 24 | `/chennai/velachery` | Top locality |
| 25 | `/tamil-nadu/coimbatore` | High-demand TN district |
| 26 | `/tamil-nadu/madurai` | Pilgrimage + business |
| 27 | `/tamil-nadu/tiruchirappalli` | Airport + pilgrimage |
| 28 | `/chennai-to-vellore-taxi` | Medical travel |
| 29 | `/sri-city` | Industrial corridor B2B |
| 30 | `/blog` | Freshness signal |

## Tier C — Low-priority (safe to deprioritise indexing)
- All 6 `/sri-city-*` hub aliases (until dedup completed)
- `/book`, `/booking` legacy redirects
- `/shop`, `/hotel-comparison` (unless linked into main funnel)
- Long-tail locality pages beyond the top 15 by search volume
- Policy pages (index once, forget)

## Editorial & Engineering Focus
- **First 30 days:** protect Tier S — ensure zero duplicate-canonical, zero thin-content, breadcrumbs complete, speakable added.
- **Next 60 days:** enrich Tier A with comparison tables + factual density (drives AI Overviews).
- **Ongoing:** rotate freshness on Tier B monthly.
- **Do not spend engineering time** on Tier C until Tier S/A defects are closed.
