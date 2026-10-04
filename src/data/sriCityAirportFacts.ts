/**
 * Owner-confirmed Chennai Airport (MAA) ↔ Sri City travel-time authority.
 *
 * Keep duration, route and traffic qualification here so forward/reverse,
 * visible, prerendered and machine-readable surfaces cannot drift.
 */
export const SRI_CITY_AIRPORT_FACTS = Object.freeze({
  routeId: "CHENNAI_AIRPORT_SRI_CITY",
  distanceKm: 90,
  durationMinutes: 150,
  durationText: "about 2 hours 30 minutes",
  routeText: "NH16 / Chennai–Nellore corridor",
  orrText: "ORR via Nallur Toll Plaza may be selected to avoid traffic and reduce travel time.",
  trafficText: "Actual travel time may vary slightly depending on traffic and road conditions.",
});

export const SRI_CITY_AIRPORT_TIME_ANSWER =
  `Chennai Airport (MAA) to Sri City is ${SRI_CITY_AIRPORT_FACTS.distanceKm} km. ` +
  `The standard published travel time is ${SRI_CITY_AIRPORT_FACTS.durationText} via the ${SRI_CITY_AIRPORT_FACTS.routeText}. ` +
  `${SRI_CITY_AIRPORT_FACTS.orrText} ${SRI_CITY_AIRPORT_FACTS.trafficText}`;