/**
 * GOOGLE_RATING — single source of truth for the *visible* Google Business
 * Profile rating claim shown on the site.
 *
 * Authoritative source: the live Google Business Profile for
 * "City Cabs Chennai" (https://maps.google.com/?cid=13392160875195607514),
 * which currently shows 4.8 / 5 across 76 Google reviews.
 *
 * IMPORTANT — display only, never structured data:
 * These reviews are hosted on Google, not collected first-party on
 * cabschennai.in. They must NOT be emitted as an AggregateRating or Review
 * node in JSON-LD (self-serving review markup for LocalBusiness is not
 * eligible for review snippets and misrepresents third-party reviews as
 * first-party ones). Use these values for human-readable copy only.
 *
 * When the GBP count changes, update it here and re-verify against the
 * profile — do not hardcode the number in components.
 *
 * POLICY NOTE — Search Console "Review snippets" decline is EXPECTED.
 * Because this rating is a third-party Google Business Profile signal and is
 * intentionally display-only, the site emits no Review / AggregateRating
 * structured data. Google therefore drops the historical Review-snippet items
 * and the "Valid" count trends to zero. That is the compliant state, not a
 * defect: do NOT "fix" the count by re-adding review markup — self-serving
 * LocalBusiness review markup is ineligible for review rich results and risks
 * a structured-data manual action. `scripts/audit-review-snippets.mjs` fails
 * the build if any such markup reappears. The only legitimate route to review
 * rich results is first-party reviews collected and visibly displayed on
 * cabschennai.in; if that is ever built, update this note and that audit
 * together.
 */
export const GOOGLE_RATING = {
  /** Average star rating shown on the Google Business Profile. */
  ratingValue: "4.8",
  bestRating: "5",
  /** Number of Google reviews on the profile. */
  reviewCount: 76,
  /** ISO date this claim was last verified against the live GBP. */
  lastVerified: "2026-08-18",
} as const;

/** Compact trust-bar label, e.g. "4.8★ on Google · 76 reviews". */
export const GOOGLE_RATING_LABEL = `${GOOGLE_RATING.ratingValue}★ on Google · ${GOOGLE_RATING.reviewCount} reviews`;

/** Sentence form, e.g. "Rated 4.8★ on Google". */
export const GOOGLE_RATING_SENTENCE = `Rated ${GOOGLE_RATING.ratingValue}★ on Google`;
