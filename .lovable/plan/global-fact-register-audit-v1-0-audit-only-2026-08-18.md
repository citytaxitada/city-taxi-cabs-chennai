# Global Fact Register Audit v1.0 (Audit Only)

Establish a single evidence-based source of truth for every factual claim made by City Cabs Chennai across code, content, metadata, schema and generated output. No production source file is modified.

## What gets built

A new audit-only script `scripts/audit-fact-register.mjs` plus a report folder `audits/fact-register-v1.0/`. Nothing under `src/`, `public/`, `index.html` or `supabase/` is touched.

## Scope of the scan

- `index.html`, `public/**` (including `llms.txt`, `offline.html`, `sitemap*`, manifest)
- `src/**` — pages, components, `src/data/**`, `src/config/**`, schema builders (`gbpLocalBusiness.ts`, `fleetSchemas.ts`, `ratingConfig.ts`, `seoConfig.ts`)
- `scripts/vite-plugin-prerender.mjs` and its route metadata
- Generated `dist/**` (if a build already exists) for machine-readable JSON-LD, titles, meta and OG/Twitter tags — read-only, no new build required beyond an optional existing one

## Claim extraction

Deterministic pattern passes over every matched file:

1. Numeric/scale claims — `\d[\d,\.]*\s*(\+|lakh|crore|k\+)`, trips, rides, customers, branches, districts, destinations, fleet counts, years.
2. Identity claims — business name variants, phone numbers, emails, URLs, addresses, GBP/CID references.
3. Rating/review claims — rating values, review counts, `aggregateRating`, `Review` nodes.
4. History claims — "since", "founded", "years of experience".
5. Service claims — 24/7, flight tracking, meet & greet, one-way, round trip, rentals, corporate, pilgrimage.
6. Pricing claims — fares, minimum fare, per-km rates, toll/parking/permit/driver allowance/GST/night/waiting/cancellation, distances and durations, fare validity.
7. Fleet/driver claims — vehicle models, seat/luggage capacity, verification, training, GPS, safety.
8. Geographic claims — every locality, district, state and destination referenced by a page or data record.
9. Airport claims — MAA, terminal numbers, domestic/international allocation, pickup point, parking, waiting, airport charges.
10. Legal/compliance claims — GST wording variants (applicable vs registered vs charged vs rate), permits, insurance, licensing, "authorized"/"approved"/"official"/government affiliation.
11. Editorial/authority language — best, leading, No.1, largest, top-rated, award-winning, certified, trusted, most reliable.

Each hit is normalized, de-duplicated into a distinct claim, and every occurrence (file, line, component, route URL) is recorded against that claim.

## Classification rules

- Verified baseline seeded from the GBP facts supplied: name City Cabs Chennai, 4.8/5, 76 Google reviews, category Taxi service, website [https://cabschennai.in](https://cabschennai.in), head office #W 303, 20th St, C-Sector, Anna Nagar West Extension, Chennai, Tamil Nadu 600101.
- Evidence tiers 1–5 applied as specified; repetition across pages never counts as independent verification.
- Statuses: VERIFIED, PARTIALLY VERIFIED, UNVERIFIED, CONTRADICTED, AMBIGUOUS, OUTDATED, NON-FACTUAL/MARKETING, each with HIGH/MEDIUM/LOW confidence.
- Frozen claims (10,000+ verified trips, 1.8 lakh+ rides, since 2015, 50+ destinations, branch/fleet/corporate counts, GST and permit assertions, driver verification, 24/7, flight tracking, fixed fares, no hidden charges) are classified and flagged only — never edited or rephrased.
- The 2,450-review figure is added as a regression watch entry; no reintroduction.

## Deliverables in `audits/fact-register-v1.0/`


| File                            | Contents                                                                                                                                          |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fact-register.csv`             | One row per distinct claim with all 14 required columns                                                                                           |
| `fact-register.json`            | Machine-readable register with per-occurrence locations                                                                                           |
| `01-critical-conflicts.md`      | Report B — authoritative conflicts, unsupported major numbers, uncertain legal/compliance, possibly outdated airport info, entity inconsistencies |
| `02-verified-facts.md`          | Report C — facts safe to reuse sitewide                                                                                                           |
| `03-owner-input-required.md`    | Report D — claims only City Cabs can evidence, ranked; includes the top 20 list                                                                   |
| `04-remove-or-rewrite-later.md` | Report E — recommendations only, no edits                                                                                                         |
| `05-entity-consistency.md`      | Report F — name/address/phone/URL/rating/service-area consistency across site, schema, llms.txt, metadata, footer, Contact, About                 |
| `06-airport-facts.md`           | Report G — MAA/terminal/pickup/charges statements flagged for authoritative verification                                                          |
| `07-numerical-inventory.csv`    | Report H — every numeric claim with meaning, unit, period, source, volatility, display recommendation                                             |
| `08-geographic-claims.csv`      | Location, type, state, service type, source page, currently supported?, evidence, status                                                          |
| `09-customer-evidence.md`       | Section 7 mapping of customer-derived claims to A/B/C/D support classes against the 76-review GBP topic clusters                                  |
| `00-final-report.md`            | Section 16 totals, highest-risk claims, pages with the densest unsupported claims, top-20 owner verification queue                                |


## Guardrails

- Audit-only: no source, schema, metadata, URL, migration or content change.
- The script is additive and never invoked by the build or dev server.
- Where evidence is absent, the claim is recorded as UNVERIFIED — no estimated substitute value is proposed.  
  
After audit i would need...  
`00-final-report.md`  
`01-critical-conflicts.md`  
`02-verified-facts.md`  
`03-owner-input-required.md`  
`05-entity-consistency.md`  
`06-airport-facts.md`  
`09-customer-evidence.md`  
  
and the two CSVs if available.