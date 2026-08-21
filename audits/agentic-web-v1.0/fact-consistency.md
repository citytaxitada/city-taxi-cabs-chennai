# Fare & Fact Consistency — Five Named Routes

**No value was changed.** All rows are observations from live production or repository source.

## 1. The structural problem: there are two fare systems, not one

`src/lib/pricing.ts` declares itself the SINGLE SOURCE OF TRUTH and is used by the booking
engine, the quotation modal, `src/data/fareDestinations.ts` and the MCP tool
`compare_vehicle_options`.

`src/data/allRoutes.ts` holds **hardcoded fare bands and hardcoded distances** that are not
derived from `pricing.ts`. The MCP tools `get_route_fare`, `list_routes` and `search_routes` all
read `allRoutes.ts`.

Consequence — Chennai → Pondicherry:

| Field | `pricing.ts` chain (booking engine, route page) | `allRoutes.ts` chain (MCP) |
|---|---|---|
| Distance | 160 km | 150 km |
| Sedan | ₹3,000 (single published figure, in the page `<title>`) | ₹3,000–₹3,500 (band) |
| SUV | ₹4,500 | ₹4,500–₹4,800 |
| Tempo/Maxi | ₹6,400 band on page | ₹11,600–₹12,000 |

Both are "correct" inside their own system. Together they mean an agent can obtain two different
distances and two different fare shapes for the same trip from the same business on the same day.

## 2. Route-by-route comparison

Legend: PAGE = live route page HTML · MCP = live `get_route_fare` · LLMS = `public/llms.txt` ·
ENGINE = `pricing.ts`-derived.

### Chennai → Pondicherry
| Source | Distance | Sedan | SUV | Notes |
|---|---|---|---|---|
| PAGE `/chennai-to-pondicherry-taxi` | 160 km · 3 hrs | ₹3,000 (12 occurrences) | ₹4,500 | one stray ₹3,200 also present in body copy |
| MCP | 150 km · 3 hours | ₹3,000–₹3,500 | ₹4,500–₹4,800 | maxi ₹11,600–₹12,000 |
| LLMS line 31 | 150 km | "sedan from ₹3,200" | — | conflicts with the page title ₹3,000 |
| LLMS line 32 | — | ₹3,200 one-way | ₹4,500 | "all-inclusive" |
| ENGINE | 160 km | derived | derived | title figure matches |
**Conflicts: distance (150 vs 160), sedan headline (₹3,000 vs ₹3,200), band vs point price.**

### Chennai → Gummidipoondi
| Source | Distance | Sedan | SUV |
|---|---|---|---|
| PAGE `/chennai-to-gummidipoondi-taxi` | — | ₹1,800 (3×) | ₹2,800 (3×), ₹3,200 (2×) also present |
| MCP | 60 km · 1.5 h | ₹1,800–₹2,200 | ₹2,800–₹3,500 |
**Consistent at the low end; the page mixes ₹2,800 and ₹3,200 without an explicit vehicle label in the crawled text — needs a human read, not an automated fix.**

### Chennai Airport (MAA) → Sri City
| Source | Sedan | SUV | Notes |
|---|---|---|---|
| PAGE `/sri-city` body | ₹2,800 | ₹3,800 | "with toll included" |
| PAGE `/sri-city` FAQ JSON-LD | ₹2,800 | ₹3,800 | tempo ₹5,500 — **published as structured data**, so it is machine-read |
| PAGE `/sri-city` route list | ₹2,800 (80 km · 1 h 45) | — | |
| PAGE `/chennai-to-sricity-taxi` | ₹3,000 | ₹5,500 | Chennai city → Sri City (different origin) |
| MCP (Chennai → Sri City) | ₹3,000–₹3,500 | ₹5,500–₹6,500 | 100 km |
**A previous correction pass standardised the Sri City transfer at ₹3,000. `/sri-city` still
publishes ₹2,800 for the airport leg in visible copy AND in FAQ JSON-LD. Either the ₹2,800
airport-leg price is deliberately distinct from the ₹3,000 city leg — in which case nothing is
wrong and the two must be labelled unambiguously — or it is a survivor of the ₹2,800→₹3,000
sweep. This requires an owner decision. NOT changed here.**

### Chennai → Tirupati
| Source | Distance | Sedan | SUV |
|---|---|---|---|
| MCP | 135 km · 2.5 h | ₹3,500–₹4,200 | ₹6,700–₹7,900 |
| LLMS line 37 | 140 km · ~3 h | "darshan package from ₹4,500" | — |
**Conflicts: distance 135 vs 140 km; entry price ₹3,500 vs ₹4,500 (package vs transfer — the
distinction is not machine-readable anywhere).**

### Chennai → Nellore
| Source | Distance | Sedan | SUV |
|---|---|---|---|
| MCP | 180 km · 3.5 h | ₹4,000–₹4,500 | ₹6,500–₹7,600 |
| LLMS line 52 | 175 km | not stated | not stated |
**Conflict: distance 175 vs 180 km. llms.txt publishes no Nellore fare.**

## 3. Inclusion semantics

| Dimension | MCP | Route pages | llms.txt | Verdict |
|---|---|---|---|---|
| Driver bata | "base fare + driver bata" included | mostly stated | "all-inclusive" on some lines | inconsistent wording |
| Toll | explicitly **extra** | `/sri-city` says **included** for the airport leg | "all-inclusive" implies included | **direct contradiction** |
| Permit | extra | varies | unstated | inconsistent |
| Parking | extra | varies | unstated | inconsistent |
| GST | unstated (`get_fare_policy` returns NEEDS SOURCE) | unstated | unstated | **unknown across all channels** |
| Effective date | none | none | none | **no fare has an effective date anywhere** |
| Last verified | `businessFacts.lastVerified` = 2026-07-05, applied to *every* fare | none | none | one global date used as per-fare provenance |

## 4. Published vs estimated

MCP labels its output `published fare estimate` and returns ranges; route pages publish single
figures in titles and JSON-LD offers, which read as firm prices. There is **no field anywhere**
that distinguishes PUBLISHED from ESTIMATED. An agent cannot tell a quotable price from an
indication.

## 5. Fact-model capability assessment

Current register (`businessFacts.ts` + `contentFreshness.ts` + `provenance.ts`) supports:

| Field | Supported today | Where |
|---|---|---|
| `fact_id` | partial | `contentFreshness` ids like `data:businessFacts`; fares have none |
| `fact_type` | no | not modelled |
| `value` | yes | typed fields |
| `source` | yes | `SOURCES` in `provenance.ts` (typed: first_party / official_authority / …) |
| `source_url` | yes, nullable, never fabricated | `provenance.ts` |
| `valid_from` | **no** | no effective-date concept |
| `valid_until` | **no** | — |
| `last_verified` | yes, but only at module granularity | `businessFacts.lastVerified` |
| `status` | partial | `freshnessStatus`: verified / needs_review / source_unknown |
| `confidence` | yes | high / medium / low |

**Verdict: the provenance layer is genuinely good and unusually disciplined (NEEDS SOURCE instead
of invention is exactly right), but it operates at module granularity, not fact granularity. It
cannot today express "this specific fare, effective from this date, published (not estimated)".**
That is the single change that would most improve agent trust — and it is a data-model change, to
be decided in a later phase.
