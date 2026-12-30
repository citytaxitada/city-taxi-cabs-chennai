/** Owner-confirmed 2026-12-30. Pondicherry-only exception to general Tempo billing. */
export const PONDY_TEMPO = {
  vehicle: "12+1 AC Tempo Traveller",
  oneWay: 12600,
  oneWayKm: 150,
  roundTrip: 14600,
  roundTripKm: 400,
  extraKm: 25,
  revised: "2026-12-30",
} as const;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
export const PONDY_TEMPO_ONEWAY = `${PONDY_TEMPO.vehicle}: ${inr(PONDY_TEMPO.oneWay)} all-inclusive for a one-way drop up to ${PONDY_TEMPO.oneWayKm} km, Chennai city or Chennai Airport ↔ Pondicherry. Each one-way drop is priced separately.`;
export const PONDY_TEMPO_ROUNDTRIP = `${PONDY_TEMPO.vehicle}: ${inr(PONDY_TEMPO.roundTrip)} all-inclusive for a one-day round trip up to ${PONDY_TEMPO.roundTripKm} km, Chennai city or Chennai Airport → Pondicherry → Chennai city or Chennai Airport, or Pondicherry → Chennai city or Chennai Airport → Pondicherry. Mahabalipuram and ECR tourist spots can be covered within the agreed itinerary; beyond ${PONDY_TEMPO.roundTripKm} km, ${inr(PONDY_TEMPO.extraKm)}/km. Not a multi-day package. Attraction tickets and meals are separate.`;
export const PONDY_TEMPO_SHORT = `${PONDY_TEMPO.vehicle}: ${inr(PONDY_TEMPO.oneWay)} per one-way drop (${PONDY_TEMPO.oneWayKm} km); ${inr(PONDY_TEMPO.roundTrip)} one-day round trip up to ${PONDY_TEMPO.roundTripKm} km, then ${inr(PONDY_TEMPO.extraKm)}/km. All-inclusive, Chennai city or Chennai Airport ↔ Pondicherry; round trip in either direction.`;
export const PONDY_TEMPO_SUMMARY = `${PONDY_TEMPO_ONEWAY} ${PONDY_TEMPO_ROUNDTRIP}`;
export function isPondyTempoCorridor(from: string, to: string): boolean {
  const chennai = /\bchennai\b|\bmaa\b|meenambakkam/i;
  const pondy = /pondicherr|puducherr|pondy(?!\s*baz)/i;
  return (chennai.test(from) && !pondy.test(from) && pondy.test(to) && !chennai.test(to)) || (chennai.test(to) && !pondy.test(to) && pondy.test(from) && !chennai.test(from));
}
export function pondyTempoPrice(service: string, days = 1, totalKm = 400): number | null {
  const s = service.replace(/-/g, "_");
  if (["outstation_oneway", "airport_transfer"].includes(s)) return PONDY_TEMPO.oneWay;
  if (s === "outstation_roundtrip" && days === 1) return PONDY_TEMPO.roundTrip + Math.max(0, totalKm - PONDY_TEMPO.roundTripKm) * PONDY_TEMPO.extraKm;
  return null;
}
