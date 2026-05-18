# Sullurpeta URLs — SEO Audit & Publish Decision

## URLs in question

1. **NEW (built, pending publish):** `https://cabschennai.in/sullurupeta`
2. **EXISTING (live):** `https://cabschennai.in/chennai-to-sullurupeta-taxi`

Both serve over HTTPS 200 with HSTS — HTTPS coverage is fine.

## Will they clash / cannibalize?

**No — they target distinct search intents and are a textbook "location hub + route page" SEO pattern Google rewards.**


| Aspect          | `/sullurupeta` (NEW)                                                     | `/chennai-to-sullurupeta-taxi` (EXISTING)                    |
| --------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------ |
| Intent          | Destination / town hub (informational + local)                           | Route booking (transactional)                                |
| Primary keyword | "Sullurupeta cabs", "Sullurpet taxi near me", "cab in Sullurupeta"       | "Chennai to Sullurupeta taxi", "Chennai Sullurpet drop taxi" |
| H1              | "Sullurupeta Cab Service – Chennai Airport, Sri City & Outstation Taxi"  | "Chennai to Sullurupeta Taxi" (route template)               |
| Schema          | `Place` + `LocalBusiness` + `TaxiService` + `FAQPage` (12 Q&A)           | `TripAction` / route schema (DynamicRoutePage template)      |
| Canonical       | self → `/sullurupeta`                                                    | self → `/chennai-to-sullurupeta-taxi`                        |
| Audience        | People in/going to Sullurpet (Sri City workers, ISRO visitors, pilgrims) | People in Chennai booking a one-way ride                     |
| Sitemap         | `sitemap-pages.xml` (priority 0.7)                                       | `sitemap-routes.xml`                                         |


Self-referencing canonicals + different H1s + different primary keywords + different schema types = **Google indexes them as complementary, not duplicates.** Same pattern as `/airport-transfers` vs `/chennai-to-tirupati-taxi`, already live and indexed separately.

## SEO impact validation

- ✅ HTTPS on both
- ✅ Distinct canonicals (no rel=canonical pointing at each other)
- ✅ Distinct titles (≤60), distinct meta descriptions (≤160)
- ✅ Distinct primary keywords, no title overlap
- ✅ Both in correct sitemap files
- ✅ Pre-render wired (`scripts/vite-plugin-prerender.mjs` line 58) → `dist/sullurupeta.html` ships static HTML for crawlers
- ✅ `Place` schema (lat 13.6969 / lon 80.0186) only on hub page — no schema duplication
- ⚠️ **Minor gap:** the new `/sullurupeta` hub does **not** currently link to `/chennai-to-sullurupeta-taxi`, and vice-versa. Cross-linking strengthens the topical cluster and tells Google these are intentionally paired (not duplicates).

## Recommended change before publish (1 small edit)

**Edit `src/pages/Sullurupeta.tsx**` — inside the existing "Chennai Airport / outstation" content block, add a contextual anchor:

> "Booking a one-way Chennai → Sullurpet drop? See our dedicated [Chennai to Sullurupeta taxi route page](/chennai-to-sullurupeta-taxi) for fixed fares (₹3,200 sedan / ₹4,800 SUV) and the launch-day package."

Optionally, add a reverse link from the route page (`DynamicRoutePage` "Related" / "About destination" block) → "Learn about [Sullurupeta town, attractions & local cabs](/sullurupeta)". This is already partially handled by the template's RelatedRoutes section, so it's nice-to-have, not required.

## Decision

**Safe to publish.** The two URLs will rank for different queries and reinforce each other. Apply the 1-line cross-link edit above (≤2 min) for maximum topical authority, then publish to push:

- the new `/sullurupeta` route into the live React bundle
- the pre-rendered `dist/sullurupeta.html` to the edge
- the updated `sitemap-pages.xml` for GSC discovery

After publish: submit `https://cabschennai.in/sullurupeta` in GSC URL Inspection → Request Indexing.