# Final Scope Verification and Publish — Sri City SEO Corrections

## 1. Scope verification (read-only, no build)
- Read-only diff of the working tree against the last pre-correction state.
- Changed source files must be exactly these seven:
  - scripts/vite-plugin-prerender.mjs — /sri-city H1 only
  - src/pages/SriCity.tsx — H1 + one internal link
  - src/pages/SriCityCorporateCab.tsx — two internal links
  - src/data/sriCityHero.ts — one internal link
  - src/data/routeComparisons.ts — one route slug
  - src/data/reverseRouteContent.ts — Sri City return-route fare text corrections (SUV 4,500, Tempo 10,500)
  - src/data/blogPosts.ts — three Tempo 6,500 to 10,500 corrections
- Confirm no titles, meta descriptions, canonicals, pricing logic, Gummidipoondi pages, backend functions, database, payment config or other files changed.

## 2. Governance report
- Check whether audits/engineering-governance-dashboard.md changed in the last build.
- Unchanged: leave it. Changed as a generated artifact with a reliable prior version: restore only that file. Prior version not reliably known: stop and report, no guessing.

## 3. Stop conditions
- Any unexpected file, unauthorized edit, title/description/canonical drift: stop, no publish, report the exact discrepancy.
- No production build rerun.

## 4. Security findings
- Read current scan results; report open critical findings (including lov_finding_61663bf5619e2a6a) accurately. No remediation. Not a blocker unless the publish tool blocks.

## 5. Publish
- Only if steps 1–3 pass: publish the current saved project to cabschennai.in (this runs its own build). On failure, report the exact error and stop.

## 6. Post-publish verification (one fetch each)
- /sri-city: H1 "Sri City Taxi Service — SEZ & Tada Local Cabs"; links point to /chennai-to-sricity-taxi, none to /chennai-to-sri-city-taxi.
- /chennai-to-sricity-taxi: HTTP 200, approved title present.
- /sricity-to-chennai-taxi: SUV ₹4,500 and Tempo ₹10,500 in corrected spots.
- Canonicals unchanged on all three.
- Anything not yet propagated is reported as such.

## 7. Final report
Changed-file list, governance report status, scope result, open security findings, publish result, live verification results, any pending items.
