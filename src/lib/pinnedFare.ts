import { isPondyTempoCorridor, PONDY_TEMPO, pondyTempoPrice } from "@/data/pondyTempoFacts";
/**
 * Owner-published (pinned) fare lookup for booking and quotation surfaces.
 *
 * A pinned route has a FIXED published one-way total that must never be
 * overridden by the generic per-km engine. Every number is read from
 * PUBLISHED_PINS / PUBLISHED_DISTANCES in `src/data/canonicalFacts.ts`.
 */

import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";
import { normalizeVehicle, type FareVehicle } from "@/lib/pricing";
import { SULLURUPETA_LEGS, sullurupetaVehicleFor } from "@/data/sullurupetaFacts";
import { isRameswaramCorridor, rameswaramOption } from "@/data/rameswaramFacts";
import { ekamTransferFare } from "@/data/ekamFacts";
import { ownerDirectionalFare } from "@/data/ownerDirectionalFares";

const AIRPORT = /chennai\s*(international\s*)?airport|\bmaa\b|meenambakkam/i;
const GUMMIDIPOONDI = /gummidi\s*poondi|gummidipundi/i;
const SPE_STATION = /(sullur\w*\s*(pet|peta|pettai)?\s*(railway|rly|train)\s*station)|\bspe\s*(railway\s*)?station\b/i;
const SULLURUPETA = /sullur\w*(pet|peta|pettai)?/i;
const SRI_CITY = /sri\s*city/i;
const MAS = /mgr\s*central|chennai\s*central|\bmas\b|central\s*railway/i;
const CBMT = /koyambedu|\bcmbt\b|\bcmt\b|mofussil\s*bus\s*terminus/i;
const KILAMBAKKAM = /kilambakkam|kcbt|kalaignar\s*centenary/i;

/** Ordered matchers — the first match wins, so Tirumala precedes Tirupati. */
const ROUTE_MATCHERS: Array<{ routeId: string; a: RegExp; b: RegExp }> = [
  // ── Gummidipoondi service-area cluster (deterministic, owner-published) ──
  // Declared FIRST so a Gummidipoondi pickup or drop never falls through to a
  // Chennai-origin pin or to the generic per-km engine. Most specific first:
  // Tirumala before Tirupati, railway station before the town, airport before
  // the city.
  { routeId: "GUMMIDIPOONDI_TIRUMALA", a: GUMMIDIPOONDI, b: /tirumala/i },
  { routeId: "GUMMIDIPOONDI_TIRUPATI", a: GUMMIDIPOONDI, b: /tirupat[hi]?i?/i },
  { routeId: "GUMMIDIPOONDI_SULLURUPETA_SPE", a: GUMMIDIPOONDI, b: SPE_STATION },
  { routeId: "GUMMIDIPOONDI_SULLURUPETA", a: GUMMIDIPOONDI, b: SULLURUPETA },
  { routeId: "GUMMIDIPOONDI_AIRPORT", a: GUMMIDIPOONDI, b: AIRPORT },
  { routeId: "GUMMIDIPOONDI_SRI_CITY", a: GUMMIDIPOONDI, b: /sri\s*city/i },
  { routeId: "GUMMIDIPOONDI_TADA", a: GUMMIDIPOONDI, b: /\btada\b/i },
  { routeId: "GUMMIDIPOONDI_PONNERI", a: GUMMIDIPOONDI, b: /ponneri/i },
  { routeId: "GUMMIDIPOONDI_NELLORE", a: GUMMIDIPOONDI, b: /nellore/i },
  { routeId: "GUMMIDIPOONDI_CHENNAI", a: GUMMIDIPOONDI, b: /chennai/i },

  // Sullurupeta corridor (owner-confirmed 2026-10-01). Airport before Central;
  // the SPE station pin above is Gummidipoondi-origin only.
  { routeId: "SULLURUPETA_AIRPORT", a: SULLURUPETA, b: AIRPORT },
  { routeId: "SULLURUPETA_CHENNAI_CENTRAL", a: SULLURUPETA, b: MAS },
  { routeId: "SULLURUPETA_CHENNAI_CENTRAL", a: SULLURUPETA, b: /chennai/i },

  // Chennai terminal ↔ Sri City — before generic Chennai matchers.
  { routeId: "MAS_SRI_CITY", a: MAS, b: SRI_CITY },
  { routeId: "CBMT_SRI_CITY", a: CBMT, b: SRI_CITY },
  { routeId: "KILAMBAKKAM_SRI_CITY", a: KILAMBAKKAM, b: SRI_CITY },

  { routeId: "CHENNAI_AIRPORT_TIRUMALA", a: AIRPORT, b: /tirumala/i },
  { routeId: "CHENNAI_AIRPORT_TIRUPATI", a: AIRPORT, b: /tirupat[hi]?i?/i },
  { routeId: "CHENNAI_AIRPORT_SRI_CITY", a: AIRPORT, b: /sri\s*city/i },
  // Generic Chennai ↔ Sri City (owner Option A, 2026-11-24) — after all terminal/airport pins.
  { routeId: "CHENNAI_SRI_CITY", a: /chennai/i, b: SRI_CITY },
  { routeId: "CHENNAI_TADA", a: /chennai/i, b: /\btada\b/i },
  { routeId: "CHENNAI_PONDICHERRY", a: /chennai/i, b: /pondicherr|puducherr|pondy(?!\s*baz)/i },
  // City-origin legs. Declared AFTER the airport matchers so an airport pickup
  // never falls through to the city fare. Tirumala precedes Tirupati.
  { routeId: "CHENNAI_TIRUMALA", a: /chennai/i, b: /tirumala/i },
  { routeId: "CHENNAI_TIRUPATI", a: /chennai/i, b: /tirupat[hi]?i?/i },
  // Chennai ↔ Bengaluru standard published route (src/data/bangaloreFacts.ts).
  { routeId: "CHENNAI_BANGALORE", a: /chennai/i, b: /bangalore|bengaluru|\bblr\b/i },


];

const asText = (v: unknown): string => {
  if (typeof v === "string") return v;
  if (v == null) return "";
  // Booking panel passes arrays of { value } — use the first filled entry.
  if (Array.isArray(v)) return v.map(asText).find((t) => t.trim()) ?? "";
  const o = v as { label?: string; value?: string };
  return String(o.label ?? o.value ?? "");
};

export function pinnedRouteIdFor(from?: unknown, to?: unknown): string | null {
  const x = asText(from).trim();
  const y = asText(to).trim();
  if (!x || !y) return null;
  // Airport-origin pins apply to the airport → destination direction only when
  // one side is the airport and the other is the destination.
  const hit = ROUTE_MATCHERS.find(
    ({ a, b }) => (a.test(x) && b.test(y)) || (a.test(y) && b.test(x)),
  );
  return hit ? hit.routeId : null;
}

export interface PinnedFare {
  routeId: string;
  total: number;
  distanceKm?: number;
  allInclusive: boolean;
  /** Inclusion wording for owner fares that are not all-inclusive. */
  note?: string;
}

/** Returns the published fare for this trip + vehicle, or null when unpinned. */
export function pinnedFareFor(
  from: unknown,
  to: unknown,
  vehicleType: string,
  serviceType?: string,
  routeOptionId?: string,
  days = 1,
  totalKm = 400,
): PinnedFare | null {
  // Published pins are one-way transfer fares only.
  // Accept both "outstation-oneway" (UI) and "outstation_oneway"; airport
  // transfers are one-way too.
  const st = (serviceType || "").toLowerCase().replace(/-/g, "_");
  if (normalizeVehicle(vehicleType) === "tempo" && isPondyTempoCorridor(asText(from), asText(to))) {
    const total = pondyTempoPrice(st || "outstation_oneway", days, totalKm);
    if (total !== null) return { routeId: "CHENNAI_PONDICHERRY", total, distanceKm: st === "outstation_roundtrip" ? Math.max(totalKm, PONDY_TEMPO.roundTripKm) : PONDY_TEMPO.oneWayKm, allInclusive: true,
      note: st === "outstation_roundtrip" ? "Pondicherry one-day round trip, all-inclusive up to 400 km; beyond 400 km ₹25/km" : "Pondicherry fixed all-inclusive one-way drop" };
  }
  if (st && st !== "outstation_oneway" && st !== "airport_transfer") return null;
  const ekam = ekamTransferFare(asText(from), asText(to), vehicleType, st);
  if (ekam) return ekam;
  if (isRameswaramCorridor(from, to)) {
    const vehicle = normalizeVehicle(vehicleType);
    if (vehicle !== "sedan" && vehicle !== "suv") return null;
    const option = rameswaramOption(routeOptionId);
    return { routeId: option.distanceKm === 610 ? "CHENNAI_RAMESWARAM_VIA_MADURAI" : "CHENNAI_RAMESWARAM", total: option[vehicle], distanceKm: option.distanceKm, allInclusive: true };
  }
  // Owner-confirmed forward-only fares (MAA → Sriperumbudur, Chennai → Madurai, Chennai → Vellore Sedan / SUV).
  const directional = ownerDirectionalFare(asText(from), asText(to), st);
  if (directional) {
    const vehicle = normalizeVehicle(vehicleType);
    const total = vehicle === "sedan" ? directional.sedan : vehicle === "suv" ? directional.suv : undefined;
    // No owner fare for this vehicle (e.g. Vellore Crysta) → normal per-km tariff.
    if (!total) return null;
    return { routeId: directional.routeId, total, distanceKm: directional.distanceKm, allInclusive: directional.allInclusive, note: directional.note };
  }
  const routeId = pinnedRouteIdFor(from, to);
  if (!routeId) return null;
  const leg = SULLURUPETA_LEGS.find((l) => l.routeId === routeId);
  if (leg) {
    const sv = sullurupetaVehicleFor(vehicleType);
    if (!sv) return null;
    return {
      routeId,
      total: leg.fares[sv],
      distanceKm: leg.distanceKm,
      allInclusive: leg.allInclusive,
    };
  }
  const vehicle = normalizeVehicle(vehicleType) as FareVehicle;
  const pin = PUBLISHED_PINS[routeId]?.[vehicle];
  if (!pin) return null;
  return {
    routeId,
    total: pin.fare,
    distanceKm: PUBLISHED_DISTANCES[routeId],
    allInclusive: ALL_INCLUSIVE_ROUTES.has(routeId),
  };
}
