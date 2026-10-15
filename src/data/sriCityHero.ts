/**
 * /sri-city hero copy — SHARED by src/pages/SriCity.tsx and the build-time
 * prerender (scripts/vite-plugin-prerender.mjs). The React wording is the
 * source of truth; the prerender uses `intro` (plain-text join of the same
 * segments) so the static first paint and hydrated hero have identical text
 * and geometry — hydration cannot swap in a larger LCP paragraph.
 *
 * Answer capsule: every number comes from sriCityAirportFacts.ts or
 * clusterLegFacts.ts. Do not type new figures here.
 */
import { SRI_CITY_AIRPORT_FACTS } from "./sriCityAirportFacts";

export const SRI_CITY_HERO = {
  introBefore:
    `City Cabs Chennai runs a pre-booked 24×7 taxi service in Sri City and Tada. Airport transfer: Chennai Airport (MAA) is ${SRI_CITY_AIRPORT_FACTS.distanceKm} km, ${SRI_CITY_AIRPORT_FACTS.durationText}, at a fixed all-inclusive sedan ₹3,000 or SUV ₹4,500. Local connection: Tada Railway Station is 12 km, sedan ₹600. `,
  introStrong: "MGR Chennai Central",
  introMiddle:
    " carries the same ₹3,000 sedan fare; see our\u00a0",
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
