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
  // June-2026 GSC indexing recovery — restore these district hubs that
  // Googlebot had crawled previously (per GSC "Last crawled" examples on
  // 6 June 2026) but were dropped to noindex by the April allow-list cut.
  "ramanathapuram",
  "kallakurichi",
  "tirupathur",
  "virudhunagar",
  "villupuram",
  "tenkasi",
  "nagapattinam",
  "karur",
  "thoothukudi",
]);

// Districts whose hub pages are forced indexable even when the DB content
// row is thin or unpublished — used to recover the June-2026 GSC noindex
// drop without waiting for editorial content to land.
export const FORCE_INDEX_TN_DISTRICTS: ReadonlySet<string> = new Set([
  "ramanathapuram",
  "kallakurichi",
  "tirupathur",
  "virudhunagar",
  "villupuram",
  "tenkasi",
  "nagapattinam",
  "karur",
  "thoothukudi",
  "tiruchirappalli",
]);

export const isIndexableTnDistrict = (slug: string | undefined | null): boolean => {
  if (!slug) return false;
  return TN_INDEXABLE_DISTRICTS.has(slug.toLowerCase().trim());
};

export const isForceIndexTnDistrict = (slug: string | undefined | null): boolean => {
  if (!slug) return false;
  return FORCE_INDEX_TN_DISTRICTS.has(slug.toLowerCase().trim());
};
