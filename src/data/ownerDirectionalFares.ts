/**
 * Owner-confirmed one-way fares that apply in ONE direction only and are not
 * route-wide all-inclusive pins (2026-12-22: MAA → Sriperumbudur, Chennai →
 * Madurai; 2026-12-27: Chennai Airport or Chennai city → Vellore, Sedan and SUV, all charges included).
 * The booking quote (src/lib/pinnedFare.ts), the canonical route facts and the
 * route FAQs read them here; they are not page-level published pins.
 */
export interface OwnerDirectionalFare {
  routeId: string;
  distanceKm: number;
  duration: string;
  sedan: number;
  /** Absent when the owner fare covers Sedan only — SUV keeps the per-km tariff. */
  suv?: number;
  /** True only when the owner stated the fare includes all charges. */
  allInclusive: boolean;
  services: readonly string[];
  note: string;
}

export const OWNER_DIRECTIONAL_FARES: Readonly<Record<"CHENNAI_AIRPORT_SRIPERUMBUDUR" | "CHENNAI_MADURAI" | "CHENNAI_VELLORE", OwnerDirectionalFare>> = Object.freeze({
  CHENNAI_AIRPORT_SRIPERUMBUDUR: Object.freeze({
    routeId: "CHENNAI_AIRPORT_SRIPERUMBUDUR",
    distanceKm: 35,
    duration: "about 1 hour 20 minutes",
    sedan: 1300,
    suv: 1800,
    allInclusive: false,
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
    allInclusive: false,
    services: ["", "outstation_oneway", "airport_transfer"] as readonly string[],
    note: "Owner-confirmed one-way fare (460 km) — driver allowance included; highway tolls extra at actuals",
  }),
  // Chennai Airport or Chennai city → Vellore, Sedan and SUV. Crysta and Tempo keep the per-km tariff.
  CHENNAI_VELLORE: Object.freeze({
    routeId: "CHENNAI_VELLORE",
    distanceKm: 140,
    duration: "3 hours",
    sedan: 2800,
    suv: 3900,
    allInclusive: true,
    services: ["", "outstation_oneway", "airport_transfer"] as readonly string[],
    note: "Owner-confirmed one-way fare from Chennai Airport or Chennai city (140 km) — inclusive of all charges",
  }),
});

const AIRPORT = /chennai\s*(international\s*)?airport|\bmaa\b|meenambakkam/i;
const CHENNAI = /\bchennai\b|\bmaa\b|meenambakkam/i;
const SRIPERUMBUDUR = /sriperumb[uo]d[uo]r/i;
const MADURAI = /\bmadurai\b/i;
const VELLORE = /\bvellore\b/i;

/** Forward direction only: pickup must be the origin and drop the destination. */
export function ownerDirectionalFare(from: string, to: string, serviceType = ""): OwnerDirectionalFare | null {
  const st = serviceType.toLowerCase().replace(/-/g, "_");
  const f = OWNER_DIRECTIONAL_FARES;
  if (AIRPORT.test(from) && !SRIPERUMBUDUR.test(from) && SRIPERUMBUDUR.test(to) && !AIRPORT.test(to))
    return f.CHENNAI_AIRPORT_SRIPERUMBUDUR.services.includes(st) ? f.CHENNAI_AIRPORT_SRIPERUMBUDUR : null;
  if (CHENNAI.test(from) && !MADURAI.test(from) && MADURAI.test(to) && !CHENNAI.test(to))
    return f.CHENNAI_MADURAI.services.includes(st) ? f.CHENNAI_MADURAI : null;
  if (CHENNAI.test(from) && !VELLORE.test(from) && VELLORE.test(to) && !CHENNAI.test(to))
    return f.CHENNAI_VELLORE.services.includes(st) ? f.CHENNAI_VELLORE : null;
  return null;
}

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const MADURAI_FARE_ANSWER =
  `Chennai to Madurai one-way cab fare is ${inr(OWNER_DIRECTIONAL_FARES.CHENNAI_MADURAI.sedan)} for Sedan and ${inr(OWNER_DIRECTIONAL_FARES.CHENNAI_MADURAI.suv)} for SUV. Driver allowance is included; highway tolls are extra at actuals. The fare is confirmed at booking.`;

export const VELLORE_FARE_ANSWER =
  `Chennai to Vellore one-way cab fare, from Chennai Airport or Chennai city, is ${inr(OWNER_DIRECTIONAL_FARES.CHENNAI_VELLORE.sedan)} for Sedan and ${inr(OWNER_DIRECTIONAL_FARES.CHENNAI_VELLORE.suv!)} for SUV, inclusive of all charges — toll, parking, driver allowance and GST. Innova Crysta and Tempo Traveller are quoted on the per-km tariff, with tolls and parking at actuals. The fare is confirmed at booking.`;
