## Problem

Google Rich Results test on `/faq` reports two AggregateRating errors:

1. **"Invalid object type for field <parent_node>"** — Google is parsing an `aggregateRating` block whose parent is a `City` node.
2. **"Missing field ratingValue"** + "Either ratingCount or reviewCount should be specified" — Google is reading `aggregateRating: { "@id": "https://cabschennai.in/#aggregaterating" }` (an unresolved cross-reference rather than an inline object).

## Root cause

Both error patterns come from a previously deployed schema variant. Current source (`index.html`, `FAQPage.tsx`, `OneWayCabChennai.tsx`, etc.) defines `aggregateRating` correctly inline — no `@id`-only reference and `areaServed` is a sibling of `aggregateRating`, not parent. The Rich Results test is reading Google's **last crawled HTML**, which still has the old structure.

There are however **two real, fixable issues** that will keep producing warnings even after re-crawl:

- `scripts/vite-plugin-prerender.mjs` (used for `dist/<route>.html`) emits an incomplete `AggregateRating` with only `ratingValue` and `reviewCount` (no `bestRating`, `worstRating`, or `ratingCount`). This is what Googlebot sees first on `.html` URLs.
- Several page schemas duplicate `AggregateRating` across multiple `@graph` nodes (Organization, LocalBusiness, Service) without `@id` linkage — Rich Results sometimes resolves the wrong one and reports it under the wrong parent.

## Fix

1. **`scripts/vite-plugin-prerender.mjs` (line 70-75)** — replace the minimal `LocalBusiness` schema with the same canonical shape used in `index.html`:
   - `aggregateRating`: include `ratingValue`, `bestRating`, `worstRating`, `ratingCount`, `reviewCount`
   - Match `address`, `image`, `priceRange`, `@id` to the canonical LocalBusiness so the two schemas reconcile to one entity.

2. **Add a guard in `FAQPage.tsx`** so its `LocalBusiness` block uses `@id` referencing (`{"@id": "https://cabschennai.in/#localbusiness"}`) instead of redefining the entity. The aggregateRating then lives on a single canonical node, eliminating the "duplicate parent" interpretation.

3. **Re-trigger Google crawl** after deploy so the stale HTML disappears from validator:
   - Submit `/faq` via URL Inspection → Request Indexing
   - Re-run Rich Results test (it fetches live, not cached)

## Verification

- After deploy, run `curl -s https://cabschennai.in/faq.html` and confirm the first `AggregateRating` has all 5 fields.
- Re-test `/faq` and `/one-way-cab-chennai` in [Rich Results Test](https://search.google.com/test/rich-results) — both should show 0 errors, 1 valid LocalBusiness + 1 FAQPage.

## Files changed

- `scripts/vite-plugin-prerender.mjs` — complete the AggregateRating fields, align `@id` to `#localbusiness`
- `src/pages/FAQPage.tsx` — replace standalone LocalBusiness with `@id` reference