# 07 · Google Business Profile Synchronization

GBP fields live outside this repository. Every row below is **Requires Manual Verification** — the audit states the value the website publishes so it can be diffed against GBP in one pass.

## Website source of truth

| Field | Website value (from `src/data/businessFacts.ts`) |
|---|---|
| Name | City Cabs Chennai |
| Address | #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai 600101 |
| Phone | +91 84282 97982 |
| Email | booking@cabschennai.in |
| Website | https://cabschennai.in (non-www) |
| Hours | 24/7 reservations; office 09:00–21:00 IST |
| Coordinates | 13.0850, 80.2101 |
| sameAs profiles | Facebook, X, Instagram, LinkedIn, YouTube, Google Maps CID, citytaxi.co.in |
| Branch | Sri City Business Park, Tada 517646 |

## Checks to run in GBP

| # | Check | Expected | Impact | Risk | Priority |
|---|---|---|---|---|---|
| G1 | NAP exact-match with the table above | character-identical | Local pack + entity confidence | Low | P0 |
| G2 | Primary category | Taxi service | Local pack eligibility | Low | P0 |
| G3 | Secondary categories | Airport shuttle service, Car rental agency | Near-me coverage | Low | P1 |
| G4 | Website field | https://cabschennai.in (root, non-www) | Canonical consistency | Low | P0 |
| G5 | Service areas | Match `serviceAreas` in businessFacts.ts + district coverage | Corridor visibility | Low | P1 |
| G6 | Services list | One entry per core service page (airport, one-way, outstation, corporate, tempo, luxury) | Service-query relevance | Low | P1 |
| G7 | Products | Route fares matching the pricing engine | Price-query CTR | Medium — must match site prices exactly | P1 |
| G8 | Booking link | Deep link to /#booking | Conversion | Low | P1 |
| G9 | Review average | Within ±0.2 of the sitewide AggregateRating (4.8) | Disagreement signal | Low | P0 |
| G10 | Review keywords | Should contain airport, Sri City, outstation, one-way | Query association | Low | P2 |
| G11 | Posts | At least one in the last 30 days | Freshness | Low | P2 |
| G12 | Photos | Fleet + terminal pickup points, monthly refresh | Pack CTR | Low | P2 |
| G13 | Attributes | 24-hour, wheelchair info, online booking, payment types | Filter eligibility | Low | P2 |
| G14 | Hours | Match `hoursOfOperation` | Trust | Low | P0 |

## Known consistency risk

The website publishes no GSTIN (intentionally omitted until a verifiable number exists). If GBP or any directory lists one, that is an inconsistency to resolve at the source — do not add a partial number to the site.
