/**
 * Homepage "choose your cab" section — fleet cards, one-way vs round-trip
 * billing and what each fare type includes.
 *
 * Every number is read from the canonical modules (vehicleCapacity, pricing,
 * premiumVehicleTariff2026, canonicalFacts, pondyRoundTripContent,
 * airportFacts). Nothing here is a new fare, capacity, luggage count or
 * saving claim. It is React-only: the prebuilt homepage HTML has
 * no room left inside its 45 KB budget. No JSON-LD is emitted.
 */
import { FLEET_CATEGORIES, type CommercialCategory } from "./vehicleCapacity";
import { ONEWAY_RATES, ROUNDTRIP_RATES, LOCAL_PACKAGES } from "../lib/pricing";
import { CRYSTA_TARIFF_2026, premiumPackageFor } from "./premiumVehicleTariff2026";
import {
  PUBLISHED_PINS,
  PUBLISHED_DISTANCES,
  ALL_INCLUSIVE_ROUTES,
  ALL_CHARGES_INCLUDED,
  OUTSTATION_INCLUSIONS,
  AIRPORT_INCLUSIONS,
  type InclusionPolicy,
} from "./canonicalFacts";
import { PONDY_ROUND_TRIP_PRICING } from "./pondyRoundTripContent";
import { MAA_PICKUP_ACCESS_CHARGE, MAA_DROP_ACCESS_CHARGE } from "./airportFacts";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const LOCAL_KEY = "8hr-80km";

export const HOME_FLEET_HEADING = "Choose your cab: fleet, billing and what each fare includes";
export const HOME_FLEET_INTRO =
  "Pick the vehicle by passenger count, then check how the trip is billed. Tell us the number and size of your bags when booking so we can confirm the right vehicle.";

export interface HomeFleetCard {
  id: Exclude<CommercialCategory, "premium">;
  name: string;
  capacity: string;
  note: string;
  suits: string;
  outstation: string;
  local: string;
  link: { href: string; label: string };
}

export const HOME_FLEET_CARDS: HomeFleetCard[] = [
  {
    id: "sedan",
    name: FLEET_CATEGORIES.sedan.displayName,
    capacity: `${FLEET_CATEGORIES.sedan.recommendedPassengers} passengers`,
    note: FLEET_CATEGORIES.sedan.configurationNote,
    suits: "Airport transfers, couples, small families and business trips.",
    outstation: `One-way ${inr(ONEWAY_RATES.sedan.perKm)}/km · round trip ${inr(ROUNDTRIP_RATES.sedan.perKm)}/km`,
    local: `8 hr / 80 km local package ${inr(LOCAL_PACKAGES[LOCAL_KEY].sedan)}`,
    link: { href: "/one-way-cab-chennai", label: "One-way cab fares" },
  },
  {
    id: "suv",
    name: FLEET_CATEGORIES.suv.displayName,
    capacity: `${FLEET_CATEGORIES.suv.recommendedPassengers} passengers`,
    note: FLEET_CATEGORIES.suv.configurationNote,
    suits: "Families, senior parents and trips with more luggage.",
    outstation: `One-way ${inr(ONEWAY_RATES.suv.perKm)}/km · round trip ${inr(ROUNDTRIP_RATES.suv.perKm)}/km`,
    local: `8 hr / 80 km local package ${inr(LOCAL_PACKAGES[LOCAL_KEY].suv)}`,
    link: { href: "/outstation-taxi-chennai", label: "Outstation taxi from Chennai" },
  },
  {
    id: "crysta",
    name: FLEET_CATEGORIES.crysta.displayName,
    capacity: `${FLEET_CATEGORIES.crysta.recommendedPassengers} passengers`,
    note: FLEET_CATEGORIES.crysta.configurationNote,
    suits: "Executive travel and longer family journeys.",
    outstation: `Outstation billed as round trip: ${inr(ROUNDTRIP_RATES.crysta.perKm)}/km, ${ROUNDTRIP_RATES.crysta.minKmPerDay} km/day minimum`,
    local: `8 hr / 80 km local package ${inr(premiumPackageFor(CRYSTA_TARIFF_2026, LOCAL_KEY).price)}`,
    link: { href: "/luxury-car-rental-chennai", label: "Premium car rental" },
  },
  {
    id: "tempo",
    name: FLEET_CATEGORIES.tempo.displayName,
    capacity: `${FLEET_CATEGORIES.tempo.recommendedPassengers} passengers`,
    note: FLEET_CATEGORIES.tempo.configurationNote,
    suits: "Pilgrim groups, weddings, office teams and family tours.",
    outstation: `Outstation billed as round trip: ${inr(ROUNDTRIP_RATES.tempo.perKm)}/km`,
    local: `8 hr / 80 km local package ${inr(LOCAL_PACKAGES[LOCAL_KEY].tempo)}`,
    link: { href: "/tempo-traveller-chennai", label: "Tempo Traveller hire" },
  },
];

const pondy = PUBLISHED_PINS.CHENNAI_PONDICHERRY;
const pondyDay = PONDY_ROUND_TRIP_PRICING[0];

export const HOME_BILLING = [
  {
    title: "One-way drop",
    answer:
      `You are billed for the one-way distance only — not for the car's empty return. Sedan ${inr(ONEWAY_RATES.sedan.perKm)}/km and SUV ${inr(ONEWAY_RATES.suv.perKm)}/km, with a ${ONEWAY_RATES.sedan.minBillableKm} km minimum.`,
    example:
      `Example: Chennai → Pondicherry (${PUBLISHED_DISTANCES.CHENNAI_PONDICHERRY} km) is a fixed all-inclusive fare — Sedan ${inr(pondy.sedan!.fare)}, SUV ${inr(pondy.suv!.fare)}.`,
    link: { href: "/chennai-to-pondicherry-taxi", label: "Chennai to Pondicherry taxi" },
  },
  {
    title: "Round trip",
    answer:
      `The same cab and driver stay with you and bring you back. Sedan ${inr(ROUNDTRIP_RATES.sedan.perKm)}/km and SUV ${inr(ROUNDTRIP_RATES.suv.perKm)}/km, with a ${ROUNDTRIP_RATES.sedan.minKmPerDay} km/day minimum and a daily driver allowance.`,
    example:
      `Example: Chennai ↔ Pondicherry ${pondyDay.days.toLowerCase()} package — Sedan ${pondyDay.fare}, SUV ${pondyDay.suv}, up to 300 km.`,
    link: { href: "/chennai-to-pondicherry-round-trip-taxi", label: "Pondicherry round trip" },
  },
] as const;

export const HOME_BILLING_TIP =
  "Only need to be dropped? Book one-way. Returning the same day or keeping the cab for sightseeing? Book a round trip. Innova Crysta and Tempo Traveller outstation trips are billed as round trips.";

/** Fixed corridors shown as examples of all-inclusive fares (only if pinned and all-inclusive). */
const ALL_IN_EXAMPLES: Array<{ id: string; label: string }> = [
  { id: "CHENNAI_PONDICHERRY", label: "Chennai → Pondicherry" },
  { id: "CHENNAI_BANGALORE", label: "Chennai → Bengaluru" },
  { id: "CHENNAI_AIRPORT_SRI_CITY", label: "Chennai Airport → Sri City" },
];
export const HOME_ALL_INCLUSIVE_EXAMPLES = ALL_IN_EXAMPLES.flatMap((e) => {
  const sedan = PUBLISHED_PINS[e.id]?.sedan?.fare;
  return sedan && ALL_INCLUSIVE_ROUTES.has(e.id) ? [`${e.label} Sedan ${inr(sedan)}`] : [];
});

const cell = (included: boolean) => (included ? "Included" : "At actuals");
const row = (fareType: string, detail: string, p: InclusionPolicy) => ({
  fareType,
  detail,
  toll: cell(p.tollIncluded),
  permit: cell(p.permitIncluded),
  parking: cell(p.parkingIncluded),
  bata: cell(p.driverBataIncluded),
});

export const HOME_INCLUSION_COLUMNS = ["Fare type", "Toll", "Interstate permit", "Parking", "Driver allowance"] as const;
export const HOME_INCLUSION_ROWS = [
  row("Fixed all-inclusive corridor fares", HOME_ALL_INCLUSIVE_EXAMPLES.join(" · "), ALL_CHARGES_INCLUDED),
  row("Per-km outstation trips", "One-way and round trips quoted by distance", OUTSTATION_INCLUSIONS),
  row("Chennai Airport transfers", "City transfers on the airport distance bands", AIRPORT_INCLUSIONS),
];

export const HOME_INCLUSION_NOTES = [
  "All-inclusive corridor fares also include GST. Other fixed-fare routes list their inclusions in your written quotation.",
  MAA_PICKUP_ACCESS_CHARGE,
  MAA_DROP_ACCESS_CHARGE,
];

export const HOME_FLEET_LINKS = [
  { href: "/tariff", label: "Full tariff and charges" },
  { href: "/airport-transfers", label: "Chennai Airport transfers" },
  { href: "/round-trip-taxi-chennai", label: "Round-trip taxi" },
  { href: "/chennai-to-bangalore-taxi", label: "Chennai to Bengaluru taxi" },
];
