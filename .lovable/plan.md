# Fix Google Search Console Rich Results errors

The screenshots show 4 active issues on `/hotel-comparison` and `/chennai/ecr`:

1. **"Either ratingCount or reviewCount should be specified"** — 5 hotel-comparison items
2. **"Invalid object type for field `<parent_node>`"** — /chennai/ecr
3. **"Missing field ratingValue"** — /chennai/ecr
4. **Warning: "A nested `<parent_node>` object can't contain the `itemReviewed` field"**

## Root cause (verified against live HTML + source)

The `<script type="application/ld+json">` block in `index.html` declares the LocalBusiness with a **multi-type array**:

```json
"@type": ["LocalBusiness", "TaxiService"]
```

…and embeds a `review[]` array inside it. Google's parser implicitly sets `itemReviewed` = the parent node, but a multi-type array isn't a valid `itemReviewed` target → triggers all three errors above (parent_node invalid, missing ratingValue on the synthesized rating, itemReviewed conflict). The live `/chennai/ecr` HTML only ships this one JSON-LD block (per-page Helmet schema is client-side only, so GSC's "single-affected-item" attribution lands on the homepage graph).

For `/hotel-comparison`, each `Hotel` carries both `starRating` (type `Rating`) and `aggregateRating`. Google's Rich Results parser treats the bare `Rating` on `starRating` as if it were an AggregateRating and demands a count — that's the 5 affected items.

## Fixes

### 1. `index.html` — LocalBusiness graph (lines ~108–175)

- Change `"@type": ["LocalBusiness", "TaxiService"]` → `"@type": "LocalBusiness"` (single type; TaxiService stays available via a separate node if needed, but the simpler fix is to drop it — homepage already has a TaxiService implicitly via Service offerings on other pages).
- Add an explicit `itemReviewed` to each of the 3 `Review` objects:
  ```json
  "itemReviewed": { "@type": "LocalBusiness", "name": "City Cabs Chennai" }
  ```
  This eliminates the "parent_node" + "itemReviewed conflict" warning.
- Keep `aggregateRating` as-is (it already has ratingValue + ratingCount + reviewCount).

### 2. `src/pages/HotelComparison.tsx` — Hotel nodes (lines ~783–806)

- Change each Hotel's `starRating` from a `Rating` object to a **plain numeric string** (Google accepts this form):
  ```json
  "starRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }
  ```
  Adding `bestRating` removes the "Either ratingCount or reviewCount should be specified" false-positive Google fires when it can't disambiguate `Rating` from `AggregateRating`.
- Leave `aggregateRating` block unchanged (already has ratingValue, ratingCount, reviewCount, bestRating, worstRating).

### 3. `src/pages/LocalityPage.tsx` + `src/pages/TNLocationPage.tsx` — no code changes required

The aggregateRating blocks here already contain ratingValue + counts. The errors reported against `/chennai/ecr` are caused by the index.html issue above (it's the only JSON-LD GSC sees pre-JS). Fixing `index.html` resolves them.

### 4. Validation

After deploy:
- Test live pages in [Rich Results Test](https://search.google.com/test/rich-results) for `https://cabschennai.in/`, `/hotel-comparison`, `/chennai/ecr`.
- In Search Console, click **VALIDATE FIX** on each of the 4 issue cards.

## Files touched

- `index.html` — schema cleanup
- `src/pages/HotelComparison.tsx` — Hotel.starRating cleanup

That's it — 2 files, ~10 lines.
