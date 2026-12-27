/**
 * /tariff local-package summary — SHARED by the React page (src/pages/Tariff.tsx)
 * and the build-time prerender (scripts/vite-plugin-prerender.mjs loads this
 * module via ssrLoadModule). Every ₹, hour, km and capacity value is read from
 * the canonical modules; nothing here is a second price registry.
 */
import { AIRPORT_SLABS, LOCAL_PACKAGES, LOCAL_PACKAGE_STEP, ONEWAY_RATES, ROUNDTRIP_RATES } from "../lib/pricing";
import { CRYSTA_TARIFF_2026 } from "./premiumVehicleTariff2026";
import { FLEET_CATEGORIES } from "./vehicleCapacity";
import { RATE_CARD_2027 } from "./rateCard";
import { VELLORE_FARE_ANSWER } from "./ownerDirectionalFares";
import { HYCROSS_TARIFF_2026 } from "./premiumVehicleTariff2026";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

const BASE = LOCAL_PACKAGES["12hr-120km"];
const crystaPkg = CRYSTA_TARIFF_2026.packages.find((p) => p.key === "15hr-150km");
if (!crystaPkg) throw new Error("Crysta 15hr-150km package missing from CRYSTA_TARIFF_2026");

export interface LocalPackageRow {
  id: string;
  vehicle: "Sedan" | "SUV" | "Tempo Traveller" | "Innova Crysta";
  hours: number;
  km: number;
  price: number;
  note: string;
}

/** Approved progression wording — verbatim, owner-approved. */
export const LOCAL_PROGRESSION_TEXT =
  `For local full-day packages, exceeding either 12 hours or 120 km moves the booking to the next applicable package level. Each additional level costs ${inr(LOCAL_PACKAGE_STEP.sedan)} for a Sedan or ${inr(LOCAL_PACKAGE_STEP.suv)} for an SUV and covers an additional 1 hour and 10 km. If both limits are exceeded within the same level, only one increment applies. Additional usage is calculated and confirmed by our operations team.`;

export const LOCAL_BOOKING_FORM_NOTE =
  "The online booking form covers up to 12 hours / 120 km only — additional usage is never collected online.";

export const LOCAL_POLICY_DISCLOSURES = [
  "No additional driver bata is charged on local packages.",
  "Applicable tolls, parking and tourist entry charges are additional at actuals.",
  "Applicable airport pickup charges are additional at actuals.",
] as const;

export const LOCAL_CAPACITY = {
  sedan: FLEET_CATEGORIES.sedan.recommendedPassengers,
  suv: FLEET_CATEGORIES.suv.recommendedPassengers,
  tempo: FLEET_CATEGORIES.tempo.recommendedPassengers,
  crysta: FLEET_CATEGORIES.crysta.recommendedPassengers,
} as const;

/** The six customer-facing local package offers. No Tempo extension fare exists. */
export const LOCAL_PACKAGE_ROWS: LocalPackageRow[] = [
  { id: "sedan-12h", vehicle: "Sedan", hours: 12, km: 120, price: BASE.sedan, note: "Base full-day package" },
  { id: "sedan-13h", vehicle: "Sedan", hours: 13, km: 130, price: BASE.sedan + LOCAL_PACKAGE_STEP.sedan, note: "Next package level (one additional level), confirmed by operations" },
  { id: "suv-12h", vehicle: "SUV", hours: 12, km: 120, price: BASE.suv, note: "Base full-day package" },
  { id: "suv-13h", vehicle: "SUV", hours: 13, km: 130, price: BASE.suv + LOCAL_PACKAGE_STEP.suv, note: "Next package level (one additional level), confirmed by operations" },
  { id: "tempo-12h", vehicle: "Tempo Traveller", hours: 12, km: 120, price: BASE.tempo, note: "Longer journeys require a custom quotation" },
  { id: "crysta-15h", vehicle: "Innova Crysta", hours: crystaPkg.hours, km: crystaPkg.km, price: crystaPkg.price, note: "Premium SUV package — 15 hours / 150 km, not a 12 hours / 120 km package" },
];

/** Outstation per-km scopes for schema — round-trip-only vehicles get no one-way offer. */
export const OUTSTATION_SCOPES = {
  sedan: { oneWay: { perKm: ONEWAY_RATES.sedan.perKm, minKm: ONEWAY_RATES.sedan.minBillableKm }, roundTrip: { perKm: ROUNDTRIP_RATES.sedan.perKm, minKmPerDay: ROUNDTRIP_RATES.sedan.minKmPerDay } },
  suv: { oneWay: { perKm: ONEWAY_RATES.suv.perKm, minKm: ONEWAY_RATES.suv.minBillableKm }, roundTrip: { perKm: ROUNDTRIP_RATES.suv.perKm, minKmPerDay: ROUNDTRIP_RATES.suv.minKmPerDay } },
  crysta: { oneWay: null, roundTrip: { perKm: ROUNDTRIP_RATES.crysta.perKm, minKmPerDay: ROUNDTRIP_RATES.crysta.minKmPerDay } },
  tempo: { oneWay: null, roundTrip: { perKm: ROUNDTRIP_RATES.tempo.perKm, minKmPerDay: ROUNDTRIP_RATES.tempo.minKmPerDay } },
} as const;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const capacityFor = (v: LocalPackageRow["vehicle"]) =>
  v === "Sedan" ? LOCAL_CAPACITY.sedan : v === "SUV" ? LOCAL_CAPACITY.suv : v === "Tempo Traveller" ? LOCAL_CAPACITY.tempo : LOCAL_CAPACITY.crysta;

/** Static, visible HTML for the prerendered /tariff document (no JS needed). */
export function renderTariffLocalSummaryHtml(): string {
  const th = 'style="text-align:left;padding:0.5rem;border-bottom:1px solid #e5e7eb"';
  const td = 'style="padding:0.5rem;border-bottom:1px solid #f3f4f6"';
  const rows = LOCAL_PACKAGE_ROWS.map((r) =>
    `<tr><td ${td}>${esc(r.vehicle)}</td><td ${td}>${r.hours} hours</td><td ${td}>${r.km} km</td><td ${td}><strong>${inr(r.price)}</strong></td><td ${td}>${capacityFor(r.vehicle)}</td><td ${td}>${esc(r.note)}</td></tr>`,
  ).join("");
  return `<section id="local-chennai-summary" aria-labelledby="local-chennai-summary-h" style="margin:1.5rem 0;color:#374151;line-height:1.6">
<h2 id="local-chennai-summary-h" style="font-size:1.5rem;font-weight:700;color:#1e3a5f;margin:0 0 0.75rem">Local Chennai Car Rental Packages</h2>
<h3 style="font-size:1.125rem;font-weight:600;margin:1rem 0 0.5rem">Sedan and SUV full-day packages</h3>
<p style="margin:0 0 0.5rem">Sedan seats up to ${LOCAL_CAPACITY.sedan} passengers and SUV up to ${LOCAL_CAPACITY.suv} passengers, excluding the driver.</p>
<h3 style="font-size:1.125rem;font-weight:600;margin:1rem 0 0.5rem">Tempo Traveller and Innova Crysta packages</h3>
<p style="margin:0 0 0.5rem">Tempo Traveller seats up to ${LOCAL_CAPACITY.tempo} passengers and Innova Crysta up to ${LOCAL_CAPACITY.crysta}, excluding the driver. Tempo Traveller bookings over 8 hours (including 9, 10 and 11 hours) are strictly billed as the 12 hr / 120 km package at ${inr(BASE.tempo)}. Journeys beyond 12 hours / 120 km require a custom quotation. The Innova Crysta local package is 15 hours / 150 km and is separate from its outstation per-km tariff.</p>
<p style="margin:0 0 0.5rem">Round-trip garage allowance: Sedan none; SUV, Innova Crysta and Tempo Traveller 10 km total, added once to the return distance, not per leg. Existing multi-day minimum billing applies.</p>
<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:0.9375rem">
<caption style="text-align:left;font-weight:600;margin-bottom:0.5rem">Local Chennai package fares (INR)</caption>
<thead><tr><th scope="col" ${th}>Vehicle</th><th scope="col" ${th}>Duration</th><th scope="col" ${th}>Distance</th><th scope="col" ${th}>Fare</th><th scope="col" ${th}>Passengers (excl. driver)</th><th scope="col" ${th}>Package note</th></tr></thead>
<tbody>${rows}</tbody></table></div>
<p style="margin:0.75rem 0 0.5rem"><strong>How the package progresses:</strong> ${esc(LOCAL_PROGRESSION_TEXT)} ${esc(LOCAL_BOOKING_FORM_NOTE)}</p>
<ul style="padding-left:1.25rem;margin:0">${LOCAL_POLICY_DISCLOSURES.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
<h3 style="font-size:1.125rem;font-weight:600;margin:1rem 0 0.5rem">2027 airport transfers and outstation fares</h3>
<p>Chennai Airport transfers are distance-priced. Innova Crysta: ${AIRPORT_SLABS.crysta.map(r => `up to ${r.maxKm} km ${inr(r.price)}`).join("; ")}. Tempo Traveller (12 seats): ${AIRPORT_SLABS.tempo.map(r => `up to ${r.maxKm} km ${inr(r.price)}`).join("; ")}.</p>
<p>Tempo Traveller outstation is round trip only at ${inr(ROUNDTRIP_RATES.tempo.perKm)}/km; a one-way request is billed as a round trip. Innova Crysta minimum billing is 250 km. Multi-day minimum is 250 km/day; Toyota Hycross ${HYCROSS_TARIFF_2026.outstation.minKmPerDay} km/day. Card payments carry a 4% processing fee; UPI and cash carry none.</p>
<p>${esc(VELLORE_FARE_ANSWER)} Chennai city to Tirupati Sedan one-way is ₹3,500; the airport transfer is a separate all-inclusive product.</p>
<h3 style="font-size:1.125rem;font-weight:600;margin:1rem 0 0.5rem">${esc(RATE_CARD_2027.title)}</h3>
<p style="margin:0 0 0.5rem">${esc(RATE_CARD_2027.summary)} <a href="${RATE_CARD_2027.href}">${esc(RATE_CARD_2027.linkLabel)}</a></p>
<h3 style="font-size:1.125rem;font-weight:600;margin:1rem 0 0.5rem">Important fare disclaimer</h3>
<p style="margin:0 0 0.5rem">${esc(RATE_CARD_2027.disclaimer)}</p>
<p style="margin:0 0 0.5rem"><strong>Regulatory context:</strong> ${esc(RATE_CARD_2027.regulatory)}</p>
<ul style="padding-left:1.25rem;margin:0">${RATE_CARD_2027.references.map((r) => `<li><a href="${r.href}" rel="noopener">${esc(r.label)}</a></li>`).join("")}</ul>
</section>`;
}
