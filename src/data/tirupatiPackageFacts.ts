/**
 * Owner-confirmed Chennai → Tirupati / Tirumala ONE-DAY ROUND-TRIP DARSHAN PACKAGE.
 * Single source for package prices. This is a separate product from the one-way
 * Tirupati fares (canonicalFacts.ts) and from the general per-km tariffs — it
 * must never feed the general fare engine.
 */
export const TIRUPATI_PACKAGE_INCLUDED_KM = 400;
export const TIRUPATI_PACKAGE_TIMEZONE = "Asia/Kolkata";
export const TIRUPATI_PACKAGE_WINDOW = { start: "00:00", end: "23:59" } as const;

export const TIRUPATI_PACKAGES = [
  { key: "sedan", label: "Sedan (Swift Dzire / Aura / Etios)", short: "Sedan", price: 7400, extraPerKm: 14 },
  { key: "suv", label: "SUV (Ertiga / Carens)", short: "SUV", price: 9800, extraPerKm: 18 },
  { key: "crysta", label: "Innova Crysta", short: "Innova Crysta", price: 11500, extraPerKm: 21 },
  { key: "tempo", label: "12-Seater Tempo Traveller", short: "Tempo Traveller", price: 14500, extraPerKm: 24 },
] as const;

export type TirupatiPackageKey = (typeof TIRUPATI_PACKAGES)[number]["key"];

/** Package-day price for a given distance. Additional calendar days are NOT priced here — they are agreed manually. */
export function tirupatiPackageDayFare(key: TirupatiPackageKey, totalKm: number): number {
  const p = TIRUPATI_PACKAGES.find((x) => x.key === key)!;
  return p.price + Math.max(0, totalKm - TIRUPATI_PACKAGE_INCLUDED_KM) * p.extraPerKm;
}

/** No automatic second-day price exists: usage past 23:59 IST needs a mutually agreed quotation. */
export const TIRUPATI_ADDITIONAL_DAY_AUTO_PRICE = null;

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const TIRUPATI_PACKAGE_SUMMARY =
  `Chennai to Tirupati and Tirumala one-day round-trip darshan packages include up to ${TIRUPATI_PACKAGE_INCLUDED_KM} km within one calendar day (00:00–23:59 IST): ` +
  TIRUPATI_PACKAGES.map((p) => `${p.short} ${inr(p.price)}`).join(", ") +
  `. Extra km beyond ${TIRUPATI_PACKAGE_INCLUDED_KM} km: ` +
  TIRUPATI_PACKAGES.map((p) => `${p.short} ₹${p.extraPerKm}/km`).join(", ") +
  `. Usage after 23:59 IST counts as an additional calendar day, priced by the City Cabs team according to your planned usage and agreed with you in advance.`;
