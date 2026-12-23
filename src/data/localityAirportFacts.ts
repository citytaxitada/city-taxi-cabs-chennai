/**
 * Canonical locality → Chennai Airport (MAA) fact source.
 *
 * SINGLE SOURCE OF TRUTH for every locality airport claim: the React page,
 * the airport card, the FAQ answers, the prerendered HTML and the JSON-LD
 * all read these values. No surface may hardcode a locality airport fare.
 *
 * Distance model: the existing published locality geometry (great-circle
 * distance from the locality centroid to MAA, urban routing factor 1.25,
 * 8 km floor). Fares are NOT derived from that model — they are read from
 * the canonical AIRPORT_SLABS ladder in src/lib/pricing.ts. No fare is
 * invented or rounded here.
 */

import { AIRPORT_SLABS } from "@/lib/pricing";

// Chennai International Airport (MAA)
export const MAA_LAT = 12.9941;
export const MAA_LNG = 80.1709;

export const haversineKm = (lat1: number, lng1: number, lat2: number, lng2: number) => {
  const toRad = (d: number) => (d * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
};

const slabFare = (vehicle: "sedan" | "suv", km: number): number => {
  const slabs = AIRPORT_SLABS[vehicle];
  const hit = slabs.find((s) => km <= s.maxKm);
  return (hit ?? slabs[slabs.length - 1]).price;
};

/**
 * Owner-confirmed road distances (slug → km). These replace the geometry model
 * and publish NO travel time, because none was confirmed.
 */
export const CONFIRMED_AIRPORT_ROAD_KM: Record<string, number> = { velachery: 10.5 };

/** Canonical airport slab fares for a road distance. */
export const airportFaresForKm = (km: number) => ({ sedan: slabFare("sedan", km), suv: slabFare("suv", km) });

export interface LocalityAirportFacts {
  /** False when the distance is owner-confirmed without a confirmed travel time. */
  showTime: boolean;
  driveKm: number;
  offPeakMin: number;
  peakMin: number;
  offPeakLabel: string;
  peakLabel: string;
  sedanFare: number;
  suvFare: number;
  sedanFareText: string;
  suvFareText: string;
  /** Answer-first sentence used identically by React and the prerenderer. */
  answer: string;
}

const fmtTime = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m} min`);
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * Localities that are corridors rather than a single point. The airport
 * answer must be anchored to a named reference point, never presented as a
 * single distance for the whole stretch.
 */
export const CORRIDOR_REFERENCE_POINTS: Record<string, string> = {
  ecr: "Thiruvanmiyur Junction (start of ECR)",
};

export const getLocalityAirportFacts = (
  localityName: string,
  latitude: number,
  longitude: number,
  slug?: string,
): LocalityAirportFacts => {
  const confirmedKm = slug ? CONFIRMED_AIRPORT_ROAD_KM[slug] : undefined;
  const driveKm = confirmedKm ?? Math.max(8, Math.round(haversineKm(latitude, longitude, MAA_LAT, MAA_LNG) * 1.25));
  const offPeakMin = Math.round(driveKm * 2.5);
  const peakMin = Math.round(driveKm * 3.5);
  const sedanFare = slabFare("sedan", driveKm);
  const suvFare = slabFare("suv", driveKm);

  const reference = slug ? CORRIDOR_REFERENCE_POINTS[slug] : undefined;
  const origin = reference
    ? `${localityName} — measured from ${reference}`
    : localityName;
  const answer = confirmedKm !== undefined
    ? `Chennai Airport (MAA) is ${driveKm} km by road from ${localityName}. The airport transfer fare is ${inr(sedanFare)} sedan and ${inr(suvFare)} SUV, available 24/7 on advance booking with doorstep pickup.`
    : reference
    ? `${localityName} is a coastal corridor, not a single point. Measured from ${reference}, Chennai Airport (MAA) is about ${driveKm} km, roughly ${fmtTime(offPeakMin)} off-peak and ${fmtTime(peakMin)} in peak traffic. The airport transfer fare is ${inr(sedanFare)} sedan and ${inr(suvFare)} SUV; pickups further down ECR are quoted from the pickup point you enter.`
    : `Chennai Airport (MAA) is about ${driveKm} km from ${origin} — roughly ${fmtTime(offPeakMin)} off-peak and ${fmtTime(peakMin)} in peak traffic. The airport transfer fare is ${inr(sedanFare)} sedan and ${inr(suvFare)} SUV, available 24/7 on advance booking with doorstep pickup.`;

  return {
    showTime: confirmedKm === undefined,
    driveKm,
    offPeakMin,
    peakMin,
    offPeakLabel: fmtTime(offPeakMin),
    peakLabel: fmtTime(peakMin),
    sedanFare,
    suvFare,
    sedanFareText: inr(sedanFare),
    suvFareText: inr(suvFare),
    answer,
  };
};

/**
 * Resolves canonical airport tokens inside locality copy so that the data
 * file never stores a literal airport fare. Used identically by the React
 * page and the prerenderer, guaranteeing byte-identical primary answers.
 */
export const resolveLocalityTokens = (text: string, facts: LocalityAirportFacts): string =>
  text
    .replace(/\{AIRPORT_KM\}/g, String(facts.driveKm))
    .replace(/\{AIRPORT_SEDAN\}/g, facts.sedanFareText)
    .replace(/\{AIRPORT_SUV\}/g, facts.suvFareText)
    .replace(/\{AIRPORT_OFFPEAK\}/g, facts.offPeakLabel)
    .replace(/\{AIRPORT_PEAK\}/g, facts.peakLabel)
    .replace(/\{AIRPORT_ANSWER\}/g, facts.answer);
