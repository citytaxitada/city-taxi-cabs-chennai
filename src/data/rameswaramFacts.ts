/**
 * CHENNAI / CHENNAI AIRPORT (MAA) ↔ RAMESWARAM — OWNER-CONFIRMED ROUTE FACTS (2026-12-22).
 *
 * The ONLY source of Rameswaram corridor distance and travel time. The same
 * figures apply from Chennai city and from Chennai Airport, in both directions.
 * Fares are NOT held here — they stay in the route registry (allRoutes.ts).
 *
 * allRoutes.ts, routeContent.ts, destinationKnowledge.ts, Tariff.tsx and
 * public/llms.txt carry these values as literals and are checked against this
 * module by src/data/__tests__/rameswaramFacts.test.ts.
 */

export const RAMESWARAM_CONFIRMED_AT = "2026-12-22";

export const RAMESWARAM_ROUTE_OPTIONS = Object.freeze([
  Object.freeze({ id: "via-pudukkottai-karaikudi", via: "Pudukkottai and Karaikudi", distanceKm: 540, hours: 10 }),
  Object.freeze({ id: "via-madurai", via: "Madurai", distanceKm: 610, hours: 11 }),
] as const);

/** Headline option used where a surface can show only one figure (shortest road). */
export const RAMESWARAM_PRIMARY = RAMESWARAM_ROUTE_OPTIONS[0];
export const RAMESWARAM_ALTERNATE = RAMESWARAM_ROUTE_OPTIONS[1];

/** Origins and directions the same figures apply to. */
export const RAMESWARAM_APPLIES_TO = Object.freeze([
  "Chennai → Rameswaram",
  "Chennai Airport (MAA) → Rameswaram",
  "Rameswaram → Chennai",
  "Rameswaram → Chennai Airport (MAA)",
] as const);

export const RAMESWARAM_TEXT = Object.freeze({
  distance: `${RAMESWARAM_PRIMARY.distanceKm} km`,
  duration: `${RAMESWARAM_PRIMARY.hours} hours`,
  /** One sentence naming both road options; identical wherever it is used. */
  options:
    `Chennai or Chennai Airport (MAA) to Rameswaram is ${RAMESWARAM_PRIMARY.distanceKm} km and about ${RAMESWARAM_PRIMARY.hours} hours via ${RAMESWARAM_PRIMARY.via}, ` +
    `or ${RAMESWARAM_ALTERNATE.distanceKm} km and about ${RAMESWARAM_ALTERNATE.hours} hours via ${RAMESWARAM_ALTERNATE.via}. The same distances and times apply on the return journey.`,
});
