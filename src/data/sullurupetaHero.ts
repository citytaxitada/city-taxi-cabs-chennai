// Shared /sullurupeta hero intro — consumed by React (Sullurupeta.tsx) and the
// build-time prerender so the static LCP paragraph matches the hydrated one.
export const SULLURUPETA_HERO = {
  introBefore:
    'City Cabs Chennai is the most reliable taxi service for Sullurupeta (524121), the gateway town to the Satish Dhawan Space Centre SHAR and Pulicat Lake. We operate 24×7 drop taxis, airport transfers, outstation cabs, full-day rentals and "near me" local pickups across Sullurpet, Sri City, Tada, Naidupet, Gummidipoondi and Tirupati — with transparent fares, GPS-tracked sedans and SUVs, and police-verified chauffeurs. Booking a one-way Chennai → Sullurpet drop? See our dedicated ',
  linkLabel: 'Chennai to Sullurupeta taxi route page',
  linkHref: '/chennai-to-sullurupeta-taxi',
  introAfter: ' for fixed fares and the ISRO launch-day package.',
} as const;

export const SULLURUPETA_HERO_INTRO =
  SULLURUPETA_HERO.introBefore + SULLURUPETA_HERO.linkLabel + SULLURUPETA_HERO.introAfter;
