/**
 * Owner-published Chennai Airport (MAA) → Tirupati / Tirumala one-way transfers.
 *
 * READ-ONLY derivation layer: every number comes from PUBLISHED_PINS /
 * PUBLISHED_DISTANCES in `canonicalFacts.ts`. No fare is written here.
 * These are two DISTINCT commercial products and must never be merged, and
 * neither may be confused with the city-origin Chennai → Tirupati leg (140 km).
 */

import { airportTirupatiCopy, airportTirumalaCopy } from "./commercialCopy";

export interface PinnedAirportRoute {
  routeId: string;
  origin: string;
  destination: string;
  distanceKm: number;
  distanceText: string;
  tripType: "One way";
  allInclusive: true;
  sedanText: string;
  suvText: string;
  crystaText: string;
  tempoText: string;
  /** "Chennai Airport (MAA) → Tirupati — 160 km, one way…" */
  answer: string;
}

const build = (
  copy: typeof airportTirupatiCopy,
  routeId: string,
  destination: string,
): PinnedAirportRoute => {
  if (!copy || !copy.tempoText) {
    throw new Error(`Missing canonical pin for ${routeId}`);
  }
  return Object.freeze({
    routeId,
    origin: "Chennai Airport (MAA)",
    destination,
    distanceKm: copy.distanceKm,
    distanceText: copy.distanceText,
    tripType: "One way" as const,
    allInclusive: true as const,
    sedanText: copy.sedanText,
    suvText: copy.suvText,
    crystaText: copy.crystaText,
    tempoText: copy.tempoText,
    answer:
      `Chennai Airport (MAA) to ${destination} is ${copy.distanceText}, one way. ` +
      `Published one-way transfer fares: Sedan ${copy.sedanText}, SUV (Ertiga / Carens) ${copy.suvText}, ` +
      `Innova Crysta ${copy.crystaText} and Tempo Traveller ${copy.tempoText}. Fare inclusive of all charges.`,
  });
};

export const AIRPORT_TIRUPATI_ROUTE = build(
  airportTirupatiCopy,
  "CHENNAI_AIRPORT_TIRUPATI",
  "Tirupati",
);

export const AIRPORT_TIRUMALA_ROUTE = build(
  airportTirumalaCopy,
  "CHENNAI_AIRPORT_TIRUMALA",
  "Tirumala",
);

export const PINNED_AIRPORT_ROUTES: PinnedAirportRoute[] = [
  AIRPORT_TIRUPATI_ROUTE,
  AIRPORT_TIRUMALA_ROUTE,
];

/** Offer nodes for an existing Service graph — never a new LocalBusiness. */
export const pinnedAirportOffers = (route: PinnedAirportRoute) =>
  (
    [
      ["Sedan", route.sedanText],
      ["SUV (Ertiga / Carens)", route.suvText],
      ["Innova Crysta", route.crystaText],
      ["Tempo Traveller", route.tempoText],
    ] as const
  ).map(([name, text]) => ({
    "@type": "Offer",
    name: `${route.origin} to ${route.destination} — ${name}`,
    price: Number(text.replace(/[^0-9]/g, "")),
    priceCurrency: "INR",
    availability: "https://schema.org/InStock",
    description: `One-way transfer, ${route.distanceText}. Fare inclusive of all charges.`,
  }));
