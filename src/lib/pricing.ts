/**
 * Central fare engine.
 *
 * Single source of truth for every price quoted anywhere on the site
 * (booking flow, admin editor, tariff page, MCP tools, schema.org offers).
 *
 * Formulas defined by the operator in the July 2026 pricing brief.
 * Do NOT hardcode fare numbers elsewhere — always call calculateFare().
 */

export type FareVehicle = "sedan" | "suv" | "tempo";
export type FareService =
  | "outstation_oneway"
  | "outstation_roundtrip"
  | "airport_transfer"
  | "local_package";

// Normalise upstream vehicle types (DB uses `maxi_cab` for tempo).
export const normalizeVehicle = (v: string): FareVehicle => {
  const key = v.toLowerCase().replace(/[- ]/g, "_");
  if (key === "maxi_cab" || key === "tempo" || key === "tempo_traveller") return "tempo";
  if (key === "suv") return "suv";
  return "sedan";
};

export const normalizeService = (s: string): FareService => {
  const key = s.toLowerCase().replace(/-/g, "_");
  if (key === "outstation_oneway" || key === "outstation_one_way") return "outstation_oneway";
  if (
    key === "outstation_roundtrip" ||
    key === "outstation_round_trip" ||
    key === "fullday"
  )
    return "outstation_roundtrip";
  if (key === "airport_transfer" || key === "airport") return "airport_transfer";
  return "local_package";
};

// ────────────────────────────────────────────────────────────────────────────
// Outstation One-Way
// distance × perKm (+ tempo 30 km dead-mileage) + driverBata + tollEstimate
// ────────────────────────────────────────────────────────────────────────────
export const ONEWAY_RATES: Record<FareVehicle, {
  perKm: number; driverBata: number; toll: number; deadKm: number;
}> = {
  sedan: { perKm: 15, driverBata: 500,  toll: 150, deadKm: 0 },
  suv:   { perKm: 22, driverBata: 600,  toll: 220, deadKm: 0 },
  tempo: { perKm: 23, driverBata: 1000, toll: 400, deadKm: 30 },
};

// ────────────────────────────────────────────────────────────────────────────
// Outstation Round-Trip
// 1 day:   (distance + buffer) × 2 × perKm + bata + toll
// N days:  N × 250 × perKm + bata × N + toll   (250 km/day minimum)
// ────────────────────────────────────────────────────────────────────────────
export const ROUNDTRIP_RATES: Record<FareVehicle, {
  perKm: number; driverBata: number; toll: number; buffer: number; minKmPerDay: number;
}> = {
  sedan: { perKm: 14, driverBata: 500,  toll: 200, buffer: 8,  minKmPerDay: 250 },
  suv:   { perKm: 18, driverBata: 700,  toll: 300, buffer: 10, minKmPerDay: 250 },
  tempo: { perKm: 23, driverBata: 1000, toll: 500, buffer: 15, minKmPerDay: 250 },
};

// ────────────────────────────────────────────────────────────────────────────
// Airport Transfer slabs (untouched — brief did not redefine these)
// ────────────────────────────────────────────────────────────────────────────
export const AIRPORT_SLABS: Record<FareVehicle, { maxKm: number; price: number }[]> = {
  sedan: [
    { maxKm: 10, price: 700 }, { maxKm: 15, price: 800 },
    { maxKm: 20, price: 1000 }, { maxKm: 25, price: 1200 },
    { maxKm: 30, price: 1300 }, { maxKm: 35, price: 1500 },
    { maxKm: 40, price: 1500 }, { maxKm: 45, price: 1600 },
    { maxKm: 50, price: 1700 }, { maxKm: 55, price: 1800 },
    { maxKm: 60, price: 1900 }, { maxKm: 75, price: 2100 },
    { maxKm: 120, price: 2300 },
  ],
  suv: [
    { maxKm: 10, price: 1500 }, { maxKm: 15, price: 1500 },
    { maxKm: 20, price: 1700 }, { maxKm: 25, price: 1700 },
    { maxKm: 30, price: 1700 }, { maxKm: 35, price: 1800 },
    { maxKm: 40, price: 1900 }, { maxKm: 45, price: 2100 },
    { maxKm: 50, price: 2300 }, { maxKm: 55, price: 2500 },
    { maxKm: 60, price: 2900 }, { maxKm: 75, price: 3800 },
    { maxKm: 120, price: 5100 },
  ],
  tempo: [
    { maxKm: 35, price: 3500 }, { maxKm: 40, price: 4000 },
    { maxKm: 45, price: 4500 }, { maxKm: 50, price: 5000 },
    { maxKm: 60, price: 5500 }, { maxKm: 120, price: 7700 },
  ],
};

// ────────────────────────────────────────────────────────────────────────────
// Local Rental Packages (untouched)
// ────────────────────────────────────────────────────────────────────────────
export const LOCAL_PACKAGES: Record<string, Record<FareVehicle, number>> = {
  "4hr-40km":  { sedan: 1300, suv: 2000, tempo: 3500 },
  "5hr-50km":  { sedan: 1550, suv: 2700, tempo: 3500 },
  "6hr-60km":  { sedan: 1800, suv: 2700, tempo: 4000 },
  "7hr-70km":  { sedan: 2050, suv: 3400, tempo: 4500 },
  "8hr-80km":  { sedan: 2300, suv: 3400, tempo: 5000 },
  "9hr-90km":  { sedan: 2550, suv: 3800, tempo: 5500 },
  "10hr-100km":{ sedan: 2800, suv: 3800, tempo: 6000 },
  "11hr-110km":{ sedan: 3050, suv: 4150, tempo: 6500 },
  "12hr-120km":{ sedan: 3300, suv: 4700, tempo: 7000 },
};

export interface FareBreakdown {
  total: number;
  baseFare: number;         // per-km component
  driverBata: number;
  tollEstimate: number;
  billableKm: number;
  perKm: number;
  days: number;
  formula: string;          // human-readable
}

export interface CalculateFareInput {
  serviceType: string;
  vehicleType: string;
  distanceKm: number;
  days?: number;            // outstation round-trip
  packageKey?: string;      // local package
}

/**
 * Calculate fare + full breakdown for any service/vehicle combination.
 * Returns zeros if inputs are missing — never throws.
 */
export const calculateFare = (input: CalculateFareInput): FareBreakdown => {
  const service = normalizeService(input.serviceType);
  const vehicle = normalizeVehicle(input.vehicleType);
  const distance = Math.max(0, Number(input.distanceKm) || 0);

  if (service === "outstation_oneway") {
    const r = ONEWAY_RATES[vehicle];
    const billableKm = distance + r.deadKm;
    const baseFare = Math.round(billableKm * r.perKm);
    const total = baseFare + r.driverBata + r.toll;
    return {
      total, baseFare,
      driverBata: r.driverBata, tollEstimate: r.toll,
      billableKm, perKm: r.perKm, days: 1,
      formula:
        r.deadKm > 0
          ? `(${distance} + ${r.deadKm}) km × ₹${r.perKm} + ₹${r.driverBata} bata + ₹${r.toll} toll`
          : `${distance} km × ₹${r.perKm} + ₹${r.driverBata} bata + ₹${r.toll} toll`,
    };
  }

  if (service === "outstation_roundtrip") {
    const r = ROUNDTRIP_RATES[vehicle];
    const days = Math.max(1, Math.floor(input.days ?? 1));
    let billableKm: number;
    let formula: string;
    if (days === 1) {
      billableKm = (distance + r.buffer) * 2;
      formula = `(${distance} + ${r.buffer}) km × 2 × ₹${r.perKm} + ₹${r.driverBata} bata + ₹${r.toll} toll`;
    } else {
      billableKm = days * r.minKmPerDay;
      formula = `${days} days × 250 km × ₹${r.perKm} + ₹${r.driverBata} × ${days} bata + ₹${r.toll} toll`;
    }
    const baseFare = Math.round(billableKm * r.perKm);
    const bata = r.driverBata * days;
    const total = baseFare + bata + r.toll;
    return {
      total, baseFare,
      driverBata: bata, tollEstimate: r.toll,
      billableKm, perKm: r.perKm, days, formula,
    };
  }

  if (service === "airport_transfer") {
    const slabs = AIRPORT_SLABS[vehicle];
    const slab = slabs.find((s) => distance <= s.maxKm) ?? slabs[slabs.length - 1];
    return {
      total: slab.price, baseFare: slab.price,
      driverBata: 0, tollEstimate: 0,
      billableKm: distance, perKm: 0, days: 1,
      formula: `Airport slab up to ${slab.maxKm} km = ₹${slab.price}`,
    };
  }

  // local_package
  const key = input.packageKey || "6hr-60km";
  const pkg = LOCAL_PACKAGES[key] || LOCAL_PACKAGES["6hr-60km"];
  const price = pkg[vehicle];
  return {
    total: price, baseFare: price,
    driverBata: 0, tollEstimate: 0,
    billableKm: 0, perKm: 0, days: 1,
    formula: `Local package ${key} = ₹${price}`,
  };
};

// ────────────────────────────────────────────────────────────────────────────
// Interstate detection — used to render permit-tax caution banners.
// ────────────────────────────────────────────────────────────────────────────
const NON_TN_STATE_TOKENS = [
  "andhra pradesh", "andhrapradesh", " ap,", " ap ", " ap.",
  "karnataka", " ka,", " ka ",
  "kerala",
  "puducherry", "pondicherry", "pondy",
  "telangana",
  "maharashtra", "goa",
];

const containsAny = (haystack: string, needles: string[]) =>
  needles.some((n) => haystack.includes(n));

const asText = (loc: any): string => {
  if (!loc) return "";
  if (typeof loc === "string") return loc.toLowerCase();
  if (Array.isArray(loc))
    return loc.map((l) => l?.value || l?.address || l?.name || "").join(" ").toLowerCase();
  return String(loc.value || loc.address || loc.name || "").toLowerCase();
};

export const isInterstateTrip = (pickup: any, drop: any): boolean => {
  const text = `${asText(pickup)} | ${asText(drop)}`;
  return containsAny(text, NON_TN_STATE_TOKENS);
};

export const INTERSTATE_NOTICE =
  "This looks like an interstate trip. Please verify state permit & border tax charges before confirming — these are billed at actuals and are not part of the quoted fare.";
