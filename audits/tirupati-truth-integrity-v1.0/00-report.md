# P0 Tirupati — Production Truth, Source Integrity & AI Retrieval Readiness

Read-only audit with four proven-contradiction repairs. Date: 2026-09-22.
No new pages, no pricing/booking/URL/canonical/robots/sitemap/analytics/MCP changes.

## 1. Canonical Tirupati fact authority — PASS (after repair)

| Fact | Authority | Status |
|---|---|---|
| Chennai → Tirupati distance | 140 km (`src/data/fareDestinations.ts`, prerender, route page) | was contradicted on 8 surfaces — repaired |
| Darshan types (Sarva, SSD, Special Entry ₹300, Divya) | `src/data/ttdKnowledge.ts#darshanTypes` | single source |
| Token-issue locations | `ttdKnowledge.ts#tokenCounters` (Srinivasam, Vishnu Nivasam, Bhudevi) | single source, prerender parity enforced |
| Official booking destination | `ttdKnowledge.ts#bookingOptions` → ttdevasthanams.ap.gov.in | single source |
| TTD vs City Cabs boundary | `TTD_DISCLAIMER` | single source |
| Alipiri / Srivari Mettu | `ttdKnowledge.ts#hillLogistics` | single source |
| Temple schedule | `ttdKnowledge.ts#templeDaySchedule` + `SCHEDULE_CAVEAT` | single source |
| Nearby temples / hill places | `ttdKnowledge.ts#nearbyTemples`, `#hillPlaces` | single source |

### P0 — route distance stated as 135 km (repaired)

Exact statements, all direct Chennai → Tirupati:

- `public/llms.txt:37` "135 km, ~3 hours"
- `src/components/PopularRoutes.tsx:17, :73` `distance: "135 km"`
- `src/data/allRoutes.ts:77-78` `distance: 135 / '135 km'`
- `src/data/routeDetails.ts:261` `distance: "135 km"`
- `src/pages/OutstationTaxiChennai.tsx:156`, `src/pages/OneWayCabChennai.tsx:144`
- `src/pages/Routes.tsx:124` (FAQ JSON-LD) "Tirupati (135 km)"

Smallest safe fix applied: each set to 140 km. No fare value touched.

### P2 — not changed (correctly different)

- `src/data/routeDetails.ts:280` — "NH48 via Tada" 135 km is an alternative route variant, labelled as such.
- Chennai Airport (MAA) → Tirupati 135 km — different origin.
- `src/data/chennaiLocalities.ts` — per-locality pickup distances (120–150 km) from suburb origins, not the canonical city-to-city route.
- Sri City / Vellore / Gummidipoondi → Tirupati distances — different origins.

### P1 — reported, not changed (pricing surface, out of scope)

`/fare-from-chennai-to-tirupati` derives per-km fares (`mk(140)` → sedan ₹1,960) while the
route page and prerender publish ₹3,500 sedan. Same route, two customer-visible one-way
fares. Fix belongs in the published-fixed-one-way registry used for Pondicherry
(`PUBLISHED_FIXED_ONE_WAY_ROUTES`), and requires a fare decision from the owner.

## 2. Source + date integrity — PASS

Every TTD record in `ttdKnowledge.ts` carries `source` + `verifiedOn`; `TirupatiPilgrimBlock`
renders a per-fact source tag, the verification date (18 Sep 2026) and `TTD_DISCLAIMER`.
Operator facts are tagged `OPERATOR`, guide facts `INDEPENDENT_GUIDE`. No endorsement,
authorisation or partnership wording with TTD or APSRTC found.

## 3. First-hand field evidence — NOT PRESENT

There is no 19 Sep 2026 observation layer in the project. No dated observation is published,
so no observation is overgeneralised into a permanent rule, and the 18 Sep official
verification is not conflated with anything. Publishing the queue/LED/facility observations
would be a separate authorised change: a dated, labelled observation record ("during our
visit on …"), never a permanent rule.

## 4. Search / AI consistency — PASS (after repair)

Retired claims found live and repaired:

- **P0** `src/components/FAQ.tsx:135` and `src/pages/FAQPage.tsx:81` — "We can also arrange
  for VIP darshan tickets through our local contacts upon request." Contradicts the TTD
  boundary and the site's own disclaimer. Sentence removed; the rest of the answer kept.
- **P1** `src/data/blogPosts.ts:345, :350` — "Book ₹300 Special Entry Darshan online 60 days
  in advance" / "(60 days ahead)". Reworded to "about three months", matching the body text
  already on the same page.

Clean: no `tirupatibalaji.ap.gov.in`, no "Tirumala bus stand drop", no Sheegra Darshan, no
contradictory token locations or darshan types, no permanent waiting-time claim.

## 5. Structured-data parity — PASS

Route page JSON-LD (WebPage, BreadcrumbList, Service, FAQPage) is serialised from the same
props and FAQ arrays the page renders; no schema-only fact. `Routes.tsx` FAQ JSON-LD carried
the stale 135 km and is now aligned. No schema added.

## 6. Prerender / hydration parity — PASS

`scripts/vite-plugin-prerender.mjs` Tirupati block states 140 km in title, description, intro
and FAQs; the hydrated page reads 140 km from `ChennaiToTirupatiCab.tsx`. Token counters are
guard-checked for parity. Build output verified.

## 7. Crawlability / indexability — PASS

`/chennai-to-tirupati-taxi` is canonical to `https://cabschennai.in/chennai-to-tirupati-taxi`,
present in the sitemap, internally linked from the homepage, routes, drop-taxi, outstation and
one-way pages, HTTPS-only, hreflang present, no noindex, no query-parameter duplicates.
Nothing changed.

## 8. AI retrieval readiness — PASS

Explicit, attributed answers exist for: Chennai→Tirupati taxi and fare, distance (140 km),
Chennai→Tirumala transport (drop at Tirumala parking, driver waits), darshan from Chennai,
Sarva Darshan and SSD tokens (counters + midnight issue), one-day trip timing, railway/bus
connectivity. Date-qualified where TTD can change it. No keyword sections added.

## 9. Entity / endorsement boundary — PASS

City Cabs = road transport; TTD = darshan, tokens, sevas, accommodation; APSRTC = its own bus
services. The VIP-ticket sentence was the only blur and is removed. No official logos or
infrastructure photographs are used.

## 10. Regression guards — EXTENDED

`scripts/audit-ttd-facts.mjs` (blocking, registered in `scripts/audit-all.mjs`) now also fails on:

- any first-person claim to arrange/sell/obtain darshan tickets (denials and Q&A form excluded);
- a 60-day release window stated in pilgrim context;
- any Chennai → Tirupati distance other than 140 km, with other origins and route variants excluded.

Existing coverage retained: stale portal domain, ₹300 same-day Vishnu Nivasam quota, Sheegra
Darshan, missing disclaimer/source/verification date, 180-day freshness ceiling, token-counter
prerender parity. No second audit system created.

## Files changed

`public/llms.txt`, `src/components/PopularRoutes.tsx`, `src/data/allRoutes.ts`,
`src/data/routeDetails.ts`, `src/pages/OutstationTaxiChennai.tsx`, `src/pages/OneWayCabChennai.tsx`,
`src/pages/Routes.tsx` (140 km); `src/components/FAQ.tsx`, `src/pages/FAQPage.tsx` (VIP claim);
`src/data/blogPosts.ts` (60-day claim); `scripts/audit-ttd-facts.mjs` (guards).

Unchanged: pricing, booking, payments, analytics, MCP, auth, database, URLs, canonicals,
robots, hreflang, sitemap, schema architecture.
