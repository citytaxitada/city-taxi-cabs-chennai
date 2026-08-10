# Fix: 273 invalid LocalBusiness structured-data items

## Root cause (verified against the live site)

The sitewide identity graph in `index.html` contains three customer `Review` nodes.
Each one carries an inline stub:

```json
"itemReviewed": { "@type": "LocalBusiness", "name": "City Cabs Chennai" }
```

That stub is a **second (third, fourth) LocalBusiness item** on every page, and it has only
`name` — no `address`, which Google/Semrush require for LocalBusiness. That is the
"1 field" Semrush reports.

Verified by parsing the live HTML of `/`, `/faq`, `/services`, `/chennai/guindy`: every page
returns exactly 4 LocalBusiness items — 1 complete node plus 3 incomplete `itemReviewed`
stubs. 3 stubs x 91 crawled HTML pages = 273 failures, matching the audit exactly. The
complete node (`#localbusiness`, 29 properties) validates fine, which is why 1,023 items pass.

## The fix

One change, one file — `index.html`:

- Replace each `itemReviewed` stub with a pure `@id` reference to the already-declared
canonical node: `"itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" }`.

This keeps the reviews attached to the real business entity (review snippets stay eligible),
eliminates the duplicate/conflicting LocalBusiness declarations, and applies automatically to
all 273 instances because the graph is inlined on every page by the shared HTML shell.

Secondary cleanup, same class of issue (JS-rendered only, not part of the 273 but the same
anti-pattern): `src/pages/FAQPage.tsx` emits a bare
`{ "@type": "LocalBusiness", "@id": ".../#localbusiness" }`. Drop the `@type` so it is a plain
reference rather than a re-declaration of a typed node with no required fields.

## Not changing

URLs, canonicals, routing, content, design, the entity-graph architecture, the valid
`#localbusiness` node, or any other schema type. No new schema types added. No business facts
invented.

## Validation

1. `bun run build` (runs the prerender plugin over all route templates).
2. `node scripts/audit-schema-validation.mjs` — parses every JSON-LD block in `dist/` and
  reports duplicate `@id`s, broken refs, and missing required fields.
3. `node scripts/audit-schema-rating-duplication.mjs` — confirms the single-AggregateRating
  rule still holds.
4. A one-off parse over `dist/**/index.html` counting LocalBusiness items per page —
  expected: exactly 1 per page, down from 4.

## Report delivered on completion

Cause, the exact field, the diff, affected templates (every prerendered page via the shared
`index.html` shell, plus `FAQPage.tsx`), and before/after item counts.  
  
FULL-SITE VALIDATION — IMPORTANT

Semrush's current crawl is limited to 100 pages, while this project contains 400+ URLs/routes.

The LocalBusiness fix must therefore NOT be validated only against the 100 Semrush-crawled pages.

After implementing the root-cause fix:

1. Run the production build/prerender for the complete site.

2. Enumerate ALL generated HTML route files in dist/, not only the Semrush 100-page sample.

3. Parse every generated page's JSON-LD.

4. Verify the LocalBusiness entity count and references across the ENTIRE generated site.

5. Expected result: exactly one canonical LocalBusiness entity per applicable page, with Review.itemReviewed pointing to the canonical @id rather than creating incomplete LocalBusiness stubs.

6. Confirm there are zero incomplete/invalid LocalBusiness stubs across all generated pages.

7. Also check for:

   - duplicate LocalBusiness declarations

   - broken @id references

   - duplicate AggregateRating

   - duplicate FAQPage

   - malformed JSON-LD

   - missing required LocalBusiness properties on the canonical entity

8. Do NOT create page-specific fixes. If an issue is found across multiple routes, identify and fix the shared root cause.

9. Do not alter URLs, canonicals, existing content, pricing, design, routing, or valid schema architecture.

10. Produce a before/after report showing:

    - total generated HTML pages

    - pages scanned

    - LocalBusiness nodes before/after

    - invalid LocalBusiness items before/after

    - duplicate entity count

    - broken @id references

    - any remaining exceptions and their exact routes.

Semrush's 100-page crawl should be treated as a diagnostic sample only. The project's own full-site prerendered output is the authoritative validation scope for this fix.