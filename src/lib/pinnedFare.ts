/**
 * Owner-published (pinned) fare lookup for booking and quotation surfaces.
 *
 * A pinned route has a FIXED published one-way total that must never be
 * overridden by the generic per-km engine. Every number is read from
 * PUBLISHED_PINS / PUBLISHED_DISTANCES in `src/data/canonicalFacts.ts`.
 */

import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";
import { normalizeVehicle, type FareVehicle } from "@/lib/pricing";

const AIRPORT = /chennai\s*(international\s*)?airport|\bmaa\b|meenambakkam/i;

/** Ordered matchers — the first match wins, so Tirumala precedes Tirupati. */
const ROUTE_MATCHERS: Array<{ routeId: string; a: RegExp; b: RegExp }> = [
  { routeId: "CHENNAI_AIRPORT_TIRUMALA", a: AIRPORT, b: /tirumala/i },
  { routeId: "CHENNAI_AIRPORT_TIRUPATI", a: AIRPORT, b: /tirupat[hi]?i?/i },
  { routeId: "CHENNAI_AIRPORT_SRI_CITY", a: AIRPORT, b: /sri\s*city/i },
  { routeId: "CHENNAI_PONDICHERRY", a: /chennai/i, b: /pondicherr|puducherr|pondy/i },
  // City-origin legs. Declared AFTER the airport matchers so an airport pickup
  // never falls through to the city fare. Tirumala precedes Tirupati.
  { routeId: "CHENNAI_TIRUMALA", a: /chennai/i, b: /tirumala/i },
  { routeId: "CHENNAI_TIRUPATI", a: /chennai/i, b: /tirupat[hi]?i?/i },


];

const asText = (v: unknown): string =>
  typeof v === "string" ? v : v == null ? "" : String((v as { label?: string; value?: string })?.label ?? (v as { value?: string })?.value ?? "");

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
}

/** Returns the published fare for this trip + vehicle, or null when unpinned. */
export function pinnedFareFor(
  from: unknown,
  to: unknown,
  vehicleType: string,
  serviceType?: string,
): PinnedFare | null {
  // Published pins are one-way transfer fares only.
  if (serviceType && serviceType !== "outstation_oneway") return null;
  const routeId = pinnedRouteIdFor(from, to);
  if (!routeId) return null;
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
