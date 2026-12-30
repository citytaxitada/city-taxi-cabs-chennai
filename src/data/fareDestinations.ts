import { PONDY_TEMPO, PONDY_TEMPO_SUMMARY } from "./pondyTempoFacts";
// Patch 2: Chennai → Destination fare cluster data
// Used by FareClusterPage template to generate 7 indexable fare pages.
//
// PRICING SOURCE OF TRUTH: `src/lib/pricing.ts`. This file MUST NOT hardcode
// per-km rates — it derives every fare from the same rate constants the live
// booking engine uses. Editing SUV from 22 → 23 requires ONE change in
// `pricing.ts` and the numbers on every Chennai → X fare page re-derive.

import { ONEWAY_RATES, ROUNDTRIP_RATES, type FareVehicle } from "@/lib/pricing";
import { getPublishedRouteCopy, type PublishedRouteCopy } from "@/data/commercialCopy";
import { allRoutes } from "@/data/allRoutes";
import { BANGALORE_DIRECT_ANSWER, BANGALORE_FACTS, BANGALORE_FAQS, BANGALORE_ROUTE_1, BANGALORE_ROUTE_2_CAVEAT } from "@/data/bangaloreFacts";

export interface VehicleFare { perKm: number; oneWay: number; roundTrip: number; }

export interface FareDestination {
  slug: string;
  destination: string;
  routeSlug: string;
  distanceKm: number;
  driveHours: string;
  fares: {
    sedan:  VehicleFare;
    suv:    VehicleFare;
    crysta: VehicleFare;
    /** Alias of `crysta` — retained for backward-compat with prerendered consumers. */
    innova: VehicleFare;
    tempo:  VehicleFare;
  };
  driverBata: number;
  nightCharge: number;
  /**
   * Owner-pinned published commercial policy for this destination, when one
   * exists. When present the page MUST render the published fixed one-way
   * presentation and MUST NOT advertise per-km rates or extra charges.
   */
  published?: PublishedRouteCopy | null;
  /** Owner-confirmed first meaningful answer; overrides the generated intro. */
  directAnswer?: string;
  highlights: string[];
  stops: string[];
  faqs: { q: string; a: string }[];
}

/**
 * Derive per-vehicle one-way + round-trip fare (single-day) using the same
 * calculator the live QuotationModal uses. Result is rounded to the nearest ₹10
 * to keep marketing copy tidy.
 */
const fareFor = (vehicle: FareVehicle, distanceKm: number): VehicleFare => {
  const ow = ONEWAY_RATES[vehicle];
  const rt = ROUNDTRIP_RATES[vehicle];

  // One-way: honour each category's minBillableKm + garage buffer.
  // Tempo one-way auto-switches to round-trip pricing (× 2 + garage).
  const owBillable = ow.forceRoundTrip
    ? distanceKm * 2 + ow.garageBufferKm
    : Math.max(distanceKm + ow.garageBufferKm, ow.minBillableKm);
  const oneWayRaw = owBillable * ow.perKm + ow.driverBata + ow.margin;

  // Round-trip single-day: return distance + total garage allowance added once.
  const rtBillable = distanceKm * 2 + rt.garageBufferKm;
  const rtRaw = rtBillable * rt.perKm + rt.driverBata + rt.margin;

  const round10 = (n: number) => Math.round(n / 10) * 10;
  return {
    perKm: ow.perKm,
    oneWay: round10(oneWayRaw),
    roundTrip: round10(rtRaw),
  };
};

const mk = (d: number) => {
  const crysta = fareFor("crysta", d);
  return {
    sedan:  fareFor("sedan",  d),
    suv:    fareFor("suv",    d),
    crysta,
    innova: crysta, // alias
    tempo:  fareFor("tempo",  d),
  };
};

/**
 * Apply the owner-pinned published one-way fare where one exists. Round-trip
 * and per-km values stay engine-derived; only the published one-way figure is
 * overridden so the page cannot contradict the canonical authority.
 */
const withPublishedOneWay = (fares: ReturnType<typeof mk>, routeId: string) => {
  const pin = getPublishedRouteCopy(routeId);
  if (!pin) return fares;
  const crysta = { ...fares.crysta, oneWay: pin.crysta };
  return {
    ...fares,
    sedan: { ...fares.sedan, oneWay: pin.sedan },
    suv: { ...fares.suv, oneWay: pin.suv },
    crysta,
    innova: crysta,
  };
};

/**
 * Route-registry authority (allRoutes.ts). The sedan / SUV one-way "from"
 * figures and the distance published on the /chennai-to-{x}-taxi route page
 * are the ONLY published values for these corridors — the fare page must
 * never publish a competing figure. Crysta / Tempo stay engine-derived.
 */
const registryRoute = (routeId: string) => {
  const r = allRoutes.find((x) => x.id === routeId);
  if (!r) throw new Error(`fareDestinations: ${routeId} missing from allRoutes`);
  return r;
};
const fromRegistry = (routeId: string) => {
  const r = registryRoute(routeId);
  const base = mk(r.distance);
  return {
    ...base,
    sedan: { ...base.sedan, oneWay: r.sedanFare.min },
    suv: { ...base.suv, oneWay: r.suvFare.min },
  };
};
const KM = (routeId: string) => registryRoute(routeId).distance;
/** Owner-confirmed Bangalore fares — all four vehicles published, incl. Tempo. */
const BLR = (() => {
  const f = withPublishedOneWay(mk(BANGALORE_FACTS.distanceKm), "CHENNAI_BANGALORE");
  return { ...f, tempo: { ...f.tempo, oneWay: BANGALORE_FACTS.fares.tempo } };
})();
const TPT = fromRegistry("chennai-tirupati");
const VLR = fromRegistry("chennai-vellore");
const CBE = fromRegistry("chennai-coimbatore");
const MDU = fromRegistry("chennai-madurai");
const TRY = fromRegistry("chennai-trichy");

/** Published forward Chennai → Pondicherry fares (single source). */
const PONDY_FARES = (() => {
  const f = withPublishedOneWay(mk(150), "CHENNAI_PONDICHERRY");
  // Owner-published 1-day round-trip packages (300 km incl., all charges) —
  // these replace the engine estimate so the fare page shows the fixed rates.
  const crysta = { ...f.crysta, roundTrip: 9000 };
  return { ...f, sedan: { ...f.sedan, roundTrip: 5680 }, suv: { ...f.suv, roundTrip: 8000 }, crysta, innova: crysta, tempo: { ...f.tempo, oneWay: PONDY_TEMPO.oneWay, roundTrip: PONDY_TEMPO.roundTrip } };
})();

// Driver bata / night charge for marketing copy (per current rate card).
const BATA = ONEWAY_RATES.sedan.driverBata; // ₹500
const BATA_SUV = ONEWAY_RATES.suv.driverBata; // ₹600
const NIGHT = 300;

export const fareDestinations: Record<string, FareDestination> = {
  bangalore: {
    slug: "bangalore",
    destination: "Bangalore",
    routeSlug: "chennai-to-bangalore-taxi",
    distanceKm: BANGALORE_FACTS.distanceKm,
    driveHours: "about 6 hrs",
    fares: BLR,
    driverBata: BATA,
    nightCharge: NIGHT,
    published: getPublishedRouteCopy("CHENNAI_BANGALORE"),
    directAnswer: BANGALORE_DIRECT_ANSWER,
    highlights: [
      `Standard published route: ${BANGALORE_ROUTE_1}`,
      "Published one-way fares are inclusive of all standard charges on the standard route",
      BANGALORE_ROUTE_2_CAVEAT,
    ],
    stops: ["Vellore", "Ambur", "Vaniyambadi", "Bargur", "Hosur"],
    faqs: BANGALORE_FAQS,
  },
  pondicherry: {
    slug: "pondicherry",
    destination: "Pondicherry",
    routeSlug: "chennai-to-pondicherry-taxi",
    distanceKm: 150,
    driveHours: "3 hrs",
    fares: PONDY_FARES,
    driverBata: BATA,
    nightCharge: NIGHT,
    published: getPublishedRouteCopy("CHENNAI_PONDICHERRY"),
    directAnswer: `Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500 one way, all-inclusive. ${PONDY_TEMPO_SUMMARY}`,
    highlights: [
      "Scenic ECR (East Coast Road) via Mahabalipuram, Pondicherry — beach drive",
      "Alternate GST/NH32 via Tindivanum (faster in monsoon)",
      "Recommended halts: Mahabalipuram shore temple, Marakkanam salt pans",
    ],
    stops: ["Mahabalipuram", "Kalpakkam", "Marakkanam", "Auroville approach"],
    faqs: [
      { q: "What is the cab fare from Chennai to Pondicherry one way?", a: `Sedan ₹${PONDY_FARES.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${PONDY_FARES.suv.oneWay.toLocaleString("en-IN")}, Innova Crysta ₹${PONDY_FARES.crysta.oneWay.toLocaleString("en-IN")} for the 150 km ECR route. Fare inclusive of all charges — no hidden charges.` },
      { q: "Is ECR or GST road better for Chennai to Pondicherry?", a: "ECR is scenic and direct (~3 hrs). GST Road is wider but adds 15 km. Most travellers prefer ECR." },
      { q: "Can I book a round-trip same-day cab to Pondicherry?", a: "Yes — 1-day round trip: Sedan ₹5,680 (up to 300 km, extra kilometres ₹14 each) and SUV ₹8,000 (up to 300 km, extra kilometres ₹18 each) and Innova Crysta ₹9,000 (up to 300 km, extra kilometres ₹21 each), inclusive of all charges." },
    ],
  },
  tirupati: {
    slug: "tirupati",
    destination: "Tirupati",
    routeSlug: "chennai-to-tirupati-taxi",
    distanceKm: KM("chennai-tirupati"),
    driveHours: "3 hrs",
    fares: TPT,
    driverBata: BATA,
    nightCharge: NIGHT,
    highlights: [
      "NH716 via Tiruvallur, Nagari, Puttur — fastest route",
      "Sri City corridor (Sullurupeta) for industrial visitors",
      "Ideal pickup time for darshan: 3:00–4:00 AM from Chennai",
    ],
    stops: ["Tiruvallur", "Nagari", "Puttur", "Tirupati Bypass"],
    faqs: [
      { q: "How much does Chennai to Tirupati taxi cost one way?", a: `Sedan ₹${TPT.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${TPT.suv.oneWay.toLocaleString("en-IN")}, Innova ₹${TPT.crysta.oneWay.toLocaleString("en-IN")} — 160 km one way. Toll ~₹100.` },
      { q: "What is the same-day Tirupati darshan cab package from Chennai?", a: `Round-trip Innova from ₹${TPT.crysta.roundTrip.toLocaleString("en-IN")} including driver allowance. Pick-up 3 AM, return by 6 PM.` },
      { q: "Is parking & VIP darshan included?", a: "Driver waits at Alipiri parking. VIP darshan, accommodation and prasadam are not part of the taxi fare." },
    ],
  },
  vellore: {
    slug: "vellore",
    destination: "Vellore",
    routeSlug: "chennai-to-vellore-taxi",
    distanceKm: KM("chennai-vellore"),
    driveHours: "3 hrs",
    fares: VLR,
    driverBata: BATA,
    nightCharge: NIGHT,
    highlights: [
      "NH48 via Sriperumbudur, Kanchipuram bypass, Ranipet",
      "Direct CMC Hospital, Christian Medical College, VIT University drop",
      "Tollgate count: 2 (Sriperumbudur, Walajapet)",
    ],
    stops: ["Sriperumbudur", "Kanchipuram", "Walajapet", "Ranipet"],
    faqs: [
      { q: "What is the cab fare from Chennai to Vellore CMC Hospital?", a: `Sedan ₹${VLR.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${VLR.suv.oneWay.toLocaleString("en-IN")}. Doorstep pickup, CMC main gate drop.` },
      { q: "How long is the Chennai to Vellore drive?", a: "About 3 hours for 140 km via NH48 (Chennai–Bangalore highway). Add 30 min during peak office hours." },
      { q: "Is round-trip same-day Vellore cab available?", a: `Yes — Innova round-trip from ₹${VLR.crysta.roundTrip.toLocaleString("en-IN")}. Useful for CMC OP consultation in a single day.` },
    ],
  },
  coimbatore: {
    slug: "coimbatore",
    destination: "Coimbatore",
    routeSlug: "chennai-to-coimbatore-taxi",
    distanceKm: KM("chennai-coimbatore"),
    driveHours: "8–9 hrs",
    fares: CBE,
    driverBata: BATA_SUV,
    nightCharge: 400,
    highlights: [
      "NH44 via Vellore, Salem, Erode — fully 4-lane",
      "Recommended overnight at Salem or early-morning departure",
      "Toll count: 6 (~₹950 one-way for car)",
    ],
    stops: ["Vellore", "Krishnagiri", "Dharmapuri", "Salem (A2B)", "Erode", "Tirupur"],
    faqs: [
      { q: "What is the one-way taxi fare from Chennai to Coimbatore?", a: `Sedan ₹${CBE.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${CBE.suv.oneWay.toLocaleString("en-IN")}, Innova Crysta ₹${CBE.crysta.oneWay.toLocaleString("en-IN")} for 510 km. Toll ~₹950.` },
      { q: "Is Chennai to Coimbatore night travel safe?", a: "Night travel is available on advance booking. There is no night charge." },
      { q: "Can I add Pollachi / Valparai in the same trip?", a: `Yes — outstation Innova at ₹${ONEWAY_RATES.crysta.perKm}/km round-trip with 250 km/day minimum.` },
    ],
  },
  madurai: {
    slug: "madurai",
    destination: "Madurai",
    routeSlug: "chennai-to-madurai-taxi",
    distanceKm: KM("chennai-madurai"),
    driveHours: "7–8 hrs",
    fares: MDU,
    driverBata: BATA_SUV,
    nightCharge: 400,
    highlights: [
      "NH38 via Villupuram, Trichy, Dindigul — Madurai Meenakshi Temple drop",
      "Best for Rameshwaram (+170 km), Kodaikanal (+120 km) add-ons",
      "Toll count: 5 (~₹820)",
    ],
    stops: ["Tindivanum", "Ulundurpet", "Trichy", "Dindigul", "Madurai bypass"],
    faqs: [
      { q: "What is the Chennai to Madurai taxi fare one way?", a: `Sedan ₹${MDU.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${MDU.suv.oneWay.toLocaleString("en-IN")}, Innova ₹${MDU.crysta.oneWay.toLocaleString("en-IN")} for 460 km via NH38. Toll ~₹820.` },
      { q: "Can I extend the trip to Rameshwaram?", a: `Yes — Madurai → Rameshwaram is 170 km extra. Quote at ₹${ROUNDTRIP_RATES.crysta.perKm}/km Innova round-trip including driver allowance.` },
      { q: "Is same-day round-trip practical?", a: "Not recommended (920 km in a day). Overnight Madurai stay or 2-day package is safer and similar cost when fuel + driver time are accounted." },
    ],
  },
  trichy: {
    slug: "trichy",
    destination: "Trichy",
    routeSlug: "chennai-to-trichy-taxi",
    distanceKm: KM("chennai-trichy"),
    driveHours: "5–6 hrs",
    fares: TRY,
    driverBata: BATA,
    nightCharge: NIGHT,
    highlights: [
      "NH38 via Villupuram, Ulundurpet, Perambalur",
      "Trichy Airport, Srirangam temple, BHEL township drops",
      "Toll count: 4 (~₹620)",
    ],
    stops: ["Tindivanam", "Ulundurpet", "Perambalur", "Samayapuram"],
    faqs: [
      { q: "What is the Chennai to Trichy cab fare?", a: `Sedan ₹${TRY.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${TRY.suv.oneWay.toLocaleString("en-IN")}, Innova ₹${TRY.crysta.oneWay.toLocaleString("en-IN")} for 330 km one way. Toll ~₹620.` },
      { q: "How long is the Chennai to Trichy drive?", a: "5 to 6 hrs via NH38. 3 AM departure clears all city traffic and reaches Trichy by 8:30 AM." },
      { q: "Can I add Tanjore + Kumbakonam to the trip?", a: `Yes — Trichy + Tanjore + Kumbakonam temple circuit is a popular 2-day round-trip package with Innova at ₹${ROUNDTRIP_RATES.crysta.perKm}/km.` },
    ],
  },
};

export const fareDestinationList = Object.values(fareDestinations);

/**
 * Single metadata source for /fare-from-chennai-to-{slug}. React and the
 * prerender plugin both call this so title / description never drift.
 */
export const fareClusterMeta = (d: FareDestination) => {
  if (d.slug === "pondicherry") return { title: "Chennai to Pondicherry Fare ₹3,200 | 2027 Tariff", description: "2027 Tariff: Compare Chennai–Pondicherry fares—Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500; 12+1 AC Tempo ₹12,600 drop or ₹14,600 one-day round trip.", intro: `Chennai to Pondicherry: 150 km via ECR. Sedan ₹3,200, SUV ₹4,800, Innova Crysta ₹5,500 one way, all-inclusive. ${PONDY_TEMPO_SUMMARY}` };
  const fixed = d.published?.pricingModel === "PUBLISHED_FIXED_ONE_WAY";
  const inr = (n: number) => n.toLocaleString("en-IN");
  const title = fixed
    ? `Chennai to ${d.destination} Fare ₹${inr(d.fares.sedan.oneWay)} | One-Way Cab Tariff`
    : `Chennai to ${d.destination} Fare ₹${inr(d.fares.sedan.oneWay)} | One-Way Cab Tariff`;
  const description = (fixed
    ? `Chennai to ${d.destination} taxi fare: sedan ₹${inr(d.fares.sedan.oneWay)}, SUV ₹${inr(d.fares.suv.oneWay)}, Innova ₹${inr(d.fares.innova.oneWay)}. ${d.distanceKm} km · ${d.driveHours}. All-inclusive. Pre-book 24/7.`
    : `Chennai to ${d.destination} taxi fare from sedan ₹${inr(d.fares.sedan.oneWay)}, SUV ₹${inr(d.fares.suv.oneWay)} one way. ${d.distanceKm} km · ${d.driveHours}. Toll & bata extra. 24/7 booking.`
  ).slice(0, 160);
  const intro = d.directAnswer ? d.directAnswer : fixed
    ? `Chennai to ${d.destination} is ${d.distanceKm} km (${d.driveHours}). Published one-way fare: sedan ₹${inr(d.fares.sedan.oneWay)}, SUV ₹${inr(d.fares.suv.oneWay)}, Innova Crysta ₹${inr(d.fares.innova.oneWay)} — inclusive of all charges.`
    : `Chennai to ${d.destination} is ${d.distanceKm} km (${d.driveHours}). One-way fare starts from sedan ₹${inr(d.fares.sedan.oneWay)} and SUV ₹${inr(d.fares.suv.oneWay)}; toll and driver bata are extra and your exact fare is confirmed at booking.`;
  return { title, description, intro };
};
