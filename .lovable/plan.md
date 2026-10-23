# Sri City SEO and Content Corrections (7 files)

## Verified findings (read-only check)

**Fare sources**
- `src/data/clusterLegFacts.ts` (MAA / MGR Central / CMBT to Sri City): sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500, Tempo Traveller ₹10,500. The prerender intros for the airport pages say the same.
- `src/data/allRoutes.ts` `chennai-sricity`: SUV starts at ₹4,500 and Tempo at ₹10,500.
- Result: the corrections to SUV ₹4,500 and Tempo ₹10,500 are confirmed. (Kilambakkam to Sri City is ₹5,500 / ₹11,500, but that is a separate leg and is not used on the return-route page.)

**Return route `sricity-to-chennai-taxi` (reverseRouteContent.ts)**
- Line 222 `suvFare: '5,500'` should be `4,500`
- Line 223 `maxiCabFare: '11,500'` should be `10,500`
- Line 308 summary `SUV (flat) ₹5,500` should be `₹4,500`
- Line 309 summary `Tempo Traveller ₹11,500` should be `₹10,500`
- Extra finding, line 292 (night-surcharge FAQ): "sedan ₹3,000 / SUV ₹5,500" should say SUV ₹4,500. The audit missed this one, so it is included here.

**Blog `chennai-to-sri-city-cab-guide-krea-university` (blogPosts.ts)**
- There are **three** Tempo ₹6,500 mentions, not two: line 696 (MAA), line 697 (MGR Central) and line 758 (FAQ). All three change to ₹10,500.

**Links to the nonexistent `/chennai-to-sri-city-taxi` (5 confirmed)**
1. `src/data/sriCityHero.ts:20` `linkHref`
2. `src/data/routeComparisons.ts:67` `slug`
3. `src/pages/SriCityCorporateCab.tsx:263`
4. `src/pages/SriCityCorporateCab.tsx:332`
5. `src/pages/SriCity.tsx:907`
All five will point to `/chennai-to-sricity-taxi`.

**/sri-city H1 mismatch (confirmed)**
- React (`SriCity.tsx:380-382`): "Cabs in Sri City & Tada — Chennai ↔ Sri City Taxi"
- Prerender (`vite-plugin-prerender.mjs:234`): "Chennai to Sri City Taxi — Distance, Fare & Cab Service"
- Both change to: **Sri City Taxi Service — SEZ & Tada Local Cabs**. The React H1 stays plain text, with no highlighted span, so the text matches the prerender exactly.

## Changes (only these 7 files)
1. `scripts/vite-plugin-prerender.mjs`: change the `/sri-city` h1 only.
2. `src/pages/SriCity.tsx`: change the H1 and the link at line 907.
3. `src/pages/SriCityCorporateCab.tsx`: change the 2 links.
4. `src/data/sriCityHero.ts`: change `linkHref`.
5. `src/data/routeComparisons.ts`: change the slug.
6. `src/data/reverseRouteContent.ts`: change the 5 fare strings listed above.
7. `src/data/blogPosts.ts`: change the 3 Tempo strings.

No changes to the 11 approved titles and descriptions, canonicals, URLs, Gummidipoondi pages, pricing engine, booking, backend, sitemap or robots.txt.

## Verification
- Before and after: check that the 11 Sri City titles and descriptions are unchanged.
- `rg` should find 0 remaining `/chennai-to-sri-city-taxi` references in src/scripts, and no ₹5,500 SUV or ₹11,500/₹6,500 Tempo on the Sri City return or blog pages.
- Run `node scripts/audit-p0-truth-sync.mjs`, then run the production build once. Confirm in the built `dist/sri-city/index.html` that the H1 and metadata match the React source.
- Report the changed files and results. No publish.
