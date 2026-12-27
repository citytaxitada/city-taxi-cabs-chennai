/**
 * Central fare engine — SINGLE SOURCE OF TRUTH.
 *
 * Every price shown anywhere on the site (booking flow, admin editor, invoice,
 * WhatsApp quote, tariff page, MCP tools, schema.org offers) MUST be computed
 * by calculateFare(). Never hardcode fares elsewhere.
 *
 * Rate constants below MUST mirror the seed of `public.outstation_pricing`.
 * loadTariff() lets the admin dashboard read/update DB rates at runtime.
 */

import { CRYSTA_TARIFF_2026, premiumPackageFor } from "../data/premiumVehicleTariff2026";

export type FareVehicle = "sedan" | "suv" | "crysta" | "tempo";
export type FareService =
  | "outstation_oneway"
  | "outstation_roundtrip"
  | "airport_transfer"
  | "local_package";

// ─── Normalisation ─────────────────────────────────────────────────────────
export const normalizeVehicle = (v: string): FareVehicle => {
  const key = (v || "").toLowerCase().replace(/[- ]/g, "_");
  if (key === "maxi_cab" || key === "tempo" || key === "tempo_traveller") return "tempo";
  if (key === "crysta" || key === "premium_suv" || key === "innova_crysta") return "crysta";
  if (key === "suv") return "suv";
  return "sedan";
};

export const normalizeService = (s: string): FareService => {
  const key = (s || "").toLowerCase().replace(/-/g, "_");
  if (key === "outstation_oneway" || key === "outstation_one_way") return "outstation_oneway";
  if (key === "outstation_roundtrip" || key === "outstation_round_trip" || key === "fullday")
    return "outstation_roundtrip";
  if (key === "airport_transfer" || key === "airport") return "airport_transfer";
  // Luxury is an outstation one-way product (premium fleet), not a local rental.
  if (key === "luxury") return "outstation_oneway";
  return "local_package";
};

// ─── Rate matrix — mirrors public.outstation_pricing seed ──────────────────
export interface RateRow {
  perKm: number;
  driverBata: number;
  margin: number;
  garageBufferKm: number;
  minKmPerDay: number;
  minBillableKm: number;
  forceRoundTrip: boolean;
}

export const ONEWAY_RATES: Record<FareVehicle, RateRow> = {
  sedan:  { perKm: 15, driverBata: 500,  margin: 150, garageBufferKm: 0,  minKmPerDay: 0,   minBillableKm: 130, forceRoundTrip: false },
  suv:    { perKm: 22, driverBata: 600,  margin: 220, garageBufferKm: 0,  minKmPerDay: 0,   minBillableKm: 130, forceRoundTrip: false },
  // Crysta: 2026 tariff sheet — ₹21/km, 250 km minimum, ₹600/day driver allowance.
  crysta: { perKm: CRYSTA_TARIFF_2026.outstation.perKm, driverBata: CRYSTA_TARIFF_2026.outstation.driverBataPerDay, margin: 200, garageBufferKm: 10, minKmPerDay: 0, minBillableKm: CRYSTA_TARIFF_2026.outstation.minKmPerDay, forceRoundTrip: false },
  tempo:  { perKm: 25, driverBata: 1000, margin: 400, garageBufferKm: 10, minKmPerDay: 0,   minBillableKm: 0,   forceRoundTrip: true  },
};

export const ROUNDTRIP_RATES: Record<FareVehicle, RateRow> = {
  sedan:  { perKm: 14, driverBata: 500,  margin: 200, garageBufferKm: 0,  minKmPerDay: 250, minBillableKm: 0, forceRoundTrip: false },
  suv:    { perKm: 18, driverBata: 700,  margin: 300, garageBufferKm: 10, minKmPerDay: 250, minBillableKm: 0, forceRoundTrip: false },
  crysta: { perKm: CRYSTA_TARIFF_2026.outstation.perKm, driverBata: CRYSTA_TARIFF_2026.outstation.driverBataPerDay, margin: 300, garageBufferKm: 10, minKmPerDay: CRYSTA_TARIFF_2026.outstation.minKmPerDay, minBillableKm: 0, forceRoundTrip: false },
  tempo:  { perKm: 25, driverBata: 1000, margin: 500, garageBufferKm: 10, minKmPerDay: 250, minBillableKm: 0, forceRoundTrip: false },
};

// ─── Airport transfer slabs ────────────────────────────────────────────────
// Crysta and Tempo Traveller ladders: owner-confirmed 2026-12-27.
export const AIRPORT_SLABS: Record<FareVehicle, { maxKm: number; price: number }[]> = {
  sedan: [
    { maxKm: 15, price: 800 }, { maxKm: 20, price: 1000 },
    { maxKm: 25, price: 1200 }, { maxKm: 30, price: 1300 }, { maxKm: 35, price: 1500 },
    { maxKm: 40, price: 1500 }, { maxKm: 45, price: 1600 }, { maxKm: 50, price: 1700 },
    { maxKm: 55, price: 1800 }, { maxKm: 60, price: 1900 }, { maxKm: 75, price: 2100 },
    { maxKm: 120, price: 2300 },
  ],
  suv: [
    { maxKm: 10, price: 1500 }, { maxKm: 15, price: 1500 }, { maxKm: 20, price: 1700 },
    { maxKm: 25, price: 1700 }, { maxKm: 30, price: 1700 }, { maxKm: 35, price: 1800 },
    { maxKm: 40, price: 1900 }, { maxKm: 45, price: 2100 }, { maxKm: 50, price: 2300 },
    { maxKm: 55, price: 2500 }, { maxKm: 60, price: 2900 }, { maxKm: 75, price: 3800 },
    { maxKm: 120, price: 5100 },
  ],
  // First slab is the tariff sheet's city airport transfer figure.
  crysta: [
    { maxKm: 10, price: CRYSTA_TARIFF_2026.airportTransfer }, { maxKm: 15, price: 2500 }, { maxKm: 20, price: 2500 },
    { maxKm: 25, price: 2900 }, { maxKm: 30, price: 3200 }, { maxKm: 35, price: 3600 },
    { maxKm: 40, price: 4300 }, { maxKm: 45, price: 4300 }, { maxKm: 50, price: 4700 },
    { maxKm: 55, price: 4700 }, { maxKm: 60, price: 5400 }, { maxKm: 75, price: 6300 },
    { maxKm: 120, price: 6300 },
  ],
  tempo: [
    { maxKm: 10, price: 3500 }, { maxKm: 15, price: 3500 }, { maxKm: 20, price: 3500 },
    { maxKm: 25, price: 4000 }, { maxKm: 30, price: 4500 }, { maxKm: 35, price: 4500 },
    { maxKm: 40, price: 5000 }, { maxKm: 45, price: 5000 }, { maxKm: 50, price: 5600 },
    { maxKm: 55, price: 5600 }, { maxKm: 60, price: 6200 }, { maxKm: 75, price: 7700 },
    { maxKm: 120, price: 7700 },
  ],
};

// ─── Local rental packages (unchanged) ─────────────────────────────────────
// Crysta local packages come ONLY from CRYSTA_TARIFF_2026 (4/8/9/10/15/20 hr);
// the generic ladder below covers sedan / SUV / tempo.
// Owner-confirmed 2026-12-27 (2027 rate card): SUV rises ₹350 per level from
// 5 hr; Tempo Traveller 8 hr ₹7,000. Over 8 hr is billed as the
// 12 hr / 120 km package at ₹10,500 (including 9 / 10 / 11 hr).
type GenericVehicle = Exclude<FareVehicle, "crysta">;
export interface LocalPackagePrices { sedan: number; suv: number; tempo?: number }
export const LOCAL_PACKAGES: Record<string, LocalPackagePrices> = {
  "4hr-40km":  { sedan: 1300, suv: 2000, tempo: 3500 },
  "5hr-50km":  { sedan: 1550, suv: 2350, tempo: 3500 },
  "6hr-60km":  { sedan: 1800, suv: 2700, tempo: 4000 },
  "7hr-70km":  { sedan: 2050, suv: 3050, tempo: 4500 },
  "8hr-80km":  { sedan: 2300, suv: 3300, tempo: 7000 },
  "9hr-90km":  { sedan: 2550, suv: 3650, tempo: 10500 },
  "10hr-100km":{ sedan: 2800, suv: 4000, tempo: 10500 },
  "11hr-110km":{ sedan: 3050, suv: 4350, tempo: 10500 },
  "12hr-120km":{ sedan: 3300, suv: 4700, tempo: 10500 },
};

export const LOCAL_QUOTE_ON_REQUEST = "Quote on request";

/** True when this vehicle has no published price for the package. */
export const isLocalQuoteOnly = (vehicleType: string, packageKey?: string): boolean => {
  const v = normalizeVehicle(vehicleType);
  if (v === "crysta" || !packageKey) return false;
  const pkg = LOCAL_PACKAGES[packageKey];
  return !!pkg && pkg[v as GenericVehicle] == null;
};

/** Published price for the package, or the next published package for that
 *  vehicle when none exists — never a lower figure than a longer package. */
const localPackagePrice = (vehicle: GenericVehicle, packageKey: string): { key: string; price: number } => {
  const keys = Object.keys(LOCAL_PACKAGES);
  const start = keys.indexOf(packageKey) >= 0 ? keys.indexOf(packageKey) : keys.indexOf("6hr-60km");
  for (let i = start; i < keys.length; i++) {
    const price = LOCAL_PACKAGES[keys[i]][vehicle];
    if (price != null) return { key: keys[i], price };
  }
  const last = keys[keys.length - 1];
  return { key: last, price: LOCAL_PACKAGES[last][vehicle] as number };
};

// Owner-confirmed local package progression beyond 12 hr / 120 km (sedan/SUV
// only — no Tempo step is confirmed). Each package level adds 1 hr AND 10 km;
// exceeding either limit advances one level, never two for the same level.
export const LOCAL_PACKAGE_STEP: Record<"sedan" | "suv", number> = { sedan: 250, suv: 350 };

/** Owner-approved notice: the online booking form never extends past 12 hr / 120 km;
 *  excess usage is calculated and confirmed manually by operations. */
export const LOCAL_BOOKING_LIMIT_NOTICE =
  "Bookings include up to 12 hours and 120 km. If either limit is exceeded, additional usage will be calculated separately according to the applicable tariff and confirmed by our operations team.";

/** When a local quote uses a different package than the customer selected
 *  (Premium SUV has no 12 hr / 120 km package), returns the disclosure text. */
export const quotedLocalPackageNote = (
  vehicleType: string,
  selectedPackageKey?: string,
): { quotedKey: string; label: string; note: string } | null => {
  if (!selectedPackageKey) return null;
  if (normalizeVehicle(vehicleType) === "tempo" && ["9hr-90km", "10hr-100km", "11hr-110km"].includes(selectedPackageKey)) {
    return {
      quotedKey: "12hr-120km",
      label: "12 hours / 120 km",
      note: "Tempo Traveller bookings over 8 hours are billed as the 12 hours / 120 km package at ₹10,500.",
    };
  }
  if (normalizeVehicle(vehicleType) !== "crysta") return null;
  const p = premiumPackageFor(CRYSTA_TARIFF_2026, selectedPackageKey);
  if (p.key === selectedPackageKey) return null;
  const label = `${p.hours} hours / ${p.km} km`;
  const sel = selectedPackageKey.replace(/^(\d+)hr-(\d+)km$/, "$1 hours / $2 km");
  return {
    quotedKey: p.key,
    label,
    note: `Package: ${label}. Premium SUV has no ${sel} package, so it is quoted using its next applicable package of ${label}.`,
  };
};

export const resolveLocalPackageProgression = (
  vehicle: "sedan" | "suv",
  hours: number,
  km: number,
): { levels: number; hours: number; km: number; price: number } => {
  const base = LOCAL_PACKAGES["12hr-120km"][vehicle];
  const levels = Math.max(0, Math.ceil(hours - 12), Math.ceil((km - 120) / 10));
  return { levels, hours: 12 + levels, km: 120 + levels * 10, price: base + levels * LOCAL_PACKAGE_STEP[vehicle] };
};

// ─── Types ─────────────────────────────────────────────────────────────────
export interface LineItem { label: string; value: string; }

export interface FareBreakdown {
  total: number;
  baseFare: number;         // distance-charge component
  driverBata: number;
  tollEstimate: number;     // kept for back-compat, always 0 under new model
  margin: number;           // "Operational Charges" / "Premium Vehicle Charges"
  billableKm: number;
  perKm: number;
  days: number;
  formula: string;
  lineItems: LineItem[];
  autoRoundTrip: boolean;
  effectiveTripType: "one_way" | "round_trip" | "airport" | "local";
}

export interface CalculateFareInput {
  serviceType: string;
  vehicleType: string;
  distanceKm: number;
  days?: number;
  packageKey?: string;
}

// ─── Formatting helpers ────────────────────────────────────────────────────
const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const marginLabel = (v: FareVehicle) =>
  v === "crysta" ? "Premium Vehicle Charges" : "Operational Charges";

// ─── Core calculator ───────────────────────────────────────────────────────
export const calculateFare = (input: CalculateFareInput): FareBreakdown => {
  let service = normalizeService(input.serviceType);
  const vehicle = normalizeVehicle(input.vehicleType);
  const distance = Math.max(0, Number(input.distanceKm) || 0);

  // Tempo one-way → auto-switch to round-trip pricing (still called "one-way" service).
  let autoRoundTrip = false;
  if (service === "outstation_oneway" && ONEWAY_RATES[vehicle].forceRoundTrip) {
    // Tempo one-way is billed as a round trip with 10 km total garage allowance.
    const r = ONEWAY_RATES[vehicle];
    const billableKm = distance * 2 + r.garageBufferKm;
    const baseFare = Math.round(billableKm * r.perKm);
    const total = baseFare + r.driverBata + r.margin;
    autoRoundTrip = true;
    return {
      total, baseFare,
      driverBata: r.driverBata, tollEstimate: 0, margin: r.margin,
      billableKm, perKm: r.perKm, days: 1,
      formula: `(${distance} × 2 + ${r.garageBufferKm}) km × ₹${r.perKm} + ₹${r.driverBata} driver + ₹${r.margin} operational`,
      autoRoundTrip: true,
      effectiveTripType: "round_trip",
      lineItems: [
        { label: "Base Distance", value: `${distance.toFixed(0)} km × 2 + ${r.garageBufferKm} km garage = ${billableKm} km` },
        { label: "Rate", value: `${inr(r.perKm)}/km` },
        { label: "Distance Charges", value: inr(baseFare) },
        { label: "Driver Allowance", value: inr(r.driverBata) },
        { label: marginLabel(vehicle), value: inr(r.margin) },
      ],
    };
  }

  if (service === "outstation_oneway") {
    const r = ONEWAY_RATES[vehicle];
    const billableKm = Math.max(distance + r.garageBufferKm, r.minBillableKm);
    const baseFare = Math.round(billableKm * r.perKm);
    const total = baseFare + r.driverBata + r.margin;
    const distanceLabel = r.minBillableKm > 0 && distance < r.minBillableKm
      ? `${distance.toFixed(0)} km (min ${r.minBillableKm} km applied)`
      : r.garageBufferKm > 0
        ? `${distance.toFixed(0)} + ${r.garageBufferKm} km buffer = ${billableKm} km`
        : `${distance.toFixed(0)} km`;
    return {
      total, baseFare,
      driverBata: r.driverBata, tollEstimate: 0, margin: r.margin,
      billableKm, perKm: r.perKm, days: 1,
      formula: `${billableKm} km × ₹${r.perKm} + ₹${r.driverBata} driver + ₹${r.margin} operational`,
      autoRoundTrip: false,
      effectiveTripType: "one_way",
      lineItems: [
        { label: "Base Distance", value: distanceLabel },
        { label: "Rate", value: `${inr(r.perKm)}/km` },
        { label: "Distance Charges", value: inr(baseFare) },
        { label: "Driver Allowance", value: inr(r.driverBata) },
        { label: marginLabel(vehicle), value: inr(r.margin) },
      ],
    };
  }

  if (service === "outstation_roundtrip") {
    const r = ROUNDTRIP_RATES[vehicle];
    const days = Math.max(1, Math.floor(input.days ?? 1));
    let billableKm: number;
    let distanceLabel: string;
    if (days === 1) {
      billableKm = distance * 2 + r.garageBufferKm;
      distanceLabel = `${distance.toFixed(0)} km × 2 + ${r.garageBufferKm} km total garage = ${billableKm} km`;
    } else {
      billableKm = days * r.minKmPerDay;
      distanceLabel = `${days} days × ${r.minKmPerDay} km minimum = ${billableKm} km`;
    }
    const baseFare = Math.round(billableKm * r.perKm);
    const bata = r.driverBata * days;
    const total = baseFare + bata + r.margin;
    return {
      total, baseFare,
      driverBata: bata, tollEstimate: 0, margin: r.margin,
      billableKm, perKm: r.perKm, days,
      formula: `${billableKm} km × ₹${r.perKm} + ₹${r.driverBata} × ${days} driver + ₹${r.margin} operational`,
      autoRoundTrip: false,
      effectiveTripType: "round_trip",
      lineItems: [
        { label: "Base Distance", value: distanceLabel },
        { label: "Rate", value: `${inr(r.perKm)}/km` },
        { label: "Distance Charges", value: inr(baseFare) },
        { label: `Driver Allowance${days > 1 ? ` × ${days} days` : ""}`, value: inr(bata) },
        { label: marginLabel(vehicle), value: inr(r.margin) },
      ],
    };
  }

  if (service === "airport_transfer") {
    const slabs = AIRPORT_SLABS[vehicle];
    const slab = slabs.find((s) => distance <= s.maxKm) ?? slabs[slabs.length - 1];
    return {
      total: slab.price, baseFare: slab.price,
      driverBata: 0, tollEstimate: 0, margin: 0,
      billableKm: distance, perKm: 0, days: 1,
      formula: `Airport transfer slab up to ${slab.maxKm} km = ${inr(slab.price)}`,
      autoRoundTrip: false,
      effectiveTripType: "airport",
      lineItems: [
        { label: "Airport slab", value: `up to ${slab.maxKm} km` },
        { label: "Fare", value: inr(slab.price) },
      ],
    };
  }

  // local_package
  let key = input.packageKey || "6hr-60km";
  let price: number;
  if (vehicle === "crysta") {
    const p = premiumPackageFor(CRYSTA_TARIFF_2026, key);
    key = p.key;
    price = p.price;
  } else {
    const p = localPackagePrice(vehicle, key);
    key = p.key;
    price = p.price;
  }
  if (vehicle === "tempo" && ["9hr-90km", "10hr-100km", "11hr-110km"].includes(key)) key = "12hr-120km";
  return {
    total: price, baseFare: price,
    driverBata: 0, tollEstimate: 0, margin: 0,
    billableKm: 0, perKm: 0, days: 1,
    formula: `Local package ${key} = ${inr(price)}`,
    autoRoundTrip: false,
    effectiveTripType: "local",
    lineItems: [
      { label: "Package", value: key.replace("-", " / ") },
      { label: "Fare", value: inr(price) },
    ],
  };
};

// ─── Interstate detection — used to render permit-tax caution banner ───────
const NON_TN_STATE_TOKENS = [
  "andhra pradesh", "andhrapradesh", " ap,", " ap ", " ap.",
  "karnataka", " ka,", " ka ",
  "kerala",
  "puducherry", "pondicherry", "pondy",
  "telangana",
  "maharashtra", "goa",
];

const asText = (loc: unknown): string => {
  if (!loc) return "";
  if (typeof loc === "string") return loc.toLowerCase();
  if (Array.isArray(loc))
    return loc.map((l) => (l && typeof l === "object" ? ((l as Record<string, unknown>).value || (l as Record<string, unknown>).address || (l as Record<string, unknown>).name || "") : String(l ?? ""))).join(" ").toLowerCase();
  const o = loc as Record<string, unknown>;
  return String(o.value || o.address || o.name || "").toLowerCase();
};

export const isInterstateTrip = (pickup: unknown, drop: unknown): boolean => {
  const text = `${asText(pickup)} | ${asText(drop)}`;
  return NON_TN_STATE_TOKENS.some((n) => text.includes(n));
};

export const INTERSTATE_NOTICE =
  "Interstate permit charges, state entry taxes or special road taxes (if applicable) are extra and vary depending on government regulations. Our team will confirm these charges before booking confirmation.";

// ─── DB loader (admin editor uses this; UI falls back to constants) ────────
export interface TariffRow {
  trip_type: "one_way" | "round_trip";
  vehicle_type: string;
  per_km: number;
  driver_bata: number;
  margin: number;
  garage_buffer_km: number;
  min_km_per_day: number;
  min_billable_km: number;
  force_round_trip: boolean;
  is_active: boolean;
}

/**
 * Overlay DB rates on top of the in-code constants at runtime.
 * Call once at app boot; safe to call again after admin edits.
 */
export const applyTariffOverride = (rows: TariffRow[]) => {
  for (const row of rows) {
    if (!row.is_active) continue;
    const v = normalizeVehicle(row.vehicle_type);
    const target = row.trip_type === "one_way" ? ONEWAY_RATES : ROUNDTRIP_RATES;
    target[v] = {
      perKm: Number(row.per_km),
      driverBata: Number(row.driver_bata),
      margin: Number(row.margin),
      garageBufferKm: Number(row.garage_buffer_km),
      minKmPerDay: Number(row.min_km_per_day),
      minBillableKm: Number(row.min_billable_km),
      forceRoundTrip: Boolean(row.force_round_trip),
    };
  }
};
