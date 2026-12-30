import { isPondyTempoCorridor, PONDY_TEMPO_ROUNDTRIP } from "./pondyTempoFacts";
import { ekamCorridorFor, ekamVehicleFor } from "./ekamFacts";
/**
 * Route-aware inclusion wording for booking surfaces.
 *
 * Some routes are published by the owner as a FIXED ALL-INCLUSIVE one-way fare
 * (see ALL_INCLUSIVE_ROUTES in src/data/canonicalFacts.ts). Showing the generic
 * "Toll, Parking, Permit not included" line on those routes contradicts the
 * published fare, so booking copy must be selected from here.
 *
 * This module is intentionally dependency-free so lazy booking components can
 * import it without pulling the canonical fact graph into the client bundle.
 * The route list below MUST mirror ALL_INCLUSIVE_ROUTES; the build-time check
 * in scripts/audit-p0-truth-sync.mjs asserts that it does.
 */

/** Matching tokens for the owner-published all-inclusive routes. */
const ALL_INCLUSIVE_PAIRS: Array<[RegExp, RegExp]> = [
  // CHENNAI_TADA
  [/chennai/i, /\btada\b/i],
  // CHENNAI_PONDICHERRY
  [/chennai/i, /pondicherr|puducherr|pondy(?!\s*baz)/i],
  // PONDICHERRY_CHENNAI and CHENNAI_AIRPORT_PONDICHERRY are matched by the
  // pair above (both directions; "Chennai Airport" contains "chennai").
  // CHENNAI_AIRPORT_SRI_CITY
  [/chennai\s*(international\s*)?airport|\bmaa\b/i, /sri\s*city/i],
  // CHENNAI_AIRPORT_TIRUPATI
  [/chennai\s*(international\s*)?airport|\bmaa\b/i, /tirupat[hi]i?/i],
  // CHENNAI_AIRPORT_TIRUMALA
  [/chennai\s*(international\s*)?airport|\bmaa\b/i, /tirumala/i],
  // GUMMIDIPOONDI_TIRUPATI
  [/gummidi\s*poondi/i, /tirupat[hi]i?/i],
  // GUMMIDIPOONDI_TIRUMALA
  [/gummidi\s*poondi/i, /tirumala/i],
  // MAS_SRI_CITY
  [/mgr\s*central|chennai\s*central|\bmas\b|central\s*railway/i, /sri\s*city/i],
  // CBMT_SRI_CITY
  [/koyambedu|\bcmbt\b|\bcmt\b|mofussil\s*bus\s*terminus/i, /sri\s*city/i],
  // KILAMBAKKAM_SRI_CITY
  [/kilambakkam|kcbt|kalaignar\s*centenary/i, /sri\s*city/i],
  // CHENNAI_SRI_CITY
  [/chennai/i, /sri\s*city/i],
  // SULLURUPETA_CHENNAI_CENTRAL
  [/sullur\w*/i, /mgr\s*central|chennai\s*central|\bmas\b|central\s*railway/i],
  // SULLURUPETA_CHENNAI_CENTRAL also covers the owner-confirmed city transfer.
  [/sullur\w*/i, /chennai/i],
  // SULLURUPETA_AIRPORT
  [/sullur\w*/i, /chennai\s*(international\s*)?airport|\bmaa\b|meenambakkam/i],
  // CHENNAI_BANGALORE
  [/chennai/i, /bangalore|bengaluru|\bblr\b/i],
  // CHENNAI_RAMESWARAM / CHENNAI_RAMESWARAM_VIA_MADURAI (one-way only)
  [/\bchennai\b|\bmaa\b|meenambakkam/i, /\bramesh?waram\b/i],
];

export const ALL_INCLUSIVE_NOTE =
  '*This route is published as an all-inclusive one-way fare — toll, permit, GST, parking and driver bata are already included. No hidden charges.';

export const ESTIMATED_FARE_NOTE =
  '*Estimated fare. Toll, parking, interstate permit, heavy luggage, rooftop carrier and waiting charges are billed at actuals where applicable.';

export function isAllInclusiveTrip(from?: string, to?: string, serviceType?: string, vehicle?: string): boolean {
  const a = (from || '').trim();
  const b = (to || '').trim();
  if (!a || !b) return false;
  if (vehicle && /tempo|maxi|travell?er/i.test(vehicle) && ((/chennai|\bmaa\b|meenambakkam/i.test(a) && /pondicherr|puducherr|pondy(?!\s*baz)/i.test(b)) || (/chennai|\bmaa\b|meenambakkam/i.test(b) && /pondicherr|puducherr|pondy(?!\s*baz)/i.test(a))))
    return !serviceType || ["outstation_oneway", "airport_transfer", "outstation_roundtrip"].includes(serviceType.replace(/-/g, "_"));
  // CHENNAI_AIRPORT_EKAM / TIRUPATI_AIRPORT_EKAM / NEMAM_EKAM: exact one-way, vehicle-aware policy.
  if (ekamCorridorFor(a, b)) return (!serviceType || ["outstation_oneway", "airport_transfer"].includes(serviceType.replace(/-/g, "_"))) && !!vehicle && ekamVehicleFor(vehicle) !== null;
  if (/ramesh?waram/i.test(`${a} ${b}`) && serviceType && !["outstation_oneway", "airport_transfer"].includes(serviceType.replace(/-/g, "_"))) return false;
  // Rameswaram's all-inclusive fare is Sedan / SUV only; other categories are estimates.
  if (/ramesh?waram/i.test(`${a} ${b}`) && vehicle && /crysta|premium|maxi|tempo|travell?er|hycross/i.test(vehicle)) return false;
  // CHENNAI_VELLORE: owner-confirmed Sedan / SUV forward one-way fare (Chennai Airport or city origin), all charges included.
  if (/\bvellore\b/i.test(b) && !/\bvellore\b/i.test(a) && /\bchennai\b|\bmaa\b|meenambakkam/i.test(a) && !/chennai|\bmaa\b|meenambakkam/i.test(b))
    return (!serviceType || ["outstation_oneway", "airport_transfer"].includes(serviceType.replace(/-/g, "_"))) && !!vehicle && /sedan|suv|ertiga|carens|innova/i.test(vehicle) && !/crysta|premium|hycross|maxi|tempo|travell?er/i.test(vehicle);
  return ALL_INCLUSIVE_PAIRS.some(
    ([x, y]) => (x.test(a) && y.test(b)) || (x.test(b) && y.test(a)),
  );
}

export function inclusionNoteFor(from?: string, to?: string, serviceType?: string, vehicle?: string): string {
  if (serviceType?.replace(/-/g, "_") === "outstation_roundtrip" && vehicle && /tempo|maxi|travell?er/i.test(vehicle) && isPondyTempoCorridor(from || "", to || ""))
    return PONDY_TEMPO_ROUNDTRIP;
  return isAllInclusiveTrip(from, to, serviceType, vehicle) ? ALL_INCLUSIVE_NOTE : ESTIMATED_FARE_NOTE;
}
