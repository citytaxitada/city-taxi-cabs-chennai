/**
 * Owner-confirmed one-way fares (2026-12-22) that apply in ONE direction only
 * and are NOT all-inclusive. The booking quote (src/lib/pinnedFare.ts) and the
 * Madurai route FAQ read them here; they are not page-level published pins.
 */
export const OWNER_DIRECTIONAL_FARES = Object.freeze({
  CHENNAI_AIRPORT_SRIPERUMBUDUR: Object.freeze({
    routeId: "CHENNAI_AIRPORT_SRIPERUMBUDUR",
    distanceKm: 35,
    duration: "about 1 hour 20 minutes",
    sedan: 1300,
    suv: 1800,
    /** Airport pickups only — a per-km one-way booking keeps the normal tariff. */
    services: ["airport_transfer"] as readonly string[],
    note: "Owner-confirmed airport pickup fare (35 km) — airport parking and tolls extra at actuals",
  }),
  CHENNAI_MADURAI: Object.freeze({
    routeId: "CHENNAI_MADURAI",
    distanceKm: 460,
    duration: "7.5 hours",
    sedan: 8500,
    suv: 12000,
    services: ["", "outstation_oneway", "airport_transfer"] as readonly string[],
    note: "Owner-confirmed one-way fare (460 km) — driver allowance included; highway tolls extra at actuals",
  }),
});

export type OwnerDirectionalFare = typeof OWNER_DIRECTIONAL_FARES[keyof typeof OWNER_DIRECTIONAL_FARES];

const AIRPORT = /chennai\s*(international\s*)?airport|\bmaa\b|meenambakkam/i;
const CHENNAI = /\bchennai\b|\bmaa\b|meenambakkam/i;
const SRIPERUMBUDUR = /sriperumb[uo]d[uo]r/i;
const MADURAI = /\bmadurai\b/i;

/** Forward direction only: pickup must be the origin and drop the destination. */
export function ownerDirectionalFare(from: string, to: string, serviceType = ""): OwnerDirectionalFare | null {
  const st = serviceType.toLowerCase().replace(/-/g, "_");
  const f = OWNER_DIRECTIONAL_FARES;
  if (AIRPORT.test(from) && !SRIPERUMBUDUR.test(from) && SRIPERUMBUDUR.test(to) && !AIRPORT.test(to))
    return f.CHENNAI_AIRPORT_SRIPERUMBUDUR.services.includes(st) ? f.CHENNAI_AIRPORT_SRIPERUMBUDUR : null;
  if (CHENNAI.test(from) && !MADURAI.test(from) && MADURAI.test(to) && !CHENNAI.test(to))
    return f.CHENNAI_MADURAI.services.includes(st) ? f.CHENNAI_MADURAI : null;
  return null;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const MADURAI_FARE_ANSWER =
  `Chennai to Madurai one-way cab fare is ${inr(OWNER_DIRECTIONAL_FARES.CHENNAI_MADURAI.sedan)} for Sedan and ${inr(OWNER_DIRECTIONAL_FARES.CHENNAI_MADURAI.suv)} for SUV. Driver allowance is included; highway tolls are extra at actuals. The fare is confirmed at booking.`;
