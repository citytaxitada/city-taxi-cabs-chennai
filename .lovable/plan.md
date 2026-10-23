# Final Review and Publish — Sri City Corrections

## 1. Scope review (read-only, no build)
- Run a read-only diff of the working tree against the last pre-correction state.
- Confirm the changed-file list matches exactly these seven files:
  - scripts/vite-plugin-prerender.mjs (hub H1 only)
  - src/pages/SriCity.tsx (H1 + one link)
  - src/pages/SriCityCorporateCab.tsx (two links)
  - src/data/sriCityHero.ts (one link)
  - src/data/routeComparisons.ts (one link)
  - src/data/reverseRouteContent.ts (SUV 5,500 to 4,500, Tempo 11,500 to 10,500 and matching summary/FAQ copy)
  - src/data/blogPosts.ts (three Tempo 6,500 to 10,500)
- Confirm no title, description, canonical, URL, pricing-engine, backend, settings or Gummidipoondi change appears in the diff.

## 2. Generated dashboard file
- Check whether audits/engineering-governance-dashboard.md differs from its prior saved version.
- If it changed, restore only that file's previous contents; the seven fixes are untouched.

## 3. Stop conditions
- Any unexpected file, any change outside the approved edits, or any title/description/canonical drift: stop and report, no publish.

## 4. Publish
- Check security scan results first and report open critical findings (including lov_finding_61663bf5619e2a6a) without blocking unless the publish tool does.
- Request publish to cabschennai.in. Note: publishing builds from the current saved project; there is no way to publish a previous build artifact, so Lovable's publish step runs its own build.

## 5. Post-publish verification
- After about a minute, fetch https://cabschennai.in/sri-city once and confirm the H1 reads "Sri City Taxi Service — SEZ & Tada Local Cabs".
- Confirm the corrected links point to /chennai-to-sricity-taxi and that page returns 200 with its approved title.
- Confirm /sricity-to-chennai-taxi shows SUV ₹4,500 and Tempo ₹10,500.
- Report what was verified live and anything not yet propagated.
