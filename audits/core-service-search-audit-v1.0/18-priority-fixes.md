# 18 · Priority Fixes

Every item is additive, reversible and evidence-based. Nothing here has been applied.

| # | Fix | Current state | Competitor benchmark | Expected impact | Risk | Priority |
|---|---|---|---|---|---|---|
| F0 | Extend build-time pre-render coverage to every indexable route | 20 URLs serve the SPA shell with default metadata and no canonical | Every Top-10 competitor serves fully rendered HTML | Correct title/description/canonical/JSON-LD for non-executing crawlers on the affected URLs | Low — build-config only, no content change | P0 |
| F1 | Rewrite title + description on the top-5 impression pages to lead with a real fare and a trust trigger | `/tariff` at 1.9% CTR from 16,719 impressions | Aggregators lead with price and 'starting from' | CTR +0.4–1.0pp on the biggest funnel | Low | P0 |
| F2 | Add an answer-first block to `/tariff`, `/` and `/airport-transfers` | Absent on all three | AAI answers the airport query directly | AI Overview eligibility on high-volume queries | Low | P0 |
| F3 | Hub → corridor internal links from `/tariff` and `/` into the corridor cluster | One-directional flow today | Aggregators interlink route pages densely | Position gain on 20+ corridor pages | Low | P0 |
| F4 | Resolve every duplicate title/description group | 0 title groups, 0 description groups | n/a | Per-page distinctiveness, fewer cannibalised queries | Low | P0 |
| F5 | Extend Speakable + DefinedTermSet from v3.1 routes to the airport and service hubs | v3.1 routes only | No competitor ships either | Voice + AI retrieval | Low | P1 |
| F6 | Publish the three 'nobody covers' datasets (congestion windows, terminal transfer timing, cab vs train cost) | Not published | No competitor has this | Information gain → citation | Low | P1 |
| F7 | Cite the shared evidence register on legacy pages | 43 facts available, used by v3.1 pages only | No competitor cites sources | E-E-A-T + hallucination resistance | Low | P1 |
| F8 | GBP diff against the website source of truth (see 07) | Unverified | Aggregators have no GBP for these corridors | Local pack + near-me demand | Low | P0 |
| F9 | Forward↔reverse cross-links with descriptive anchors | Inconsistent | n/a | Cluster coherence, duplicate-risk reduction | Low | P1 |
| F10 | Add review stars where AggregateRating is legitimately scoped | 24/24 audited pages carry it | Aggregators show stars in SERP | CTR on commercial queries | Medium — must stay policy-compliant | P2 |
