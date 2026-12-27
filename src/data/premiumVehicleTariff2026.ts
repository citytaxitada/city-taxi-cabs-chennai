/**
 * PREMIUM VEHICLE TARIFF 2026 — SINGLE AUTHORITATIVE SOURCE
 *
 * Innova Crysta and Toyota Hycross city-package, airport-transfer and
 * outstation-rental rates, from the owner's "Crysta Car Rental Tariff 2026"
 * and "Hycross Car Rental in Chennai Tariff 2026" sheets (confirmed
 * 2026-09-26).
 *
 * Every Crysta/Hycross package, airport or outstation-rental number shown on
 * the site (tariff page, pricing engine, schema, prerender, llms.txt, MCP)
 * MUST be read from here. `src/lib/pricing.ts` derives its Crysta round-trip
 * rate row, Crysta city airport slab and Crysta local packages from
 * CRYSTA_TARIFF_2026.
 *
 * SCOPE: variable per-km / package trips only. Extras below (carrier, hill,
 * permit, night allowance, toll, parking) NEVER apply to owner-published
 * ALL-INCLUSIVE routes (ALL_INCLUSIVE_ROUTES in src/data/canonicalFacts.ts) —
 * those keep their fixed published totals untouched.
 */

export interface PremiumPackage {
  key: string; // e.g. "5hr-50km"
  hours: number;
  km: number;
  price: number;
}

export interface PremiumVehicleTariff {
  id: "crysta" | "hycross";
  name: string;
  seats: string;
  airportTransfer: number;
  packages: PremiumPackage[];
  outstation: {
    perKm: number;
    minKmPerDay: number;
    driverBataPerDay: number;
  };
  extras: {
    roofCarrier: number;
    hillRoad: number;
    interstatePermit: number;
    nightAllowance: number;
  };
}

export const PREMIUM_TARIFF_CONFIRMED_AT = "2026-09-26";

export const PREMIUM_EXTRAS_WINDOW = "11 PM – 5 AM";
export const PREMIUM_PERMIT_STATES = "Pondicherry / Andhra Pradesh / Kerala / Telangana";
export const PREMIUM_CHARGEABLE_NOTE =
  "Toll, parking, airport placard / meet-and-greet and specific additional services may be charged extra on package and per-km rental trips. These extras never apply to routes published as all-inclusive.";

const EXTRAS = { roofCarrier: 500, hillRoad: 500, interstatePermit: 1200, nightAllowance: 600 } as const;

export const CRYSTA_TARIFF_2026: PremiumVehicleTariff = {
  id: "crysta",
  name: "Toyota Innova Crysta",
  seats: "6+1 standard (7+1 subject to availability)",
  airportTransfer: 2500,
  // 8h/80km, 9h/90km and 10h/100km are one ₹4,300 band: after 8 hours the
  // 10-hour package rule applies.
  packages: [
    // Owner-confirmed 2026-12-27: the entry package is 4 hr / 40 km (replaces 5 hr / 50 km).
    { key: "4hr-40km", hours: 4, km: 40, price: 2500 },
    { key: "8hr-80km", hours: 8, km: 80, price: 4300 },
    { key: "9hr-90km", hours: 9, km: 90, price: 4300 },
    { key: "10hr-100km", hours: 10, km: 100, price: 4300 },
    { key: "15hr-150km", hours: 15, km: 150, price: 6300 },
    { key: "20hr-200km", hours: 20, km: 200, price: 8300 },
  ],
  outstation: { perKm: 21, minKmPerDay: 250, driverBataPerDay: 600 },
  extras: { ...EXTRAS },
};

export const HYCROSS_TARIFF_2026: PremiumVehicleTariff = {
  id: "hycross",
  name: "Toyota Innova Hycross",
  seats: "6+1 / 7+1 (subject to availability)",
  airportTransfer: 3000,
  packages: [
    { key: "5hr-50km", hours: 5, km: 50, price: 3000 },
    { key: "8hr-80km", hours: 8, km: 80, price: 5000 },
    { key: "10hr-100km", hours: 10, km: 100, price: 6000 },
    { key: "15hr-150km", hours: 15, km: 150, price: 8500 },
  ],
  outstation: { perKm: 27, minKmPerDay: 300, driverBataPerDay: 800 },
  extras: { ...EXTRAS },
};

export const PREMIUM_TARIFFS = [CRYSTA_TARIFF_2026, HYCROSS_TARIFF_2026] as const;

/** Smallest published package covering the requested hours (else the largest). */
export function premiumPackageFor(t: PremiumVehicleTariff, packageKey: string): PremiumPackage {
  const exact = t.packages.find((p) => p.key === packageKey);
  if (exact) return exact;
  const hrs = Number(/^(\d+)hr/.exec(packageKey || "")?.[1] || 0);
  return t.packages.find((p) => p.hours >= hrs) ?? t.packages[t.packages.length - 1];
}
