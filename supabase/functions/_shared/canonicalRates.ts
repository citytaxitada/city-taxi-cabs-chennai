import { PONDY_TEMPO_SUMMARY } from "./pondyTempo.ts";
import { EKAM_ASSISTANT_FACTS } from "./ekam.ts";
import { RAMESWARAM_ASSISTANT_FACTS } from './rameswaram.ts';
// Deno-safe mirror of the approved tariff and airport facts for edge functions.
// Edge functions cannot import from src/ (Vite aliases, React assets), so the
// values live here and src/lib/__tests__/edgeCanonicalSync.test.ts fails the
// build if any value drifts from src/lib/pricing.ts, src/data/canonicalFacts.ts,
// src/data/premiumVehicleTariff2026.ts or src/data/airportFacts.ts.
// Never add a fare here that is not in those sources.

export const EDGE_RATES = {
  oneWay: { sedan: 15, suv: 22, crysta: 21, tempo: 25 },
  roundTrip: { sedan: 14, suv: 18, crysta: 21, tempo: 25 },
  hycrossPerKm: 27,
  oneWayMinKm: 130,
  roundTripMinKmPerDay: 250,
} as const;

/** First two sedan airport slabs (src/lib/pricing.ts AIRPORT_SLABS). */
export const EDGE_AIRPORT_SLABS = [
  { maxKm: 15, sedan: 800 },
  { maxKm: 20, sedan: 1000 },
] as const;
export const EDGE_AIRPORT_SUV_FROM = 1500;
/** Owner-confirmed 2026-12-27 airport ladders (src/lib/pricing.ts AIRPORT_SLABS.crysta / .tempo). */
export const EDGE_AIRPORT_CRYSTA = [
  { maxKm: 20, price: 2500 }, { maxKm: 25, price: 2900 }, { maxKm: 30, price: 3200 }, { maxKm: 35, price: 3600 },
  { maxKm: 45, price: 4300 }, { maxKm: 55, price: 4700 }, { maxKm: 60, price: 5400 }, { maxKm: 120, price: 6300 },
] as const;
export const EDGE_AIRPORT_TEMPO = [
  { maxKm: 20, price: 3500 }, { maxKm: 25, price: 4000 }, { maxKm: 35, price: 4500 }, { maxKm: 45, price: 5000 },
  { maxKm: 55, price: 5600 }, { maxKm: 60, price: 6200 }, { maxKm: 120, price: 7700 },
] as const;
const ladder = (rows: readonly { maxKm: number; price: number }[]) =>
  rows.map((r) => `up to ${r.maxKm} km ${r.price} Rupees`).join(", ");
export const EDGE_CARD_FEE_PERCENT = 4;

export const EDGE_TERMINALS = {
  T1: "Domestic",
  T2: "International",
  T4: "Domestic",
} as const;

export const EDGE_AIRPORT_CHARGE_DISCLOSURE =
  "Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable.";

export interface EdgeCorridor {
  id: string;
  label: string;
  km: number;
  sedan?: number;
  suv?: number;
  /** True only when the route is in ALL_INCLUSIVE_ROUTES. */
  allInclusive: boolean;
  crysta?: number;
}

/** Owner-pinned corridors (src/data/canonicalFacts.ts PUBLISHED_PINS). */
export const EDGE_CORRIDORS: EdgeCorridor[] = [
  { id: "CHENNAI_PONDICHERRY", label: "Chennai to Pondicherry", km: 150, sedan: 3200, suv: 4800, allInclusive: true },
  { id: "CHENNAI_AIRPORT_SRI_CITY", label: "Chennai Airport (MAA) to Sri City", km: 90, sedan: 3000, suv: 4500, allInclusive: true },
  { id: "CHENNAI_BANGALORE", label: "Chennai to Bengaluru", km: 330, sedan: 6500, suv: 9500, allInclusive: true },
  { id: "CHENNAI_AIRPORT_TIRUPATI", label: "Chennai Airport (MAA) to Tirupati", km: 160, sedan: 3500, suv: 5800, allInclusive: true },
  { id: "CHENNAI_TIRUPATI", label: "Chennai city to Tirupati", km: 160, sedan: 3500, suv: 5800, allInclusive: false },
  { id: "GUMMIDIPOONDI_CHENNAI", label: "Chennai to Gummidipoondi", km: 60, sedan: 1800, suv: 2800, allInclusive: false },
  { id: "SULLURUPETA_CHENNAI_CENTRAL", label: "Sullurupeta to Chennai Central", km: 85, sedan: 3200, suv: 4500, crysta: 6000, allInclusive: true },
  { id: "SULLURUPETA_AIRPORT", label: "Sullurupeta to Chennai Airport", km: 95, sedan: 3200, suv: 4500, crysta: 6000, allInclusive: true },
  // src/data/ownerDirectionalFares.ts — Chennai Airport or Chennai city → Vellore direction only.
  { id: "CHENNAI_VELLORE", label: "Chennai Airport or Chennai city to Vellore (one-way; Innova Crysta and Tempo Traveller on the per-km tariff)", km: 140, sedan: 2800, suv: 3900, allInclusive: true },
];

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export function corridorLine(c: EdgeCorridor): string {
  const parts = [`${c.label}: ${c.km} km`];
  if (c.sedan) parts.push(`Sedan ${inr(c.sedan)}`);
  if (c.crysta) parts.push(`Innova Crysta ${inr(c.crysta)}`);
  if (c.suv) parts.push(`SUV ${inr(c.suv)}`);
  const note = c.allInclusive
    ? "fixed one-way fare, all-inclusive"
    : "fixed one-way fare; inclusions confirmed in the quotation";
  return `${parts.join(" | ")} (${note})`;
}

/** Text block injected into the chatbot system prompt. */
export function chatbotPricingBlock(): string {
  const r = EDGE_RATES;
  return `=== VERIFIED TARIFF (only quote these numbers) ===
Outstation one-way: Sedan ${r.oneWay.sedan} Rupees/km, SUV ${r.oneWay.suv} Rupees/km (minimum ${r.oneWayMinKm} km). Innova Crysta ${r.oneWay.crysta} Rupees/km with a ${r.roundTripMinKmPerDay} km minimum. Except for the separate fixed Pondicherry fare below, Tempo Traveller (12 seater) is round trip only at ${r.roundTrip.tempo} Rupees/km: a one-way request is billed as a round trip.
Local Tempo Traveller: 8 hr / 80 km ₹7,000. Over 8 hours (including 9, 10 and 11) is billed as 12 hr / 120 km ₹10,500; beyond 12 hr / 120 km requires a custom quotation.
Round-trip garage allowance: Sedan none; SUV, Innova Crysta and Tempo Traveller 10 km total, added once to the return distance, not per leg.
Round trip: Sedan ${r.roundTrip.sedan} Rupees/km, SUV ${r.roundTrip.suv} Rupees/km, Innova Crysta ${r.roundTrip.crysta} Rupees/km, Tempo Traveller ${r.roundTrip.tempo} Rupees/km (minimum ${r.roundTripMinKmPerDay} km per day); Innova Hycross ${r.hycrossPerKm} Rupees/km (minimum 300 km per day).
Chennai Airport transfers (sedan): ${EDGE_AIRPORT_SLABS[0].sedan} Rupees up to ${EDGE_AIRPORT_SLABS[0].maxKm} km, ${EDGE_AIRPORT_SLABS[1].sedan} Rupees for ${EDGE_AIRPORT_SLABS[0].maxKm}-${EDGE_AIRPORT_SLABS[1].maxKm} km; SUV from ${EDGE_AIRPORT_SUV_FROM} Rupees. Longer distances use the quote.
Chennai Airport transfers (Innova Crysta): ${ladder(EDGE_AIRPORT_CRYSTA)}.
Chennai Airport transfers (Tempo Traveller 12 seater): ${ladder(EDGE_AIRPORT_TEMPO)}.
Card payments carry a ${EDGE_CARD_FEE_PERCENT}% processing fee; UPI and cash carry none.
Night: no surcharge on airport transfers or local packages. Outstation round trips only: pickup or drop 23:00–05:00 may attract an additional driver allowance confirmed before booking; all-inclusive fares stay unchanged.
Child seats, baby seats and infant carriers are NOT offered: never offer one or quote a charge for one.
Airport terminals: Terminal 1 and Terminal 4 are Domestic; Terminal 2 is International.
${EDGE_AIRPORT_CHARGE_DISCLOSURE}

=== FIXED-FARE CORRIDORS (owner-confirmed) ===
${EDGE_CORRIDORS.map(corridorLine).join("\n")}
${PONDY_TEMPO_SUMMARY}
${RAMESWARAM_ASSISTANT_FACTS}
${EKAM_ASSISTANT_FACTS}
For any route not listed above, do not state a fare: say the exact fare is shown in the website quote or by calling +91 84282 97982. On per-km trips, tolls, state permits and parking are billed at actuals and shown in the quote.`;
}

/** WhatsApp auto-reply for price / rate / fare / quote messages. */
export function whatsappFareReply(): string {
  const r = EDGE_RATES;
  return `💰 *City Cabs Chennai - Fare Rates*

*Outstation per km:*
🚗 Sedan: ₹${r.oneWay.sedan}/km one-way · ₹${r.roundTrip.sedan}/km round trip
🚙 SUV: ₹${r.oneWay.suv}/km one-way · ₹${r.roundTrip.suv}/km round trip
🚐 General outstation Tempo Traveller (12 seater): ₹${r.roundTrip.tempo}/km · round trip only

*Chennai Airport (sedan):* ${inr(EDGE_AIRPORT_SLABS[0].sedan)} up to ${EDGE_AIRPORT_SLABS[0].maxKm} km · ${inr(EDGE_AIRPORT_SLABS[1].sedan)} for ${EDGE_AIRPORT_SLABS[0].maxKm}–${EDGE_AIRPORT_SLABS[1].maxKm} km
*Chennai Airport (Innova Crysta):* from ${inr(EDGE_AIRPORT_CRYSTA[0].price)} up to ${EDGE_AIRPORT_CRYSTA[0].maxKm} km · *Tempo Traveller:* from ${inr(EDGE_AIRPORT_TEMPO[0].price)} up to ${EDGE_AIRPORT_TEMPO[0].maxKm} km

*Local Chennai full day (12 hr / 120 km):* Sedan ₹3,300 · SUV ₹4,700
Tempo Traveller: 8 hr / 80 km ₹7,000; over 8 hours (including 9, 10 and 11) billed as 12 hr / 120 km ₹10,500. Beyond 12 hr / 120 km requires a custom quotation.
Round-trip garage allowance: Sedan none; SUV, Crysta and Tempo Traveller 10 km total, added once (not per leg).
Exceeding 12 hr/120 km moves the booking to the next applicable package level: Sedan ₹250 or SUV ₹350 per further 1 hr/10 km. If both limits exceed one level, only one increment applies. Usage is confirmed manually by our operations team. Online booking ends at 12 hr/120 km; Tempo beyond that needs a live-agent quote.

Tolls, permits and parking on per-km trips are shown in your quote.
${EDGE_CORRIDORS.filter(c => c.id.startsWith("SULLURUPETA")).map(corridorLine).join("\n")}
Pondicherry: 12+1 AC Tempo Traveller ₹12,600 per one-way drop (150 km), ₹14,600 one-day round trip up to 400 km, then ₹25/km. Chennai city/airport ↔ Pondicherry; all-inclusive, either direction.
${RAMESWARAM_ASSISTANT_FACTS}
${EKAM_ASSISTANT_FACTS}

For exact quote, please share:
📍 Pickup location
📍 Drop location
📅 Date & Time

Visit: https://cabschennai.in`;
}

/** WhatsApp auto-reply for airport messages. */
export function whatsappAirportReply(): string {
  return `✈️ *Airport Transfer Service*

Pre-booked pickup & drop at Chennai International Airport (MAA), serviced 24/7 subject to booking confirmation.

📍 Terminal 1 & Terminal 4: Domestic
📍 Terminal 2: International
💰 Sedan from ${inr(EDGE_AIRPORT_SLABS[0].sedan)} (up to ${EDGE_AIRPORT_SLABS[0].maxKm} km), ${inr(EDGE_AIRPORT_SLABS[1].sedan)} for ${EDGE_AIRPORT_SLABS[0].maxKm}–${EDGE_AIRPORT_SLABS[1].maxKm} km

• Flight monitoring for applicable pre-booked bookings
• Meet & Greet on request
${EDGE_AIRPORT_CHARGE_DISCLOSURE}

Book now: https://cabschennai.in
${EKAM_ASSISTANT_FACTS}

📞 +91 8428297982`;
}
