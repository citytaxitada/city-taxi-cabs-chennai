# Retired Tamil Nadu Slugs — Classification & Root-Cause Redirect Fix

## What the audit already shows

Verified in the current codebase before planning:

- `src/data/keepTnSlugs.ts` holds two lists: `KEEP_TN_SLUGS` (96 slugs, sitemap-listed and indexable) and `DROP_TN_SLUGS` (**256 slugs**) — this is the retired set.
- All 256 retired slugs are **taluk-level** (`district/taluk`). Zero retired districts, zero overlap with the keep list.
- Every retired taluk's parent district **is** in the keep list, so a taluk → parent-district redirect can never chain or loop.
- `src/pages/TNLocationPage.tsx` already client-side redirects retired slugs to their district via `isDroppedTnSlug` / `getDropRedirectTarget`. This works only after React mounts — the first crawler fetch still gets a 200 SPA shell (the soft-404 symptom).
- `scripts/vite-plugin-prerender.mjs` only prerenders sitemap URLs + kept TN slugs + localities. Retired slugs get no manifest entry and no HTML file, so they fall through to the generic shell.
- No retired taluk currently matches a dedicated `/chennai-to-<x>-taxi` route page (checked against `src/data/allRoutes.ts`), but the classifier below re-checks this properly rather than assuming.

## Approach

One shared rule, not 256 patches: the retired-slug family is already a declared data set, so the redirect is generated from that data at build time.

### 1. Classification pass (new script `scripts/audit-tn-retired-slugs.mjs`)

For each of the 256 retired slugs, resolve the best destination in priority order:

1. Exact dedicated page — outstation route page, reverse-route page (`<x>-to-chennai-taxi`), or Chennai locality page matching the taluk name → class 1, redirect to that page.
2. Parent district page (always exists and is kept) → class 1, redirect to `/tamil-nadu/<district>`.
3. Slug that is actually still valid/indexable (appears in a sitemap or the keep list) → class 3, **do not retire**, reported and left untouched.
4. Anything that resolves to neither a dedicated page nor a live district → class 2, gone (410-style: noindex + no redirect).

Ambiguous cases (fuzzy-only name match, multiple candidate targets) are **not** auto-redirected — they are reported as untouched for review.

Output: `audits/tn-retired-slug-map.csv` with slug, class, destination, match reason, before status, after status.

### 2. Root-cause redirect mechanism (`scripts/vite-plugin-prerender.mjs`)

Generalise the existing `SOFT_404_REDIRECTS` block into a single data-driven redirect emitter fed by the classifier output:

- Add a `META_MANIFEST` entry (`r: <target>`, canonical = target, noindex) for each class-1 slug, so the SPA shell redirects on first parse.
- Emit `dist/<slug>/index.html` and `dist/<slug>.html` redirect documents (canonical + meta-refresh + `location.replace`) — same proven pattern already used for the 5 legacy booking URLs.
- Guard: assert each target is itself a prerendered, non-redirect, indexable page → structurally prevents chains and loops.
- Class 2 slugs get a noindex "not found" shell with no redirect, so they stop reporting as soft 404 without inventing a fake destination.

### 3. Verification

Full build, then scan the whole `dist`:

- every retired URL's emitted status/behaviour, one-hop only, no loops
- destination relevance spot-check against the CSV
- confirm no keep-list / sitemap / locality / route / reverse-route URL changed
- run `validate-sitemap`, `validate-prerender`, `audit-schema-validation`, `audit-all`, `audit-sitemap-canonicals`, `audit-pricing-consistency`

## Explicitly untouched

Pricing, design, booking flow, knowledge assets, schema/entity graph, canonical strategy, the 96 kept TN slugs, localities and all indexable service-area pages. No React page components change except, if needed, keeping `TNLocationPage`'s client redirect consistent with the generated map.

## Report delivered afterwards

Total retired (256), number redirected, number 404/410, number retained as valid, full destination mapping, before/after status per URL, ambiguous URLs left untouched, and confirmation that no live URL changed.
