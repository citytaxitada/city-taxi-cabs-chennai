// Shared hreflang locale registry — single source of truth used by both
// the public-facing SEOHead component and the admin Hreflang Preview table.
//
// All entries currently resolve to the same English URL (self-referencing
// strategy). When localised content is added later, swap `urlBuilder` per row.

export type HreflangLocale = {
  hrefLang: string;
  region: string;
  audience: string;
};

export const HREFLANG_LOCALES: HreflangLocale[] = [
  { hrefLang: "en-IN", region: "India",          audience: "Primary domestic audience" },
  { hrefLang: "ta-IN", region: "India (Tamil)",  audience: "Tamil-speaking domestic audience" },
  { hrefLang: "en-US", region: "United States",  audience: "NRI / international travelers" },
  { hrefLang: "en-GB", region: "United Kingdom", audience: "NRI / international travelers" },
  { hrefLang: "en-AU", region: "Australia",      audience: "NRI / international travelers" },
  { hrefLang: "en-CA", region: "Canada",         audience: "NRI / international travelers" },
  { hrefLang: "en-AE", region: "UAE",            audience: "Gulf NRI travelers" },
  { hrefLang: "en-SG", region: "Singapore",      audience: "South-East Asia travelers" },
  { hrefLang: "en-MY", region: "Malaysia",       audience: "South-East Asia travelers" },
  { hrefLang: "en-QA", region: "Qatar",          audience: "Gulf NRI travelers" },
  { hrefLang: "en-KW", region: "Kuwait",         audience: "Gulf NRI travelers" },
  { hrefLang: "en-BH", region: "Bahrain",        audience: "Gulf NRI travelers" },
  { hrefLang: "en-OM", region: "Oman",           audience: "Gulf NRI travelers" },
  { hrefLang: "en-SA", region: "Saudi Arabia",   audience: "Gulf NRI travelers" },
  { hrefLang: "en-DE", region: "Germany",        audience: "European travelers" },
  { hrefLang: "en-FR", region: "France",         audience: "European travelers (Pondicherry affinity)" },
  { hrefLang: "en-NL", region: "Netherlands",    audience: "European travelers" },
  { hrefLang: "x-default", region: "Global fallback", audience: "Unmatched languages" },
];

export const buildHreflangUrl = (baseUrl: string, path: string) =>
  `${baseUrl}${path === "/" ? "" : path}`;
