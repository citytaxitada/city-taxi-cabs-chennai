// Shared hreflang locale registry — single source of truth used by both
// the public-facing SEOHead component and the admin Hreflang Preview table.
//
// June-2026 audit: pruned 18 → 8 locales. Google penalises hreflang entries
// that advertise a language/region we do not actually serve (e.g. ta-IN
// pointing to English pages, or en-DE/en-FR with no localised content).
// Retained set matches mem://seo/international-nri-targeting focus:
// India + USA/UK/UAE/SG/AU/CA NRI markets + x-default fallback.

export type HreflangLocale = {
  hrefLang: string;
  region: string;
  audience: string;
  /** OpenGraph locale code (underscored, e.g. en_IN). Used for og:locale:alternate. */
  ogLocale: string;
};

export const HREFLANG_LOCALES: HreflangLocale[] = [
  { hrefLang: "en-IN", region: "India",          audience: "Primary domestic audience",        ogLocale: "en_IN" },
  { hrefLang: "en-US", region: "United States",  audience: "NRI / international travelers",    ogLocale: "en_US" },
  { hrefLang: "en-GB", region: "United Kingdom", audience: "NRI / international travelers",    ogLocale: "en_GB" },
  { hrefLang: "en-AE", region: "UAE",            audience: "Gulf NRI travelers",               ogLocale: "en_AE" },
  { hrefLang: "en-SG", region: "Singapore",      audience: "South-East Asia travelers",        ogLocale: "en_SG" },
  { hrefLang: "en-AU", region: "Australia",      audience: "NRI / international travelers",    ogLocale: "en_AU" },
  { hrefLang: "en-CA", region: "Canada",         audience: "NRI / international travelers",    ogLocale: "en_CA" },
  { hrefLang: "x-default", region: "Global fallback", audience: "Unmatched languages",         ogLocale: "en_IN" },
];

export const buildHreflangUrl = (baseUrl: string, path: string) =>
  `${baseUrl}${path === "/" ? "" : path}`;
