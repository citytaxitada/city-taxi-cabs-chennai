/**
 * /sri-city hero copy — SHARED by src/pages/SriCity.tsx and the build-time
 * prerender (scripts/vite-plugin-prerender.mjs). The React wording is the
 * source of truth; the prerender uses `intro` (plain-text join of the same
 * segments) so the static first paint and hydrated hero have identical text
 * and geometry — hydration cannot swap in a larger LCP paragraph.
 */
export const SRI_CITY_HERO = {
  introBefore:
    "City Cabs Chennai operates a full taxi service in Sri City covering cabs in Tada, drop taxi, one way taxi, full day cabs, outstation cabs and local car rental. From Krea University students to Sri City SEZ employees and families visiting Sriharikota, our verified fleet of sedans, SUVs and tempo travellers is dispatched 24×7 — including a dedicated safe-family transfer between ",
  introStrong: "MGR Chennai Central",
  introMiddle:
    " and Sri City for kids, senior parents and female travellers. For fixed Chennai → Sri City route fares, see our\u00a0",
  linkText: "Chennai to Sri City taxi",
  linkHref: "/chennai-to-sri-city-taxi",
  introAfter: " page.",
} as const;

export const SRI_CITY_HERO_INTRO =
  SRI_CITY_HERO.introBefore +
  SRI_CITY_HERO.introStrong +
  SRI_CITY_HERO.introMiddle +
  SRI_CITY_HERO.linkText +
  SRI_CITY_HERO.introAfter;
