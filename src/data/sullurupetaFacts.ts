/**
 * SULLURUPETA CORRIDOR — single canonical source of truth.
 *
 * Owner-confirmed 2026-10-01. Every Sullurupeta → Chennai Central and
 * Sullurupeta → Chennai Airport (MAA) distance, duration, route, vehicle fare,
 * inclusion status, ORR option and direct-answer sentence on the website,
 * prerender, JSON-LD, llms.txt and booking/quotation logic is derived from here.
 *
 * Import safety: no React, no I/O. Consumed by pages, the prerender plugin,
 * canonicalFacts.ts (pins) and pinnedFare.ts (booking lock).
 */

export const SULLURUPETA_CONFIRMED_AT = "2026-12-25";
export const SULLURUPETA_EVIDENCE =
  "Distances confirmed 1 Oct 2026; fares updated by business owner 25 Dec 2026: Sullurupeta → Chennai Central 85 km and Sullurupeta → Chennai Airport 95 km, both about 3 hours via the City route / NH-16. Fixed one-way transfer fares inclusive of all charges: Sedan ₹3,200, SUV (Ertiga/Rumion) ₹4,500, Innova ₹5,000, Innova Crysta ₹6,000. Airport ORR option from Nallur Toll Plaza is optional, up to ₹400 extra.";

export type SullurupetaVehicle = "sedan" | "suv" | "innova" | "crysta";

export const SULLURUPETA_VEHICLES: { key: SullurupetaVehicle; label: string }[] = [
  { key: "sedan", label: "Sedan" },
  { key: "suv", label: "SUV (Ertiga/Rumion)" },
  { key: "innova", label: "Innova" },
  { key: "crysta", label: "Innova Crysta" },
];

export const SULLURUPETA_FARES: Record<SullurupetaVehicle, number> = {
  sedan: 3200,
  suv: 4500,
  innova: 5000,
  crysta: 6000,
};

export const inr = (n: number): string => `₹${n.toLocaleString("en-IN")}`;

export interface SullurupetaOrrOption {
  available: true;
  entryPoint: string;
  purpose: string;
  additionalChargeMax: number;
  additionalChargeDisplay: string;
  isMandatory: false;
  includedInBaseFare: false;
  description: string;
}

export interface SullurupetaLeg {
  routeId: "SULLURUPETA_CHENNAI_CENTRAL" | "SULLURUPETA_AIRPORT";
  origin: "Sullurupeta";
  destination: string;
  destinationFullName: string;
  distanceKm: number;
  durationMinutes: number;
  durationDisplay: string;
  route: string;
  fares: Record<SullurupetaVehicle, number>;
  allInclusive: true;
  directAnswer: string;
  orrOption?: SullurupetaOrrOption;
}

const ROUTE = "City route via NH-16";
const FARE_SENTENCE =
  "One-way all-inclusive fares are ₹3,200 for a Sedan, ₹4,500 for an Ertiga/Rumion SUV, ₹5,000 for an Innova and ₹6,000 for an Innova Crysta.";

export const ORR_OPTION: SullurupetaOrrOption = {
  available: true,
  entryPoint: "Nallur Toll Plaza",
  purpose: "Avoid heavy city traffic and save travel time",
  additionalChargeMax: 400,
  additionalChargeDisplay: "up to ₹400",
  isMandatory: false,
  includedInBaseFare: false,
  description:
    "An optional ORR route from Nallur Toll Plaza can be chosen to avoid heavy city traffic, with an additional charge of up to ₹400.",
};

export const SULLURUPETA_CENTRAL: SullurupetaLeg = {
  routeId: "SULLURUPETA_CHENNAI_CENTRAL",
  origin: "Sullurupeta",
  destination: "Chennai Central",
  destinationFullName: "MGR Chennai Central Railway Station",
  distanceKm: 85,
  durationMinutes: 180,
  durationDisplay: "3 hours",
  route: ROUTE,
  fares: SULLURUPETA_FARES,
  allInclusive: true,
  directAnswer: `Sullurupeta to Chennai Central is 85 km and approximately 3 hours via the City route/NH-16. ${FARE_SENTENCE}`,
};

export const SULLURUPETA_AIRPORT: SullurupetaLeg = {
  routeId: "SULLURUPETA_AIRPORT",
  origin: "Sullurupeta",
  destination: "Chennai Airport",
  destinationFullName: "Chennai International Airport (MAA)",
  distanceKm: 95,
  durationMinutes: 180,
  durationDisplay: "3 hours",
  route: ROUTE,
  fares: SULLURUPETA_FARES,
  allInclusive: true,
  directAnswer: `Sullurupeta to Chennai Airport is 95 km and approximately 3 hours via the City route/NH-16. ${FARE_SENTENCE} ${ORR_OPTION.description}`,
  orrOption: ORR_OPTION,
};

export const SULLURUPETA_LEGS = [SULLURUPETA_CENTRAL, SULLURUPETA_AIRPORT] as const;

/** Single-line fare list used in tables, FAQs and llms.txt. */
export const SULLURUPETA_FARE_LIST =
  "Sedan ₹3,200, SUV (Ertiga/Rumion) ₹4,500, Innova ₹5,000, Innova Crysta ₹6,000";

/** Map a free-text booking vehicle to a Sullurupeta fare class. */
export function sullurupetaVehicleFor(vehicleType: string): SullurupetaVehicle | null {
  const v = (vehicleType || "").toLowerCase();
  // No owner-confirmed Tempo Traveller / maxi fare on this corridor — never
  // fall back to the sedan fare; let the booking engine quote it instead.
  if (/tempo|traveller|maxi|tt\b|12.?seat/.test(v)) return null;
  if (/crysta|premium_suv|premium suv/.test(v)) return "crysta";
  if (/innova/.test(v)) return "innova";
  if (/suv|ertiga|rumion/.test(v)) return "suv";
  return "sedan";
}

/** Canonical FAQ set — visible FAQ and FAQPage JSON-LD both read this. */
export const SULLURUPETA_FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the distance from Sullurupeta to Chennai Central?",
    answer: "Sullurupeta to Chennai Central (MGR Chennai Central Railway Station) is 85 km via the City route on NH-16.",
  },
  {
    question: "How long does Sullurupeta to Chennai Central take by taxi?",
    answer: "Sullurupeta to Chennai Central takes approximately 3 hours by taxi via the City route on NH-16.",
  },
  {
    question: "What is the taxi fare from Sullurupeta to Chennai Central?",
    answer: `${SULLURUPETA_CENTRAL.directAnswer}`,
  },
  {
    question: "Which vehicles are available from Sullurupeta to Chennai?",
    answer: `Four vehicle options are available on both the Chennai Central and Chennai Airport routes: ${SULLURUPETA_FARE_LIST}. All are fixed one-way transfer fares.`,
  },
  {
    question: "Are toll, GST and driver charges included in the Sullurupeta fare?",
    answer: "Yes. The Sullurupeta to Chennai Central and Sullurupeta to Chennai Airport fares are all-inclusive one-way transfer fares — toll, permit, GST and driver charges are included. The only optional extra is the Airport ORR route from Nallur Toll Plaza, up to ₹400.",
  },
  {
    question: "Which route does the Sullurupeta to Chennai taxi use?",
    answer: "Both the Chennai Central and Chennai Airport transfers use the City route via NH-16. For the Airport transfer only, an optional ORR route from Nallur Toll Plaza is available.",
  },
  {
    question: "What is the distance from Sullurupeta to Chennai Airport?",
    answer: "Sullurupeta to Chennai Airport (Chennai International Airport, MAA) is 95 km via the City route on NH-16.",
  },
  {
    question: "How long does Sullurupeta to Chennai Airport take by taxi?",
    answer: "Sullurupeta to Chennai Airport takes approximately 3 hours by taxi via the City route on NH-16.",
  },
  {
    question: "What is the taxi fare from Sullurupeta to Chennai Airport?",
    answer: `Sullurupeta to Chennai Airport is 95 km and approximately 3 hours via the City route/NH-16. ${FARE_SENTENCE}`,
  },
  {
    question: "Can I take the ORR route to Chennai Airport from Sullurupeta?",
    answer: "Yes. For the Airport transfer you may choose the ORR route from Nallur Toll Plaza to avoid heavy city traffic and save travel time. It is optional, not mandatory.",
  },
  {
    question: "What is the additional charge for the ORR route?",
    answer: "The optional ORR route from Nallur Toll Plaza carries an additional charge of up to ₹400. It is not part of the all-inclusive base fare and applies only if you choose it.",
  },
];

/** Canonical /sullurupeta metadata — React Helmet and prerender both read this. */
export const SULLURUPETA_META = {
  title: "Sullurupeta Taxi ₹3,200 | Chennai Central & Airport Cab",
  description:
    "Sullurupeta to Chennai Central 85 km, Airport 95 km, about 3 hours via NH-16. Fares from ₹3,200; SUV ₹4,500, Innova ₹5,000, Crysta ₹6,000, all-inclusive.",
} as const;
