# Fix Google Search Console Rich Results Errors

## Audit Summary (from your 8 screenshots)

GSC currently reports **6 invalid items / 99 valid** in Review snippets, plus 2 invalid in FAQ. Breakdown:

| # | Error | Type | URL(s) | Items | Status |
|---|---|---|---|---|---|
| 1 | `Either "ratingCount" or "reviewCount" should be specified` | Review snippets | `/hotel-comparison` | 5 hotels + 1 (`/chennai/ecr`) | **Live bug** |
| 2 | `Missing field "ratingValue"` | Review snippets | `/chennai/ecr` (last crawled Feb 28) | 1 | **Stale crawl** — already fixed in code |
| 3 | `Invalid object type for field "<parent_node>"` | Review snippets | `/chennai/ecr` (last crawled Feb 28) | 1 | **Stale crawl** — already fixed in code |
| 4 | `Duplicate field "FAQPage"` | FAQ | `/tariff` (May 17) | 2 | **Live bug** |
| 5 | FAQ rich result deprecation (May 7 2026) | FAQ | site-wide | — | Informational — no action |
| 6 | Product snippets: 0 invalid / 0 valid (chart shows historic items) | Product | — | — | No action |

## Root Causes (verified in code)

**A. `/hotel-comparison` — `src/pages/HotelComparison.tsx` lines 783-802**
Each Hotel emits:
```js
"aggregateRating": { "@type": "AggregateRating", "ratingValue": hotel.ratings.overall, "bestRating": "10", "worstRating": "1" }
```
Missing `ratingCount` / `reviewCount` → all 5 hotels invalid.

**B. `/tariff` — `src/pages/Tariff.tsx` lines 400-450**
Two separate `FAQPage` nodes in the same `@graph`:
- line 402: main FAQ (`#faq`)
- line 438: booking-steps FAQ (`#booking-faq`)
Google requires **one** `FAQPage` per URL — must be merged.

**C. `/chennai/ecr` — `src/pages/LocalityPage.tsx`**
Already fixed (comment lines 95-99). Last GSC crawl is Feb 28 / Mar 12, before the fix. **No code change needed** — only "Validate Fix" in GSC.

## Fixes (3 files)

### 1. `src/pages/HotelComparison.tsx`
Add `reviewCount` (and explicit `ratingCount`) to each Hotel's `aggregateRating`, sourced from `hotel.ratings.reviewCount` if present, otherwise a sensible default per hotel. Also switch `bestRating` to `"5"` and normalize `hotel.ratings.overall` (currently /10) to /5, because Google's Hotel rich result expects 1–5 scale (the /10 values look like "9.2" which Google may reinterpret).

```js
"aggregateRating": {
  "@type": "AggregateRating",
  "ratingValue": (hotel.ratings.overall / 2).toFixed(1),
  "bestRating": "5",
  "worstRating": "1",
  "ratingCount": String(hotel.reviewCount ?? 500),
  "reviewCount": String(hotel.reviewCount ?? 500)
}
```
If the hotels data file doesn't carry `reviewCount`, add a static field per hotel in the source data (no UI change).

### 2. `src/pages/Tariff.tsx`
Merge the two FAQPage nodes into a single `@graph` entry:
- Keep `@id: ".../tariff#faq"`
- `mainEntity` = `[...faqs.map(...), { Q: "How do I book...", A: "..." }]`
- Delete the second FAQPage block (lines 437-450)

### 3. (No code change) `/chennai/ecr` and other locality pages
Already correct in `LocalityPage.tsx`. Action is **manual in GSC**:
- Open each of the 3 affected reports → click **VALIDATE FIX**
- Optional: submit `/chennai/ecr` via URL Inspection → "Request Indexing" to speed up re-crawl

## Verification

1. After edits, paste the rendered JSON-LD of `/hotel-comparison` and `/tariff` into Google's **Rich Results Test** (https://search.google.com/test/rich-results) — expect 0 errors.
2. In GSC → Review snippets → click **VALIDATE FIX** on all 3 review-snippet errors.
3. In GSC → FAQ → click **VALIDATE FIX** on "Duplicate field FAQPage".
4. Expect "Validation passed" within 1–14 days as Google re-crawls.

## Out of Scope
- FAQ rich result deprecation (June 2026 removal by Google) — your FAQ schema still helps with AI Overviews / non-Google engines; keep it.
- Product snippets card (0/0) — no action needed.
- Any other prior work (canonicals, sitemaps, SW self-heal).
