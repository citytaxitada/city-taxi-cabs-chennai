/**
 * SITE_RATING — single source of truth for AggregateRating across the site.
 *
 * Schema.org guidance: a brand/site should expose ONE consistent
 * AggregateRating to avoid Google flagging "rating inconsistency"
 * and suppressing star snippets in SERP.
 *
 * Update once here; do not drift the literal values across pages.
 * If you edit these values, also update the static block in index.html
 * (cannot import TS) and re-run the SEO audit.
 */
export const SITE_RATING = {
  ratingValue: "4.8",
  bestRating: "5",
  worstRating: "1",
  ratingCount: "2450",
  reviewCount: "1850",
} as const;

/** Convenience — returns a ready-to-spread AggregateRating object. */
export const buildAggregateRating = () => ({
  "@type": "AggregateRating",
  ...SITE_RATING,
});
