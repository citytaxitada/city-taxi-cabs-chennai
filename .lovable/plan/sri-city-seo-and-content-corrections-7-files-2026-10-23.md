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
  
  
APPROVED BUILD — Sri City SEO & Content Corrections
  **Project:** `chat-web-build`  
  **Project ID:** `42be2589-b1cf-457f-b9c3-bf87114879fd`  
  **Production domain:** `https://cabschennai.in`
  Implement the verified Sri City corrections below in one focused pass.
  ## 1. Modify only these seven existing files
  1. `scripts/vite-plugin-prerender.mjs`
  2. `src/pages/SriCity.tsx`
  3. `src/pages/SriCityCorporateCab.tsx`
  4. `src/data/sriCityHero.ts`
  5. `src/data/routeComparisons.ts`
  6. `src/data/reverseRouteContent.ts`
  7. `src/data/blogPosts.ts`
  Do not modify any additional files without stopping and reporting the technical reason first.
  ## 2. Apply the exact corrections
  **A. Align the** `/sri-city` **H1**
  In both `src/pages/SriCity.tsx` and the corresponding `STATIC_PAGE_META['/sri-city'].h1` entry in `scripts/vite-plugin-prerender.mjs`, set the heading to:
  `Sri City Taxi Service — SEZ & Tada Local Cabs`
  The React H1 must remain plain text so that the visible heading matches the prerendered H1 exactly.
  **B. Correct all five invalid internal links**
  Replace `/chennai-to-sri-city-taxi` with the existing canonical route `/chennai-to-sricity-taxi` at these locations:
  - `src/pages/SriCity.tsx`
  - `src/pages/SriCityCorporateCab.tsx` — both occurrences
  - `src/data/sriCityHero.ts`
  - `src/data/routeComparisons.ts`
  Do not rename routes, introduce redirects or change canonical URLs.
  **C. Correct Sri City return-route fares**
  In `src/data/reverseRouteContent.ts`, update only the identified Sri City return-route claims:
  - `suvFare: '5,500'` → `suvFare: '4,500'`
  - `maxiCabFare: '11,500'` → `maxiCabFare: '10,500'`
  - The summary's SUV fare from ₹5,500 to ₹4,500.
  - The summary's Tempo Traveller fare from ₹11,500 to ₹10,500.
  - The night-surcharge FAQ's SUV fare from ₹5,500 to ₹4,500.
  Verify these replacements are confined to the `sricity-to-chennai-taxi` entry. Do not globally replace legitimate ₹5,500 Crysta fares or ₹11,500 fares belonging to a separately approved Kilambakkam route.
  **D. Correct Sri City Tempo Traveller blog fares**
  In `src/data/blogPosts.ts`, within `chennai-to-sri-city-cab-guide-krea-university`, change all three identified Tempo Traveller fare claims from ₹6,500 to ₹10,500.
  Check the article content and FAQ, including the MAA and MGR Central references. Preserve every unrelated article, route, fare and factual claim.
  ## 3. Strict exclusions
  Do not change:
  - The 11 previously approved Sri City titles or meta descriptions.
  - Any Gummidipoondi pages.
  - Canonical pricing engines, pinned fares or fare calculation logic.
  - Booking submission, database procedures, migrations or backend configuration.
  - Razorpay, payment verification, security functions, MCP, WhatsApp or email integrations.
  - Route paths, canonical URLs, redirects, sitemap, robots.txt or indexing directives.
  - Dependencies, build configuration or unrelated projects.
  ## 4. Verification sequence
  Before editing, capture the current values of the 11 Sri City titles and meta descriptions for comparison.
  After editing:
  1. Confirm that only the seven authorized source files changed.
  2. Confirm the five invalid link references are removed from `src/` and `scripts/`.
  3. Confirm the targeted return-route and blog fare claims match their verified canonical values.
  4. Confirm the 11 previously approved Sri City titles and descriptions remain unchanged.
  5. Run `node scripts/audit-p0-truth-sync.mjs`.
  6. Run the production build once.
  7. Verify that `dist/sri-city/index.html` contains the correct H1 and that the prerendered H1 matches the React source.
  8. Inspect the final diff for unintended edits.
  If the build or truth-sync check fails, report the exact error and stop. Do not start unrelated fixes or additional build cycles.
  ## 5. Final report and publishing boundary
  Report the exact changed-file list, fare corrections, H1 and link verification, truth-sync result, and production build result.
  Do not publish or deploy automatically. Return the completed report for review before publication.