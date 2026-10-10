/**
 * Curated Chennai hotel destinations for airport transfers.
 *
 * These are destination examples only — NOT partnerships. Deliberately no
 * fares, distances, travel times or ratings here: fares come only from the
 * existing quotation engine (pricing.ts) after live routing, in each direction.
 */
export interface ChennaiHotel {
  id: string;
  name: string;
  /** Neighbourhood shown for disambiguation. */
  area: string;
}

export const CHENNAI_HOTELS: ChennaiHotel[] = [
  { id: "itc-grand-chola", name: "ITC Grand Chola", area: "Guindy" },
  { id: "leela-palace", name: "The Leela Palace Chennai", area: "MRC Nagar" },
  { id: "taj-coromandel", name: "Taj Coromandel", area: "Nungambakkam" },
  { id: "hyatt-regency", name: "Hyatt Regency Chennai", area: "Teynampet" },
  { id: "park-hyatt", name: "Park Hyatt Chennai", area: "Guindy" },
  { id: "radisson-blu-city-centre", name: "Radisson Blu Hotel Chennai City Centre", area: "Egmore" },
  { id: "grt-grand", name: "Grand Chennai by GRT Hotels", area: "T. Nagar" },
  { id: "hablis", name: "Hablis Hotel Chennai", area: "Guindy" },
  { id: "holiday-inn-omr", name: "Holiday Inn Chennai OMR IT Expressway", area: "OMR" },
  { id: "holiday-inn-express-omr", name: "Holiday Inn Express Chennai OMR Thoraipakkam", area: "Thoraipakkam" },
];

export const MAA_PICKUP_LABEL = "Chennai Airport";

const label = (destination: string, area?: string) =>
  area ? `${destination}, ${area}, Chennai` : destination;

const q = (params: Record<string, string>) => new URLSearchParams(params).toString();

/** Arrival transfer: MAA → hotel, into the existing homepage booking funnel. */
export const arrivalTransferHref = (destination: string, area?: string) =>
  `/?${q({ pickup: MAA_PICKUP_LABEL, drop: label(destination, area), serviceType: "airport-transfer" })}#booking`;

/** Departure transfer: hotel → MAA. Fare is re-quoted for this direction. */
export const departureTransferHref = (destination: string, area?: string) =>
  `/?${q({ pickup: label(destination, area), drop: MAA_PICKUP_LABEL, serviceType: "airport-transfer" })}#booking`;

/** Local / full-day cab starting at the hotel. */
export const localCabHref = (pickup: string) =>
  `/?${q({ pickup, serviceType: "local-cab" })}#booking`;

/** Trip Planner with the hotel as start point. */
export const tripPlannerHref = (start: string) => `/trip-planner?${q({ start })}`;

/** Customer-convenience map links (never used for fare calculation). */
export const googleMapsHref = (destination: string, area?: string) =>
  `https://www.google.com/maps/dir/?api=1&${q({ origin: "Chennai International Airport", destination: label(destination, area) })}`;
export const appleMapsHref = (destination: string, area?: string) =>
  `https://maps.apple.com/?${q({ saddr: "Chennai International Airport", daddr: label(destination, area) })}`;

/** True when a location string refers to Chennai Airport (MAA). */
export const isAirportText = (s?: string) => !!s && /airport|\bmaa\b|meenambakkam/i.test(s);
