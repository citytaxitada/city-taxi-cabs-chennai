/**
 * CHENNAI ↔ BENGALURU — OWNER-CONFIRMED CANONICAL FACTS (2026-10-02).
 *
 * The ONLY source of Bangalore corridor fares, distance, time and route
 * options. canonicalFacts pins, pinnedFare (booking + quotation), the route
 * registry, the fare cluster page, the route page and prerender read from here.
 *
 * Standard published one-way fares are all-inclusive on Route Option 1.
 * Route Option 2 (via Andhra Pradesh) may add AP permit and toll; the final
 * fare is recalculated on the actual route used.
 */

export const BANGALORE_CONFIRMED_AT = "2026-10-02";
export const BANGALORE_EVIDENCE =
  "Owner-confirmed Chennai ↔ Bengaluru standard published one-way fare, inclusive of all standard charges (Route Option 1).";

export const BANGALORE_FACTS = Object.freeze({
  routeId: "CHENNAI_BANGALORE",
  distanceKm: 330,
  durationMinutes: 360,
  fares: Object.freeze({ sedan: 6500, suv: 9500, crysta: 11640, tempo: 21500 }),
  allInclusive: true,
});

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

export const BANGALORE_TEXT = Object.freeze({
  distance: `${BANGALORE_FACTS.distanceKm} km`,
  duration: "About 6 hours",
  sedan: inr(BANGALORE_FACTS.fares.sedan),
  suv: inr(BANGALORE_FACTS.fares.suv),
  crysta: inr(BANGALORE_FACTS.fares.crysta),
  tempo: inr(BANGALORE_FACTS.fares.tempo),
  /** Raw numbers without ₹ for templates that prefix the symbol. */
  sedanNum: BANGALORE_FACTS.fares.sedan.toLocaleString("en-IN"),
  suvNum: BANGALORE_FACTS.fares.suv.toLocaleString("en-IN"),
  crystaNum: BANGALORE_FACTS.fares.crysta.toLocaleString("en-IN"),
  tempoNum: BANGALORE_FACTS.fares.tempo.toLocaleString("en-IN"),
});

export const BANGALORE_ROUTE_1 =
  "Chennai – Vellore – Ambur – Vaniyambadi – Bargur – Hosur – Bengaluru (Tamil Nadu + Karnataka)";
export const BANGALORE_ROUTE_2 =
  "Chennai – Arakkonam – Chittoor – Palamaner – Koolur – Hoskote – Bengaluru (Tamil Nadu + Andhra Pradesh + Karnataka)";

export const BANGALORE_TIME_CAVEAT =
  "Actual travel time may differ due to road conditions, city traffic, road work, congestion, route diversions, natural calamities and other travel conditions.";

export const BANGALORE_ROUTE_2_CAVEAT =
  "On the alternate Andhra Pradesh route, distance and time may differ, additional AP permit and toll charges may apply, and the final fare is recalculated on the actual route used. You can choose the route at booking or change it during travel.";

/** First meaningful answer — identical in React and prerender. */
export const BANGALORE_DIRECT_ANSWER =
  `Chennai to Bengaluru is ${BANGALORE_TEXT.distance} (about 6 hours). Standard published one-way fare, all-inclusive: Sedan ${BANGALORE_TEXT.sedan}, SUV ${BANGALORE_TEXT.suv}, Innova Crysta ${BANGALORE_TEXT.crysta}, Tempo Traveller ${BANGALORE_TEXT.tempo} via Vellore, Ambur, Vaniyambadi, Bargur and Hosur. The alternate Andhra Pradesh route via Chittoor may add AP permit and toll.`;

export const BANGALORE_FAQS: { q: string; a: string }[] = [
  {
    q: "What is the one-way taxi fare from Chennai to Bangalore?",
    a: `Standard published one-way fare: Sedan ${BANGALORE_TEXT.sedan}, SUV ${BANGALORE_TEXT.suv}, Innova Crysta ${BANGALORE_TEXT.crysta}, Tempo Traveller ${BANGALORE_TEXT.tempo} — inclusive of all standard charges on the standard route.`,
  },
  {
    q: "What is the distance and travel time from Chennai to Bangalore?",
    a: `Chennai to Bengaluru is ${BANGALORE_TEXT.distance} and takes about 6 hours. ${BANGALORE_TIME_CAVEAT}`,
  },
  {
    q: "Which route is used for the Chennai to Bangalore published fare?",
    a: `The standard published route is ${BANGALORE_ROUTE_1}. The published fares are all-inclusive on this route.`,
  },
  {
    q: "Can I take the Chittoor / Andhra Pradesh route to Bangalore?",
    a: `Yes. The alternate route is ${BANGALORE_ROUTE_2}. ${BANGALORE_ROUTE_2_CAVEAT}`,
  },
  {
    q: "What is the Tempo Traveller fare from Chennai to Bangalore?",
    a: `The published one-way Tempo Traveller fare is ${BANGALORE_TEXT.tempo}, all-inclusive on the standard route. Round-trip Tempo Traveller bookings use the ₹24/km round-trip tariff.`,
  },
];
