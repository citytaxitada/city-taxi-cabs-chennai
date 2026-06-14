## Root cause summary

1. **HTTPS count drop is not an SSL failure.** Live HTTPS works and HSTS is present, but GSC still knows the old legacy sitemaps and the `www` host redirects with temporary `302` hops. This creates unstable canonical/HTTPS reporting.
2. **Indexing is improving, but sitemap reporting is still polluted.** GSC shows `sitemap-index.xml` submitted, but it also still has known records for `sitemap-pages.xml`, `sitemap-routes.xml`, and `sitemap-locations.xml`.
3. **Review Snippet drop is mainly structured-data quality.** The project has duplicated `LocalBusiness`, `AggregateRating`, and `Review[]` patterns across multiple pages, including page-scoped `#localbusiness` IDs and future-dated/templated reviews.
4. **FAQ count drop has two causes.** Google deprecated FAQ rich results in 2026, so some drop is natural; however, the site also has real duplicate FAQ schema problems that should be cleaned for AEO/AI citation and GSC hygiene.

## Implementation plan

### 1. Clean sitemap/indexing signals

- Update `scripts/generate-sitemaps.mjs` so only the two canonical child sitemaps contain indexable URLs:
  - `sitemap-priority.xml`
  - `sitemap-long-tail.xml`
- Remove `/best-practices` from the generated sitemap because it is already `noindex`/blocked and should not be submitted as indexable.
- Convert legacy sitemap files into **zero-URL decommission stubs** instead of pointing them back to the canonical child sitemaps. This prevents Google from seeing the same child sitemaps through multiple parent sitemap URLs.
- Update `scripts/vite-plugin-prerender.mjs` so prerender only reads:
  - `sitemap-priority.xml`
  - `sitemap-long-tail.xml`
- Update `scripts/validate-sitemap.mjs` comments/checks to match the current single-source sitemap policy and prevent future reintroduction of per-type URL lists.

### 2. Fix HTTPS/canonical reporting risk

- Keep all sitemap URLs on `https://cabschennai.in` non-www.
- Add/verify a client-side canonical guard exception for known aliases like `/sullurpet` so internal mismatch logs do not create false SEO alerts.
- Document the external hosting action needed: `https://www.cabschennai.in` and `http://www.cabschennai.in` should permanently redirect with `301` directly to `https://cabschennai.in/`. This part may require publish/domain redirect settings outside app code.

### 3. Stabilize Review Snippet schema

- Make `https://cabschennai.in/#localbusiness` the single canonical LocalBusiness entity across route, locality, blog, and service pages.
- Remove duplicated page-level `Review[]` arrays from service/route pages where they repeat the same business reviews.
- Keep canonical business reviews only on the main LocalBusiness graph, or use page-specific reviews only where they are unique, truthful, dated in the past, and attached to the correct reviewed service.
- Replace hardcoded AggregateRating blocks with the existing `buildAggregateRating()` helper so rating values cannot drift across templates.
- Fix future-dated reviews in Pondicherry helper/pages by either removing those reviews or changing dates to valid past dates.

### 4. Fix duplicate FAQ schema while preserving AI/AEO value

- Merge duplicate `FAQPage` blocks in `BestPractices.tsx` into a single FAQ node, or remove FAQ schema there if the page remains noindex/support-only.
- Remove `FAQPage` schema wrappers from legal/policy pages where the page intent is not a FAQ page; if needed, keep visible Q&A content without FAQPage JSON-LD.
- De-duplicate homepage FAQ vs `/faq` page questions so both pages do not expose the same `Question.name` values.
- Keep FAQPage JSON-LD where useful for AI Overviews, Perplexity, ChatGPT Search and Bing, but stop treating Google FAQ valid-count decline alone as a regression because Google is deprecating FAQ rich results.
- Replace dynamic `new Date()` FAQ `dateModified` values with a stable content-update date.

### 5. Validate after changes

- Run sitemap validation and targeted schema checks.
- Verify live-style outputs for:
  - sitemap URLs contain no duplicates and no blocked/noindex URLs
  - canonical URLs are HTTPS non-www
  - route pages use the canonical LocalBusiness `@id`
  - Review and FAQ JSON-LD no longer duplicates conflicting nodes
- Mark relevant SEO findings fixed after verification.

## Expected GSC impact

- **HTTPS:** should stabilize after Google reprocesses redirects and sitemap records, usually 7–21 days.
- **Indexed pages:** should remain stable or improve because contradictory sitemap/noindex signals are removed.
- **Review Snippet:** valid item count may not immediately return to 582 because duplicated/templated review items were inflating count; the goal is fewer, cleaner, eligible review entities.
- **FAQ:** Google FAQ rich-result count may continue dropping due to deprecation, but duplicate FAQ/schema warnings should reduce and AI citation readiness should improve.