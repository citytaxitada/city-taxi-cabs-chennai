// Shared /sullurupeta hero intro — consumed by React (Sullurupeta.tsx) and the
// build-time prerender so the static LCP paragraph matches the hydrated one.
// Answer capsule: figures come from sullurupetaFacts.ts / clusterLegFacts.ts only.
import { SULLURUPETA_AIRPORT, SULLURUPETA_CENTRAL, SULLURUPETA_FARES } from "./sullurupetaFacts";

const sedan = `₹${SULLURUPETA_FARES.sedan.toLocaleString("en-IN")}`;

export const SULLURUPETA_HERO = {
  introBefore:
    `City Cabs Chennai provides pre-booked 24×7 taxis in Sullurupeta, gateway to Satish Dhawan Space Centre SHAR. Airport transfer: Chennai Airport (MAA) is ${SULLURUPETA_AIRPORT.distanceKm} km, about ${SULLURUPETA_AIRPORT.durationDisplay}, sedan ${sedan} all-inclusive; Chennai Central, ${SULLURUPETA_CENTRAL.distanceKm} km, same fare. Local connections: Sri City 25 km, Tada 12 km. See the `,
  linkLabel: 'Chennai to Sullurupeta taxi page',
  linkHref: '/chennai-to-sullurupeta-taxi',
  introAfter: ' for every vehicle fare.',
} as const;

export const SULLURUPETA_HERO_INTRO =
  SULLURUPETA_HERO.introBefore + SULLURUPETA_HERO.linkLabel + SULLURUPETA_HERO.introAfter;
