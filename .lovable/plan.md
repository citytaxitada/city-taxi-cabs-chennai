# Fix duplicate meta descriptions sitewide

## Root cause (verified, not assumed)

The duplication is **not** in the page data and **not** in the React components — every affected page already sets a unique description client-side via Helmet. It comes from **prerender coverage gaps**.

`scripts/vite-plugin-prerender.mjs` only produces per-route head metadata for paths it can resolve:

- 55 explicit entries in `STATIC_PAGE_META`
- generated: `/chennai-to-*-taxi`, `/chennai/*`, `/tamil-nadu/<district>`

Any other sitemap URL hits `if (!meta) { skipped++; continue; }` — no prerendered file and no manifest entry. Lovable's SPA fallback then serves the neutral `index.html`, so a crawler reading raw HTML sees the **homepage description** on every one of those URLs.

Cross-checked against `audits/core-service-search-audit-v1.0/04-meta-description-audit.csv`: exactly those uncovered URLs (`/sricity-to-chennai-taxi`, `/tada-to-chennai-taxi`, `/sullurupeta-to-chennai-taxi`, `/gummidipoondi-to-chennai-taxi`, `/nellore-to-chennai-taxi`, `/ponneri-to-chennai-taxi`) carry the identical homepage string. Checked separately: the 55 static entries contain **zero** duplicate descriptions among themselves.

Uncovered indexable paths (18, plus 2 sitemap `.xml` self-references that should never be prerendered):

```text
/drop-taxi-chennai                /chennai-airport-drop-taxi
/sricity-to-chennai-taxi          /tada-to-chennai-taxi
/sullurupeta-to-chennai-taxi      /gummidipoondi-to-chennai-taxi
/nellore-to-chennai-taxi
/sri-city-corporate-cab           /chennai-to-pondicherry-tour-package
/resources                        /about/official-profiles
/blog/chennai-to-sri-city-cab-guide-krea-university
/privacy-policy   /terms-conditions   /refund-policy
/cancellation-policy   /delivery-policy   /data-deletion
```

## The fix (build script only)

1. **Reverse-route generator** — add a branch to the prerender resolver for `/<origin>-to-chennai-taxi` that reads `src/data/reverseRouteContent.ts` and reproduces the exact title/description formula `ReverseRoutePage.tsx` already uses. No new copy invented; raw HTML simply matches what the page renders today.
2. **Remaining pages** — add `STATIC_PAGE_META` entries whose descriptions are copied **verbatim** from each page component's existing `<meta name="description">` (policy pages, `/resources`, `/about/official-profiles`, `/drop-taxi-chennai`, `/chennai-airport-drop-taxi`, `/sri-city-corporate-cab`, the tour-package page, the Sri City blog post). Where an existing string is over 160 chars or truncated, it is trimmed at a sentence boundary — no keyword stuffing, no rewriting of intent.
3. **Skip non-HTML sitemap entries** — ignore `*.xml` locs so they never enter the manifest.
4. **Build-time guard** — the plugin already tracks `seenDescs`; make it print duplicate description groups and fail the build when an accidental duplicate appears (with an explicit allow-list for intentional aliases, e.g. soft-404 redirect stubs that intentionally mirror their canonical target).

## Verification

- Rebuild, then scan **every** generated `dist/**/*.html` (not a 100-page sample) and group by exact description; report before/after duplicate-group counts.
- Confirm each page still has exactly **one** `<meta name="description">` (the earlier single-description fix stays intact).
- Re-run `scripts/validate-prerender.mjs`, `scripts/audit-schema-validation.mjs`, `scripts/audit-pricing-consistency.mjs`, `scripts/validate-sitemap.mjs` to confirm no regression.
- Report: root cause, before/after counts, templates touched, and any remaining duplicates classified as intentional.

## Not touched

URLs, canonicals, routing, page content, schema, pricing, design, and all React components. The only edited file is `scripts/vite-plugin-prerender.mjs`.
