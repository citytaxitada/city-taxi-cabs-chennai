/**
 * CHENNAI / CHENNAI AIRPORT (MAA) ↔ RAMESWARAM — OWNER-CONFIRMED ROUTE FACTS (2026-12-22).
 *
 * The ONLY source of Rameswaram corridor distance and travel time. The same
 * figures apply from Chennai city and from Chennai Airport, in both directions.
 * Owner-confirmed all-inclusive one-way fares also live here; consumers must
 * preserve the chosen road option rather than use the generic per-km engine.
 *
 * allRoutes.ts, routeContent.ts, destinationKnowledge.ts, Tariff.tsx and
 * public/llms.txt carry these values as literals and are checked against this
 * module by src/data/__tests__/rameswaramFacts.test.ts.
 */

export const RAMESWARAM_CONFIRMED_AT = "2026-12-22";

export const RAMESWARAM_ROUTE_OPTIONS = Object.freeze([
  Object.freeze({ id: "via-pudukkottai-karaikudi", via: "Pudukkottai and Karaikudi", distanceKm: 540, hours: 10, sedan: 9500, suv: 13500 }),
  Object.freeze({ id: "via-madurai", via: "Madurai", distanceKm: 610, hours: 11, sedan: 10500, suv: 15000 }),
] as const);

/** Headline option used where a surface can show only one figure (shortest road). */
export const RAMESWARAM_PRIMARY = RAMESWARAM_ROUTE_OPTIONS[0];
export const RAMESWARAM_ALTERNATE = RAMESWARAM_ROUTE_OPTIONS[1];

export type RameswaramOptionId = typeof RAMESWARAM_ROUTE_OPTIONS[number]["id"];
export const RAMESWARAM_INCLUSION = "Inclusive of all charges: cab, fuel, driver allowance, highway tolls, parking, permits and GST. No additional charges for the booked one-way route.";
export const RAMESWARAM_FARE_ANSWER = RAMESWARAM_ROUTE_OPTIONS.map(o =>
  `${o.distanceKm} km via ${o.via} (about ${o.hours} hours): Sedan ₹${o.sedan.toLocaleString("en-IN")}, SUV ₹${o.suv.toLocaleString("en-IN")}.`
).join(" ") + ` ${RAMESWARAM_INCLUSION}`;
export const RAMESWARAM_META_TITLE = "Chennai to Rameswaram Taxi ₹9,500 | All-Inclusive Cab";
export const RAMESWARAM_META_DESCRIPTION = "Chennai to Rameswaram: 540 km via Pudukkottai–Karaikudi ₹9,500/₹13,500; 610 km via Madurai ₹10,500/₹15,000 (Sedan/SUV). All charges included.";

const text = (v: unknown): string => typeof v === "string" ? v : Array.isArray(v)
  ? v.map(text).filter(Boolean).join(" | ") : v && typeof v === "object"
    ? String((v as { value?: string; label?: string; address?: string }).value ?? (v as { label?: string }).label ?? (v as { address?: string }).address ?? "") : "";
/** Only the Chennai/MAA ↔ Rameswaram corridor, never a distance-only match. */
export function isRameswaramCorridor(from: unknown, to: unknown): boolean {
  const a = text(from), b = text(to);
  const chennai = /\bchennai\b|\bmaa\b|meenambakkam/i;
  const rameswaram = /\bramesh?waram\b/i;
  return (chennai.test(a) && !rameswaram.test(a) && rameswaram.test(b) && !chennai.test(b))
    || (chennai.test(b) && !rameswaram.test(b) && rameswaram.test(a) && !chennai.test(a));
}
export function rameswaramOption(id?: string) {
  return RAMESWARAM_ROUTE_OPTIONS.find(o => o.id === id) ?? RAMESWARAM_PRIMARY;
}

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
