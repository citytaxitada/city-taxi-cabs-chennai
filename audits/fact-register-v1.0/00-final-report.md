# Global Fact Register Audit v1.0 — Final Report

Generated 2026-08-18 · audit-only, no production source modified.

**Scope scanned:** 233 source files (`src/`, `public/`, `index.html`, prerender plugin) + 1024 generated `dist/` HTML pages. 86,676 raw claim occurrences reduced to 1594 distinct claims.

## 1. Totals

| Metric | Count |
| --- | --- |
| Total distinct factual claims | 1594 |
| Total numerical claims | 611 |
| VERIFIED | 651 |
| PARTIALLY VERIFIED | 557 |
| UNVERIFIED | 88 |
| CONTRADICTED | 0 |
| AMBIGUOUS | 273 |
| OUTDATED | 0 |
| MARKETING / NON-FACTUAL | 25 |
| Geographic coverage claims | 125 |
| Airport claims flagged | 72 |

**This audit does NOT conclude that all facts are verified.** 361 claims lack sufficient evidence today.

## 2. Highest-risk claims

1. **LG-013** `GST and driver bata` — Legal/Compliance / AMBIGUOUS · 73 occurrence(s)
2. **LG-038** `GST invoice` — Legal/Compliance / AMBIGUOUS · 40 occurrence(s)
3. **LG-116** `GST invoices` — Legal/Compliance / AMBIGUOUS · 118 occurrence(s)
4. **LG-163** `GST tax invoice issued automatically after every completed trip` — Legal/Compliance / AMBIGUOUS · 490 occurrence(s)
5. **LG-223** `state permit` — Legal/Compliance / UNVERIFIED · 156 occurrence(s)
6. **LG-007** `GST` — Legal/Compliance / AMBIGUOUS · 18 occurrence(s)
7. **LG-048** `GST invoice · GPS tracked · verified drivers` — Legal/Compliance / AMBIGUOUS · 10 occurrence(s)
8. **LG-097** `GST invoice, 24/7 dispatch` — Legal/Compliance / AMBIGUOUS · 10 occurrence(s)
9. **LG-099** `GST invoice, dedicated drivers, IT-park pickups` — Legal/Compliance / AMBIGUOUS · 9 occurrence(s)
10. **LG-025** `GST billed monthly` — Legal/Compliance / AMBIGUOUS · 8 occurrence(s)
11. **LG-030** `GST billing, female-safe protocol` — Legal/Compliance / AMBIGUOUS · 8 occurrence(s)
12. **LG-101** `GST invoice, fixed slab fares, verified drivers` — Legal/Compliance / AMBIGUOUS · 8 occurrence(s)
13. **LG-103** `GST invoice, on-time SLA` — Legal/Compliance / AMBIGUOUS · 8 occurrence(s)
14. **LG-128** `GST invoicing` — Legal/Compliance / AMBIGUOUS · 8 occurrence(s)
15. **LG-141** `GST invoicing, employee shift transport &amp; airport transfers` — Legal/Compliance / AMBIGUOUS · 8 occurrence(s)

## 3. Pages with the highest concentration of unsupported claims

| File | Unsupported / ambiguous distinct claims |
| --- | --- |
| `src/data/reverseRouteContent.ts` | 64 |
| `src/data/blogPosts.ts` | 44 |
| `scripts/vite-plugin-prerender.mjs` | 43 |
| `src/data/sriCityHubPages.ts` | 29 |
| `src/components/FAQ.tsx` | 23 |
| `src/pages/ChennaiToPondicherryTaxi.tsx` | 18 |
| `src/pages/SriCityCorporateCab.tsx` | 18 |
| `src/pages/Contact.tsx` | 17 |
| `src/data/routeContent.ts` | 16 |
| `src/pages/ChennaiAirportDropTaxi.tsx` | 15 |
| `src/data/destinationKnowledge.ts` | 14 |
| `src/pages/ChennaiToTrichyLanding.tsx` | 13 |
| `src/pages/SriCity.tsx` | 12 |
| `src/config/seoConfig.ts` | 12 |
| `src/components/Services.tsx` | 12 |
| `src/pages/BookReliableCab.tsx` | 12 |
| `src/pages/CorporateCabChennai.tsx` | 12 |
| `src/pages/AirportTransfers.tsx` | 12 |
| `src/data/localityKnowledge.ts` | 11 |
| `src/data/pondyAiStacks.ts` | 10 |

## 4. The 20 claims requiring owner verification first

1. LG-013 — `GST and driver bata` (Legal/Compliance)
2. LG-038 — `GST invoice` (Legal/Compliance)
3. LG-116 — `GST invoices` (Legal/Compliance)
4. LG-163 — `GST tax invoice issued automatically after every completed trip` (Legal/Compliance)
5. LG-223 — `state permit` (Legal/Compliance)
6. LG-007 — `GST` (Legal/Compliance)
7. LG-048 — `GST invoice · GPS tracked · verified drivers` (Legal/Compliance)
8. LG-097 — `GST invoice, 24/7 dispatch` (Legal/Compliance)
9. LG-099 — `GST invoice, dedicated drivers, IT-park pickups` (Legal/Compliance)
10. LG-025 — `GST billed monthly` (Legal/Compliance)
11. LG-030 — `GST billing, female-safe protocol` (Legal/Compliance)
12. LG-101 — `GST invoice, fixed slab fares, verified drivers` (Legal/Compliance)
13. LG-103 — `GST invoice, on-time SLA` (Legal/Compliance)
14. LG-128 — `GST invoicing` (Legal/Compliance)
15. LG-141 — `GST invoicing, employee shift transport &amp; airport transfers` (Legal/Compliance)
16. LG-200 — `GST, driver bata and terminal parking` (Legal/Compliance)
17. LG-045 — `GST invoice · 4` (Legal/Compliance)
18. LG-088 — `GST invoice on request` (Legal/Compliance)
19. LG-182 — `gst-invoice',` (Legal/Compliance)
20. LG-191 — `GST-Road suburb` (Legal/Compliance)

## 5. Deliverables

- `audits/fact-register-v1.0/fact-register.csv`
- `audits/fact-register-v1.0/fact-register.json`
- `audits/fact-register-v1.0/07-numerical-inventory.csv`
- `audits/fact-register-v1.0/08-geographic-claims.csv`
- `audits/fact-register-v1.0/01-critical-conflicts.md`
- `audits/fact-register-v1.0/02-verified-facts.md`
- `audits/fact-register-v1.0/03-owner-input-required.md`
- `audits/fact-register-v1.0/04-remove-or-rewrite-later.md`
- `audits/fact-register-v1.0/05-entity-consistency.md`
- `audits/fact-register-v1.0/06-airport-facts.md`
- `audits/fact-register-v1.0/09-customer-evidence.md`
- `audits/fact-register-v1.0/00-final-report.md`

## 6. Guardrails observed

- No production source, schema, metadata, URL or migration was modified.
- No frozen claim (10,000+ trips, 1.8 lakh+ rides, since 2015, 50+ destinations, branch/fleet/corporate counts, GST/permit, driver verification, 24/7, flight tracking, fixed fares, no hidden charges) was edited — each is classified only.
- No estimated value was substituted for a missing one.
- The 2,450-review claim is tracked as a regression watch item and was not reintroduced.
