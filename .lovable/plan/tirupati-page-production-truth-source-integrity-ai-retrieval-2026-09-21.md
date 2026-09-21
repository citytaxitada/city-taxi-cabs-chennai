# Tirupati Page — Production Truth, Source Integrity & AI Retrieval Readiness Audit

Read-only audit of the upgraded Chennai → Tirupati page and every layer feeding it.
No new pages, no redesign, no changes to pricing, booking, URLs, canonicals, robots,
hreflang, sitemap, analytics, MCP or performance architecture.

Code changes happen **only** if the audit proves a contradiction or an unprotected
retired claim — and then only the smallest safe fix.

## One thing found up front

The task refers to **19 Sep 2026 first-hand field observations** (covered queue, fans,
drinking water, toilets, Annaprasadam signage, LED expected-darshan-time display,
announcements, TTD free buses, APSRTC signage). No such observation layer exists in the
project — the Tirupati data carries only the 18 Sep 2026 official TTD verification.

So section 3 of the audit will verify the absence and report it, rather than audit
wording that isn't there. If those observations should be published, that is a separate
authorized change: a dated, clearly-labelled observation record, never a permanent rule.

## What gets checked

1. **Canonical fact set** — every customer-visible Tirupati number and rule traced back
  to a single authority: 140 km route distance, the four darshan types, token-issue
   locations, the official TTD booking destination, Alipiri / Srivari Mettu, temple
   schedule, nearby temples and hill places. Any fact hardcoded independently in a
   second place is a finding.
2. **Source and date integrity** — each TTD claim points at an official TTD source;
  City Cabs transport statements are visibly separated from TTD statements; no wording
   implies endorsement, authorization or partnership with TTD or APSRTC.
3. **Field-evidence safety** — confirm no dated observation is written as a permanent
  rule, and confirm official-verification and observation dates are not conflated.
4. **Search / AI consistency** — trace Tirupati facts across the route page, route
  content, FAQ, HowTo, JSON-LD, AI/GEO content, llms.txt, prerendered HTML, metadata
   and related-route components, hunting the retired claims: old booking address,
   "60 days ahead", VIP darshan arrangement, "drop at Tirumala bus stand", old
   distances, contradictory token locations or darshan types, permanent waiting-time
   claims.
5. **Structured data parity** — WebPage, Service, BreadcrumbList, FAQPage, HowTo and
  any Offer must state nothing the visible page doesn't. No schema added for SEO.
6. **Prerender / hydration parity** — the pre-built text Google reads, the live page,
  the metadata and the JSON-LD must carry the same facts; prove 140 km is consistent
   and no retired claim survives in pre-built content.
7. **Crawlability** — canonical, robots, sitemap inclusion, internal links, HTTPS,
  hreflang, no accidental noindex or query-URL duplication. Report only; no edits.
8. **AI retrieval readiness** — does the page answer, explicitly and with attribution:
  Chennai→Tirupati taxi, distance, Chennai→Tirumala taxi, darshan from Chennai, Sarva
   Darshan, one-day trip, Tirumala transport, railway-station connectivity. No keyword
   sections, no new pages.
9. **Entity boundary** — City Cabs transports, TTD runs darshan, APSRTC runs its buses;
  confirm the page keeps the three separate and implies no endorsement.
10. **Regression guards** — review the existing TTD check and confirm it permanently
  blocks each retired claim, the old distance, missing source/date, and stale
    verification. Any gap is closed by extending that existing check, not by adding a
    second audit system.

## Deliverable

A concise report with one result per section, and for every issue: the exact file, the
exact conflicting statement, a P0/P1/P2 severity, and the smallest safe fix. If
everything holds, the report says PASS and nothing in the project changes.

## Technical notes

Sources of truth inspected: `src/data/ttdKnowledge.ts`, `src/data/destinationKnowledge.ts`,
`src/pages/ChennaiToTirupatiCab.tsx`, `src/components/destination/TirupatiPilgrimBlock.tsx`,
`src/pages/routes/RoutePageTemplate.tsx`, `scripts/vite-plugin-prerender.mjs`,
`public/llms.txt`, `public/robots.txt`, the sitemaps, `src/lib/schemaSerializer.ts`,
`src/config/seoConfig.ts`, blog and fare surfaces mentioning Tirupati.

Verification runs: `scripts/audit-ttd-facts.mjs`, `scripts/audit-all.mjs`, the test
suite, typecheck and a production build for prerender parity, plus a rendered-page
inspection of the live Tirupati route for hydrated-DOM and JSON-LD comparison.

Audit output is written to `audits/tirupati-truth-integrity-v1.0/`. Guard changes, if
any, extend `scripts/audit-ttd-facts.mjs` only.  
  
ADDITIONAL REGRESSION REQUIREMENT The existing TTD guard must distinguish between: A. OFFICIAL_TTD_FACT B. CITY_CABS_TRANSPORT_FACT C. FIRST_HAND_FIELD_OBSERVATION A first-hand observation must never be treated as an official TTD policy unless it also has an official TTD source. If a field-observation layer is added later, the guard must require: - observation date - clear observation attribution - no implication of TTD endorsement of City Cabs - no conversion of a dated observation into a permanent operational rule