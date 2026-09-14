# Review Snippets — Audit Report (no changes made)

## Headline finding

The site currently publishes **no review or rating data at all** in its search
data — on any page, live. That is why Search Console first showed "Invalid"
items falling to 0 and then "Valid" items falling as well: Google is slowly
dropping items it can no longer find. This was a **deliberate earlier
decision**, not a bug.

The 4.8★ / 76 reviews shown on the site are **Google's own reviews**, hosted on
the Google Business Profile. Google's own rules do not allow a business to
republish those as its own review markup on its own site, and self-serving
review markup for a local business is not eligible for review stars in search.
Re-adding it would risk a structured-data manual action — a much bigger loss
than the star ratings.

**Recommendation: no repair. Confirm the decision, add a guard, and move on.**

## 1. What the data shows

Search Console (connected property `https://cabschennai.in/`):

- Homepage: Submitted and indexed, canonical correct, last crawled 2026-09-13.
- 2026-08-15 → 2026-09-11: 506 clicks, 58,299 impressions, avg position 11.3.
- Previous 28 days: 405 clicks, 53,192 impressions, avg position 12.4.
- So clicks **+101**, impressions **+5,107**, position **improved** across the
  period the review items were disappearing.

Limitation to state plainly: Search Console's API does **not** expose the
rich-result enhancement reports. Day-by-day historical Valid / Invalid Review
snippet counts, issue names, validation start/end dates and example URLs
**cannot be fetched programmatically** — only the export already in hand shows
them. No timeline table is fabricated here.

## 2. Invalid increase, or Valid decrease?

- A. Invalid did **not** increase — it went to 0.
- B. Valid **decreased**, and the direction of travel is to 0.
- C/D. The decline follows the removal of per-page rating markup; it is a
  gradual decay as Google re-crawls each URL, not a step change.
- E. It correlates with the schema de-duplication / entity-graph work
  (`schemaSerializer.ts`, `entityGraph.ts`, `gbpLocalBusiness.ts`,
  `ratingConfig.ts`), which fixed the "multiple aggregate ratings" and
  "Invalid object type for field" errors that produced the Invalid peak.
- F. Current state = **reduced markup coverage by design**, not invalid markup.

## 3. Evidence

- Repo-wide search for `aggregateRating`, `@type:"Review"`, `ratingValue`,
  `reviewCount`, `itemReviewed`: no emitter remains in any page, component,
  data file, prerender script or `index.html` graph.
- Live fetch of `https://cabschennai.in/` and `/tariff`: zero matches for
  `aggregateRating`, `ratingValue`, `reviewCount`, `Review`.
- `src/config/ratingConfig.ts` states the policy explicitly: display-only,
  never structured data, because the reviews are third-party (Google-hosted).
- `src/lib/gbpLocalBusiness.ts` deliberately omits `aggregateRating`.
- `scripts/audit-schema-rating-duplication.mjs` already fails the build if any
  page re-introduces a rating or review node.
- `schemaSerializer.ts` never strips review nodes — it only collapses
  duplicate site-wide business/website entities. It is not the cause.

Prerender vs hydrated DOM parity: not a factor here — neither surface contains
review markup, so there is nothing to diverge.

## 4. Impact

- Indexing: none — homepage indexed, crawl healthy.
- Rankings / clicks / impressions: no loss visible; both improved.
- Review stars in results: were never eligible anyway for this markup type.
- AI answers and brand understanding: unaffected — the 4.8★/76 claim is still
  visible on the page and on the linked Google Business Profile, which is the
  source Google and AI systems actually trust.
- Booking traffic: no risk identified.

## 5. Root-cause classification

**P2 — expected reporting effect of an intentional, compliant clean-up.**
Confidence: high. No P0 or P1 defect found. Nothing to repair.

## 6. What I propose doing (small, optional)

Only if you want the position locked in permanently:

1. Add `scripts/audit-review-snippets.mjs` — a standing check that fails on
   real structural defects (duplicate review or rating nodes, a review with no
   valid parent, missing `itemReviewed`, out-of-range `ratingValue`, a rating
   count that disagrees with `ratingConfig.ts`, prerender/hydration mismatch,
   review markup on an ineligible page type). It will **never** fail because a
   Search Console count moved.
2. Register it in `scripts/audit-all.mjs`.
3. Record a short note in `ratingConfig.ts` explaining the Search Console
   decline so nobody "fixes" it later by re-adding markup.

Nothing else changes: no new pages, no schema additions, no fake reviews, no
reviewCount inflation, no change to `schemaSerializer.ts`, pricing, booking,
MCP, analytics, canonicals, robots or hreflang.

Validation after that change: existing tests, schema validation audit, the
rating-duplication audit, the new review audit, typecheck and production build.

## 7. The only legitimate route to review stars

If you do want star ratings in search results one day, the compliant path is
first-party reviews collected on cabschennai.in — customers submitting reviews
to us, shown visibly on the page, with the markup matching what is displayed.
That is a product build, not a schema fix, and it is out of scope here.

## Decision needed

Do you want the standing guard script (item 6), or should I leave the code
exactly as it is?
