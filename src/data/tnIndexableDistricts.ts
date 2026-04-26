/**
 * Whitelist of Tamil Nadu district slugs that remain indexable.
 *
 * Strategy: cut crawl-budget bloat by limiting `/tamil-nadu/*` indexing to
 * the top-15 highest-demand districts (matches our actual route coverage and
 * outstation booking volume). All other district / taluk / city pages stay
 * live for direct visitors but render with `noindex,follow` and are excluded
 * from `sitemap-locations.xml`.
 *
 * Source: internal booking volume + route coverage (Apr 2026).
 */
export const TN_INDEXABLE_DISTRICTS: ReadonlySet<string> = new Set([
  "coimbatore",
  "madurai",
  "tiruchirappalli", // Trichy
  "salem",
  "vellore",
  "tirunelveli",
  "erode",
  "tirupur",
  "thanjavur",
  "kanchipuram",
  "thiruvallur",
  "cuddalore",
  "dindigul",
  "kanniyakumari",
  "krishnagiri", // includes Hosur (taluk page is noindex; district hub stays)
]);

export const isIndexableTnDistrict = (slug: string | undefined | null): boolean => {
  if (!slug) return false;
  return TN_INDEXABLE_DISTRICTS.has(slug.toLowerCase().trim());
};
