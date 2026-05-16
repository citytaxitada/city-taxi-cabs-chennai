## Root cause — "Review has multiple aggregate ratings" on /routes

Google's Rich Results test on `/routes` reports **5 review items, all flagged "Review has multiple aggregate ratings"**. The two `AggregateRating` blocks Google sees come from two different schemas that both describe the same `#localbusiness` entity:

| Source | Shape Google sees | Screenshot |
|---|---|---|
| `index.html` lines 108-151 (sitewide `<script type="application/ld+json">` LocalBusiness) | `ratingValue 4.8`, `reviewCount 1850`, `bestRating 5`, `worstRating 1` | image-193 |
| `src/pages/Routes.tsx` lines 95-136 (route-page LocalBusiness re-declared in Helmet) | `ratingValue 4.8`, `ratingCount 2450`, `reviewCount 1850`, `bestRating 5`, `worstRating 1` + 2 nested `Review[]` | image-194 / 195 / 196 |

Both blocks share `@id = https://cabschennai.in/#localbusiness`. When Google merges them by `@id`, it ends up with **two `AggregateRating` children on one entity** → each nested `Review` is reported as "has multiple aggregate ratings", and rich results are denied.

`src/pages/Index.tsx` has the exact same duplication (lines 106-146) — homepage will fail the same way next time it's re-tested.

## The fix

Single source of truth for the `LocalBusiness` entity = `index.html`. Per-page schemas reference it by `@id` instead of redeclaring it.

### 1. `src/pages/Routes.tsx`
- **Remove** the entire `LocalBusiness/TaxiService` graph node (lines ~95-136) including its `aggregateRating` and `review[]`.
- Keep the page-specific nodes: `ItemList`, `FAQPage`, `BreadcrumbList`, `WebPage`.
- Where any of those reference the business as provider, use `{ "@id": "https://cabschennai.in/#localbusiness" }` (already done for `TaxiService.provider` on line 148).

### 2. `src/pages/Index.tsx`
- Same treatment: remove the duplicate `LocalBusiness` node + its `aggregateRating` + nested reviews block (lines ~106-260 area, only the LocalBusiness part — keep WebSite, Organization extras, FAQPage, etc.).
- Replace with `@id` reference wherever needed.

### 3. Reconcile the rating numbers in `index.html`
The sitewide block has only `reviewCount 1850`. The richer numbers (`ratingCount 2450`) currently only live in the per-page duplicates. Move them into `index.html` so the single canonical AggregateRating carries both:
```json
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": "4.8",
  "ratingCount": "2450",
  "reviewCount": "1850",
  "bestRating": "5",
  "worstRating": "1"
}
```

### 4. Reviews
Per existing memory ([Schema Standards](mem://seo/centralized-template-architecture) and `indexing-audit.md`), detailed `Review[]` arrays must live **only on the homepage canonical graph**, not duplicated per route. Since we're removing the LocalBusiness node from `Routes.tsx`, the 2 nested reviews there disappear — correct. The homepage reviews stay, but moved out of the duplicated LocalBusiness node and attached to the sitewide `#localbusiness` via a separate top-level `Review` node each (`itemReviewed: { "@id": "https://cabschennai.in/#localbusiness" }`) — OR simply inlined into `index.html` once. Recommended: **inline 2-3 canonical reviews into `index.html`** alongside the AggregateRating so they ship to all crawlers (including non-JS) and only exist in one place.

### 5. Audit other pages
After the two fixes above, grep for other places that redeclare LocalBusiness with `aggregateRating`:
```
rg -n "\"@id\".*#localbusiness" src/
rg -n "aggregateRating" src/pages src/components
```
Anything else found gets the same `@id`-reference-only treatment. (`SystemReportGenerator.tsx` is an admin tool, not page schema — ignore.)

## Validation

1. After edits, run Rich Results Test on:
   - `https://cabschennai.in/routes` — expect 0 review warnings, 1 AggregateRating, FAQ + Breadcrumb still valid.
   - `https://cabschennai.in/` — same.
   - One sample route, e.g. `https://cabschennai.in/chennai-to-pondicherry-taxi` — should be unaffected (already cleaned per indexing-audit.md).
2. In GSC: Enhancements → Review snippets → **Validate fix** on the failing items.

## Out of scope

- The FTP/Hostinger deploy workflow issue from earlier turns is unrelated to this schema fix and is still blocked on you confirming the Hostinger FTP/SFTP protocol. Schema changes will deploy whenever the next sync runs.