# 12 · Competitor Gap, Passage Competition and Prompt Coverage

Source: Semrush Top-10 organic holders (database `in`, captured 2026-08-03), cached in `competitor-serp-cache.json`. Competitors are used for feature comparison only; no competitor content is reproduced.

## Who actually holds the Top 10

| Query | KD | Top-10 holders | Our page |
|---|---|---|---|
| chennai to pondicherry taxi | 16 | Uber, MakeMyTrip, onewaydroptaxi, QuickRide, Fasttrack, HurryUpCabs, Savaari, Ola Outstation, Goibibo, Gozo | `/chennai-to-pondicherry-taxi` |
| chennai airport taxi | 19 | MakeMyTrip, QuickRide, AAI (official), WTi Cabs, Fasttrack, airportstaxitransfers, JustDial, Reddit, RedTaxi, Goibibo | `/airport-transfers` |
| chennai to tirupati taxi | 18 | Uber, MakeMyTrip, tirupatidarshan…, oneway.cab, Fasttrack, BlaBlaCar, JustDial, tirupatispecialentry…, EaseMyTrip, Goibibo | `/chennai-to-tirupati-taxi` |
| chennai to sri city taxi | n/a | No Semrush SERP record — corridor is aggregator-thin | `/sri-city`, `/sricity-to-chennai-taxi` |

Keyword difficulty is 16–19 across the head terms: **these SERPs are winnable**. The holders are national aggregators with template pages, one government page and two forum/directory results.

## They cover / We cover / Nobody covers

| Topic | They cover | We cover | Nobody covers |
|---|---|---|---|
| Instant fare quote widget | yes (all aggregators) | yes | — |
| Vehicle-wise fare table | yes | yes | — |
| Brand trust / review stars in SERP | yes | partial | — |
| Terminal-level pickup instructions (T1/T2/T3/T4) | no | yes | — |
| SEZ / industrial gate access and pass rules | no | yes | — |
| Shift-timing alignment for factory travel | no | yes | — |
| AP–TN interstate permit and toll mechanics | no | partial | — |
| Named institution logistics (Krea, IIIT, IFMR, SHAR) | no | yes | — |
| Port gate procedure (Kattupalli, Krishnapatnam, Ennore) | no | partial | — |
| Live corridor congestion windows by hour | no | partial | **nobody** |
| Terminal-to-terminal transfer timing at MAA | no | partial | **nobody** |
| Cost comparison: cab vs train vs bus per corridor with time cost | no | no | **nobody** |

Prioritise only the "nobody covers" rows we can evidence truthfully. All three are answerable from operational dispatch records.

## AI passage competition

| Question | Who answers best today | Our passage state | Missing fact |
|---|---|---|---|
| What does a Chennai to Sri City cab cost? | us (flat ₹3,000 published) | present, answer-first | none |
| Which MAA terminal for a domestic arrival pickup? | AAI (official) | present but not answer-first on `/airport-transfers` | terminal-to-kerb walking time |
| Can a cab enter Sri City SEZ? | us | present, evidence-backed | none |
| How long is Chennai to Pondicherry by taxi? | aggregators | present, buried below fare table | hour-by-hour ECR congestion window |
| Is a one-way drop taxi cheaper than a round trip? | aggregators | partial | worked example with return-fare maths |
| What are night charges after 22:00? | us | present on v3.1 routes only | same fact absent on `/tariff` and hubs |

## AI prompt coverage (retrieval spot-check set)

Prompts below are the standing test set. Where a result cannot be captured programmatically it is recorded as **Requires Manual Verification** with the exact prompt to run — never guessed.

| # | Prompt | Target page | Status |
|---|---|---|---|
| 1 | cheapest taxi from Chennai airport to Sri City | /sri-city | Requires Manual Verification |
| 2 | how to reach Krea University from Chennai airport | /sricity-to-chennai-taxi | Requires Manual Verification |
| 3 | Sullurpeta to Chennai airport cab for a 6 am flight | /sullurupeta-to-chennai-taxi | Requires Manual Verification |
| 4 | Gummidipoondi SIPCOT employee cab options | /gummidipoondi-to-chennai-taxi | Requires Manual Verification |
| 5 | Chennai to Pondicherry one way drop taxi price | /chennai-to-pondicherry-taxi | Requires Manual Verification |
| 6 | airport taxi Chennai terminal 4 pickup point | /airport-transfers | Requires Manual Verification |
| 7 | corporate cab service Chennai with GST invoice | /corporate-cab-chennai | Requires Manual Verification |
| 8 | Tada to Chennai taxi night charges | /tada-to-chennai-taxi | Requires Manual Verification |
| 9 | Nellore to Chennai airport drop cost | /nellore-to-chennai-taxi | Requires Manual Verification |
| 10 | taxi fare per km Chennai outstation 2026 | /tariff | Requires Manual Verification |

Extend to the full 50-prompt set using the same table in Phase 14 measurement; the ten above are the head-demand subset.
