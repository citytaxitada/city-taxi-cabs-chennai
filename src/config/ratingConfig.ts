/**
 * GOOGLE_RATING — single source of truth for the *visible* Google Business
 * Profile rating claim shown on the site.
 *
 * Authoritative source: the live Google Business Profile for
 * "City Cabs Chennai" (https://maps.google.com/?cid=15051048667743216335),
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
