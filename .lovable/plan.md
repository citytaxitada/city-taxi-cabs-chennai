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

For each of the 256 retired slugs, resolve the best destination in strict priority order. **Semantic relevance outranks string similarity** — a name match alone never qualifies:

1. Verified entity relationship — the taluk is the same real-world place as an existing dedicated page (confirmed against route/reverse-route/locality data, not just slug text) → class 1, redirect to that page.
2. Exact dedicated route page for that taluk (`/chennai-to-<taluk>-taxi` or `<taluk>-to-chennai-taxi`) that genuinely serves the same origin/destination → class 1.
3. Parent district page (always exists and is kept, and is the correct administrative parent of the taluk) → class 1, redirect to `/tamil-nadu/<district>`.
4. Slug that is actually still valid/indexable (appears in a sitemap or the keep list) → class 3, **do not retire**, reported and left untouched.
5. Anything with no semantically relevant live destination → class 2, genuinely gone.

Fuzzy/name-only matches (e.g. a taluk whose name resembles a Chennai locality) are **never** auto-redirected — they fall through to the parent district if that is genuinely correct, otherwise they are reported as ambiguous and left untouched. No homepage or generic `/tamil-nadu` redirects are used to silence soft-404 warnings.

Output: `audits/tn-retired-slug-map.csv` with slug, class, destination, match reason, before status, after status.

### 2. Root-cause redirect mechanism (`scripts/vite-plugin-prerender.mjs`)

Generalise the existing `SOFT_404_REDIRECTS` block into a single data-driven redirect emitter fed by the classifier output:

- Add a `META_MANIFEST` entry (`r: <target>`, canonical = target, noindex) for each class-1 slug, so the SPA shell redirects on first parse.
- Emit `dist/<slug>/index.html` and `dist/<slug>.html` redirect documents (canonical + meta-refresh + `location.replace`) — same proven pattern already used for the 5 legacy booking URLs.
- Guard: assert each class-1 target is semantically mapped, live, indexable, prerendered and itself non-redirecting → structurally prevents chains and loops.

### 2b. HTTP status requirement for class 2

Before implementing class-2 handling, inspect the deployment layer's real capability. Known constraint to re-verify at build time: this site is served by Lovable hosting from `dist/` as static files with an SPA fallback — `_redirects`, `_headers`, `netlify.toml` and `.htaccess` are not processed, so the build cannot emit a true HTTP 404/410 for an arbitrary path.

Therefore:

- A generated HTML document with `noindex` is a **200 response**, and will be reported as exactly that. It will not be described as a 404 or 410.
- If no true 410/404 can be emitted, class-2 slugs keep the safest existing behaviour: a `noindex, follow` shell with a self-referencing-free canonical and no invented destination — documented explicitly as "200 + noindex, true 410 not available on this hosting layer".
- If the deployment layer does turn out to support status configuration, class-2 slugs get a real 410 instead, and the report says so.
- Either way, the four signal classes stay unmixed: live → 200, permanently moved → 301/308-equivalent redirect, gone → 404/410 where supported, intentionally non-indexable → 200 + noindex.


### 3. Verification

Full build, then scan the whole `dist`:

- every retired URL's emitted status/behaviour, one-hop only, no loops
- destination relevance spot-check against the CSV
- confirm no keep-list / sitemap / locality / route / reverse-route URL changed
- run `validate-sitemap`, `validate-prerender`, `audit-schema-validation`, `audit-all`, `audit-sitemap-canonicals`, `audit-pricing-consistency`

## Explicitly untouched

Pricing, design, booking flow, schema/entity graph, canonical strategy, the 96 kept TN slugs, localities and all indexable service-area pages. The Gummidipoondi, Sullurpeta, Sri City, Tada and Ponneri knowledge assets are frozen for this phase — no edits of any kind. No React page components change except, if needed, keeping `TNLocationPage`'s client redirect consistent with the generated map.

## Report delivered afterwards

Total retired (256), number redirected, number 404/410, number retained as valid, full destination mapping, before/after status per URL, ambiguous URLs left untouched, and confirmation that no live URL changed.
