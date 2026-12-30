import { PONDY_TEMPO } from "./pondyTempoFacts";
import { EKAM_FARES, EKAM_CONFIRMED_AT, EKAM_ORIGINS, EKAM_ENDPOINT, EKAM_PRICE_ANSWER } from "./ekamFacts";
import { OWNER_DIRECTIONAL_FARES, type OwnerDirectionalFare } from "./ownerDirectionalFares";
/**
 * CANONICAL COMMERCIAL FACT LAYER — Agentic Commercial Data Integrity v1.0
 *
 * One fact. One authority. Multiple representations. Zero contradiction.
 *
 * This module is the single authority for route identity, canonical URL,
 * distance, fare and inclusion policy. Every agent-facing surface (MCP tools,
 * validation scripts, generated reports) MUST read from here.
 *
 * Authority rules
 * ---------------
 * 1. FARES ARE NEVER LITERALS HERE. They are derived at module load from
 *    `src/lib/pricing.ts` — the same engine the live booking flow uses. A
 *    derived fare is labelled `ESTIMATED`. Only an owner-published, verified
 *    figure may be labelled `PUBLISHED`, and it must be pinned explicitly in
 *    `PUBLISHED_PINS` with a verification date.
 * 2. CANONICAL URLs ARE NEVER STRING-BUILT FROM A DESTINATION NAME. They are
 *    derived with the exact same expression `src/App.tsx` uses to register the
 *    route (`/chennai-to-${id.replace(/^chennai-/, "")}-taxi`) or taken from an
 *    explicit override. `scripts/audit-commercial-facts.mjs` asserts every
 *    canonical URL is a real registered route.
 * 3. CONFLICTS ARE NEVER SILENTLY RESOLVED. A commercial value that the
 *    repository contradicts and that cannot be settled from an authoritative
 *    record is registered in `UNRESOLVED_FACTS` and blocked from
 *    synchronisation until the business owner confirms it.
 *
 * Import safety: no React, no I/O, no env reads. Consumed by the MCP edge
 * bundle and by build-time validators — NOT by the client critical path.
 */

import { allRoutes, type RouteInfo } from "./allRoutes";
import { businessFacts } from "./businessFacts";
import { SRI_CITY_AIRPORT_FACTS } from "./sriCityAirportFacts";
import { calculateFare, type FareVehicle } from "../lib/pricing";
import {
  SULLURUPETA_CENTRAL,
  SULLURUPETA_AIRPORT,
  SULLURUPETA_CONFIRMED_AT,
  SULLURUPETA_EVIDENCE,
} from "./sullurupetaFacts";
import { BANGALORE_FACTS, BANGALORE_CONFIRMED_AT, BANGALORE_EVIDENCE } from "./bangaloreFacts";
import { RAMESWARAM_PRIMARY, RAMESWARAM_ALTERNATE, RAMESWARAM_CONFIRMED_AT, RAMESWARAM_INCLUSION } from "./rameswaramFacts";

// ─── Types ──────────────────────────────────────────────────────────────────

export type ServiceType =
  | "outstation_oneway"
  | "outstation_roundtrip"
  | "airport_transfer"
  | "local_package";

export type FareStatus = "PUBLISHED" | "ESTIMATED";
export type FactStatus = "ACTIVE" | "INACTIVE" | "PENDING_VERIFICATION";
export type Confidence = "high" | "medium" | "low";
export type DistanceType =
  | "road_km_one_way"
  | "road_km_round_trip"
  | "PUBLISHED_ROUTE_DISTANCE";

export interface FareFact {
  vehicleType: FareVehicle;
  fare: number;
  currency: "INR";
  fareStatus: FareStatus;
  perKm: number;
  formula: string;
}

export interface InclusionPolicy {
  tollIncluded: boolean;
  permitIncluded: boolean;
  gstIncluded: boolean;
  parkingIncluded: boolean;
  driverBataIncluded: boolean;
}

export interface CanonicalRouteFact {
  factId: string;
  routeId: string;
  origin: string;
  destination: string;
  aliases: string[];
  serviceType: ServiceType;
  distanceKm: number;
  distanceType: DistanceType;
  duration: string;
  destinationType: RouteInfo["destinationType"];
  canonicalUrl: string;
  fares: Record<FareVehicle, FareFact>;
  inclusions: InclusionPolicy;
  validFrom: string;
  validUntil: string | null;
  lastVerified: string;
  status: FactStatus;
  confidence: Confidence;
  source: string;
}

// ─── Policy constants ───────────────────────────────────────────────────────

/**
 * Inclusion policy for outstation one-way fares, as published on the tariff
 * page and in `src/lib/pricing.ts` (`tollEstimate` is always 0 under the
 * current model — tolls are billed separately at actuals).
 */
export const OUTSTATION_INCLUSIONS: InclusionPolicy = {
  tollIncluded: false,
  permitIncluded: false,
  gstIncluded: false,
  parkingIncluded: false,
  driverBataIncluded: true,
};

/** Airport slab fares are flat, and do not carry a separate driver bata line. */
export const AIRPORT_INCLUSIONS: InclusionPolicy = {
  tollIncluded: false,
  permitIncluded: false,
  gstIncluded: false,
  parkingIncluded: false,
  driverBataIncluded: true,
};

export const CANONICAL_SOURCE = "src/lib/pricing.ts (rate engine) + src/data/allRoutes.ts (route identity)";

/** Date the current rate card came into effect (rate constants unchanged since). */
export const RATE_CARD_VALID_FROM = "2026-01-01";

const VEHICLES: FareVehicle[] = ["sedan", "suv", "crysta", "tempo"];

/** Date the business owner confirmed the pinned published fares. */
const OWNER_CONFIRMED_AT = "2026-08-23";
const OWNER_EVIDENCE =
  "Business owner confirmation, 23 Aug 2026: published route card — fare inclusive of all charges, no hidden charges.";

/** Owner confirmation for the Chennai Airport → Tirupati / Tirumala transfers. */
const AIRPORT_TIRU_CONFIRMED_AT = "2026-09-24";
const AIRPORT_TIRU_EVIDENCE =
  "Business owner confirmation, 24 Sep 2026: published one-way airport transfer fares — fare inclusive of all charges.";

/** Owner confirmation for the city-origin Chennai → Tirupati / Tirumala SUV fares. */
const CITY_TIRUPATI_CONFIRMED_AT = "2026-09-24";
const CITY_TIRUPATI_EVIDENCE =
  "Business owner confirmation, 24 Sep 2026 (final SUV matrix): Chennai → Tirupati 160 km SUV (Ertiga/Carens) ₹5,800; Chennai → Tirumala 180 km SUV (Ertiga/Carens) ₹6,300. The earlier ₹6,700 SUV fare is cancelled.";

/** Owner confirmation for the city-origin Chennai → Tirupati sedan one-way fare. */
const CITY_TIRUPATI_SEDAN_CONFIRMED_AT = "2026-11-10";
const CITY_TIRUPATI_SEDAN_EVIDENCE =
  "Business owner confirmation, 10 Nov 2026: Chennai city → Tirupati one-way Sedan ₹3,500 is final everywhere. Toll, AP permit and driver bata follow the city-origin quotation; the Chennai Airport → Tirupati transfer remains a separate all-inclusive product.";

/** Owner confirmation for the Gummidipoondi service-area route cluster. */
const GUMMIDIPOONDI_CONFIRMED_AT = "2026-09-25";
const GUMMIDIPOONDI_EVIDENCE =
  "Business owner confirmation, 25 Sep 2026: Gummidipoondi cluster published one-way fares. Gummidipoondi is a service area / stationed-fleet operating hub, not a physical office.";


/** Owner confirmation for the Pondicherry corridor reverse and MAA legs. */
const PONDY_CORRIDOR_CONFIRMED_AT = "2026-11-06";
const PONDY_CORRIDOR_EVIDENCE =
  "Business owner confirmation, 6 Nov 2026: Pondicherry → Chennai and Chennai Airport (MAA) → Pondicherry are 150 km via ECR, Sedan ₹3,200 / SUV ₹4,800 / Innova Crysta ₹5,500 one-way, inclusive of all charges including airport parking, toll and interstate permit.";

// ─── Route identity ─────────────────────────────────────────────────────────

/** `chennai-pondicherry` → `CHENNAI_PONDICHERRY`. Deterministic, collision-free. */
export const toRouteId = (slugId: string): string =>
  slugId.trim().toLowerCase().replace(/[^a-z0-9]+/g, "_").toUpperCase();

/**
 * Canonical URL for an outstation route.
 *
 * MUST mirror the registration expression in `src/App.tsx`:
 *   path={`/chennai-to-${r.id.replace(/^chennai-/, "")}-taxi`}
 *
 * Never concatenate a display name — `match.id` already carries the origin
 * prefix, which is what produced the `/chennai-to-chennai-pondicherry-taxi`
 * defect (Agentic Web Audit v1.0, D-1).
 */
export const CANONICAL_URL_OVERRIDES: Record<string, string> = {
  // Bespoke pages that take precedence over the generated route in App.tsx.
  "chennai-pondicherry": "/chennai-to-pondicherry-taxi",
  "chennai-tirupati": "/chennai-to-tirupati-taxi",
  "chennai-bangalore": "/chennai-to-bangalore-taxi",
};

export function canonicalPathForRouteId(slugId: string): string {
  const override = CANONICAL_URL_OVERRIDES[slugId];
  if (override) return override;
  return `/chennai-to-${slugId.replace(/^chennai-/, "")}-taxi`;
}

export const absoluteUrl = (path: string): string => `${businessFacts.website}${path}`;

// ─── Published pins ─────────────────────────────────────────────────────────

/**
 * Owner-published fares that override the derived estimate.
 *
 * A pin may only be added with a verification date and an evidence note. An
 * unpinned fare is `ESTIMATED` and MUST be presented as a calculated estimate,
 * never as a fixed published fare.
 *
 * INTENTIONALLY EMPTY: as of 2026-08-22 no route fare in this repository has an
 * owner-verified published figure that survives cross-surface comparison. See
 * `UNRESOLVED_FACTS`.
 */
const SRI_CITY_TERMINAL_CONFIRMED_AT = "2026-09-29";
const SRI_CITY_TERMINAL_EVIDENCE = "Owner-confirmed terminal ↔ Sri City fixed one-way fare, inclusive of toll, permit, GST, parking and driver bata.";

export const PUBLISHED_PINS: Record<
  string,
  Partial<Record<FareVehicle, { fare: number; verifiedAt: string; evidence: string }>>
> = {
  ...Object.fromEntries(EKAM_ORIGINS.map(o => [o.routeId, Object.fromEntries(Object.entries(EKAM_FARES).map(([v, fare]) => [v, { fare, verifiedAt: EKAM_CONFIRMED_AT, evidence: EKAM_PRICE_ANSWER }]))])),
  CHENNAI_RAMESWARAM: {
    sedan: { fare: RAMESWARAM_PRIMARY.sedan, verifiedAt: RAMESWARAM_CONFIRMED_AT, evidence: RAMESWARAM_INCLUSION },
    suv: { fare: RAMESWARAM_PRIMARY.suv, verifiedAt: RAMESWARAM_CONFIRMED_AT, evidence: RAMESWARAM_INCLUSION },
  },
  CHENNAI_RAMESWARAM_VIA_MADURAI: {
    sedan: { fare: RAMESWARAM_ALTERNATE.sedan, verifiedAt: RAMESWARAM_CONFIRMED_AT, evidence: RAMESWARAM_INCLUSION },
    suv: { fare: RAMESWARAM_ALTERNATE.suv, verifiedAt: RAMESWARAM_CONFIRMED_AT, evidence: RAMESWARAM_INCLUSION },
  },
  // Owner-confirmed 2026-08-23. "Fare inclusive of all charges. No Hidden Charges."
  CHENNAI_PONDICHERRY: {
    sedan: { fare: 3200, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
    suv: { fare: 4800, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
  },
  // Owner-confirmed 2026-11-06 — MAA → Pondicherry, all-inclusive (airport
  // parking, toll, interstate permit). Separate identity from the city leg.
  CHENNAI_AIRPORT_PONDICHERRY: {
    sedan: { fare: 3200, verifiedAt: PONDY_CORRIDOR_CONFIRMED_AT, evidence: PONDY_CORRIDOR_EVIDENCE },
    suv: { fare: 4800, verifiedAt: PONDY_CORRIDOR_CONFIRMED_AT, evidence: PONDY_CORRIDOR_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: PONDY_CORRIDOR_CONFIRMED_AT, evidence: PONDY_CORRIDOR_EVIDENCE },
  },
  // Owner-confirmed 2026-11-06 — explicit reverse route identity.
  PONDICHERRY_CHENNAI: {
    sedan: { fare: 3200, verifiedAt: PONDY_CORRIDOR_CONFIRMED_AT, evidence: PONDY_CORRIDOR_EVIDENCE },
    suv: { fare: 4800, verifiedAt: PONDY_CORRIDOR_CONFIRMED_AT, evidence: PONDY_CORRIDOR_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: PONDY_CORRIDOR_CONFIRMED_AT, evidence: PONDY_CORRIDOR_EVIDENCE },
  },
  CHENNAI_AIRPORT_SRI_CITY: {
    sedan: { fare: 3000, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
    suv: { fare: 4500, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
    tempo: { fare: 10500, verifiedAt: OWNER_CONFIRMED_AT, evidence: OWNER_EVIDENCE },
  },
  // Owner-confirmed 2026-09-29 — Chennai terminal ↔ Sri City fixed one-way
  // fares, inclusive of all charges. Distances unverified → NOT published.
  MAS_SRI_CITY: {
    sedan: { fare: 3000, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    suv: { fare: 4500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    tempo: { fare: 10500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
  },
  CBMT_SRI_CITY: {
    sedan: { fare: 3000, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    suv: { fare: 4500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    tempo: { fare: 10500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
  },
  KILAMBAKKAM_SRI_CITY: {
    sedan: { fare: 3500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    suv: { fare: 5500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    crysta: { fare: 6000, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
    tempo: { fare: 11500, verifiedAt: SRI_CITY_TERMINAL_CONFIRMED_AT, evidence: SRI_CITY_TERMINAL_EVIDENCE },
  },
  // Owner-confirmed 2026-11-24 (Option A) — generic Chennai ↔ Sri City fixed
  // one-way, all-inclusive; same matrix as MAS/CMBT terminal pins.
  CHENNAI_SRI_CITY: {
    sedan: { fare: 3000, verifiedAt: "2026-11-24", evidence: SRI_CITY_TERMINAL_EVIDENCE },
    suv: { fare: 4500, verifiedAt: "2026-11-24", evidence: SRI_CITY_TERMINAL_EVIDENCE },
    crysta: { fare: 5500, verifiedAt: "2026-11-24", evidence: SRI_CITY_TERMINAL_EVIDENCE },
    tempo: { fare: 10500, verifiedAt: "2026-11-24", evidence: SRI_CITY_TERMINAL_EVIDENCE },
  },
  // Owner-confirmed 2026-09-24. One-way airport transfer, fare inclusive of all
  // charges. DISTINCT from the city-origin Chennai → Tirupati route (160 km).
  CHENNAI_AIRPORT_TIRUPATI: {
    sedan: { fare: 3500, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
    suv: { fare: 5800, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
    crysta: { fare: 9050, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
    tempo: { fare: 14050, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
  },
  // Owner-confirmed 2026-09-24. One-way airport transfer to Tirumala hill,
  // DISTINCT from Chennai Airport → Tirupati (160 km).
  CHENNAI_AIRPORT_TIRUMALA: {
    sedan: { fare: 4200, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
    suv: { fare: 6300, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
    crysta: { fare: 9520, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
    tempo: { fare: 15550, verifiedAt: AIRPORT_TIRU_CONFIRMED_AT, evidence: AIRPORT_TIRU_EVIDENCE },
  },
  // Owner-confirmed 2026-09-24 (final SUV matrix). CITY-ORIGIN Chennai →
  // Tirupati (160 km), a SEPARATE product from Chennai Airport → Tirupati.
  // Sedan (2026-11-10) and SUV (Ertiga/Carens) are owner-pinned; other vehicle
  // classes remain engine estimates. Not all-inclusive: toll, AP permit and
  // bata apply.
  CHENNAI_TIRUPATI: {
    suv: { fare: 5800, verifiedAt: CITY_TIRUPATI_CONFIRMED_AT, evidence: CITY_TIRUPATI_EVIDENCE },
    sedan: { fare: 3500, verifiedAt: CITY_TIRUPATI_SEDAN_CONFIRMED_AT, evidence: CITY_TIRUPATI_SEDAN_EVIDENCE },
  },
  // Owner-confirmed 2026-09-24 (final SUV matrix). CITY-ORIGIN Chennai →
  // Tirumala (180 km), SEPARATE from Chennai Airport → Tirumala.
  CHENNAI_TIRUMALA: {
    suv: { fare: 6300, verifiedAt: CITY_TIRUPATI_CONFIRMED_AT, evidence: CITY_TIRUPATI_EVIDENCE },
  },
  // ── Gummidipoondi service-area cluster ────────────────────────────────
  // Owner-confirmed 2026-09-25. Gummidipoondi is a SERVICE AREA / stationed-
  // fleet operating hub (no physical office). Each leg is a distinct route
  // identity — never matched on destination alone.
  GUMMIDIPOONDI_CHENNAI: {
    sedan: { fare: 1800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 2800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    tempo: { fare: 7500, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  GUMMIDIPOONDI_AIRPORT: {
    sedan: { fare: 1800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 2800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  GUMMIDIPOONDI_SRI_CITY: {
    sedan: { fare: 1500, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 2500, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  GUMMIDIPOONDI_TADA: {
    sedan: { fare: 1200, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 1800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  // Chennai ↔ Tada fixed one-way fare, inclusive of toll, AP-TN permit,
  // driver bata and GST — taken from the existing /tada-to-chennai-taxi record.
  CHENNAI_TADA: {
    sedan: { fare: 3000, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: "Published Tada corridor flat fare (reverseRouteContent tada-to-chennai-taxi), all-inclusive." },
    suv: { fare: 5200, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: "Published Tada corridor flat fare (reverseRouteContent tada-to-chennai-taxi), all-inclusive." },
    tempo: { fare: 11500, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: "Published Tada corridor flat fare (reverseRouteContent tada-to-chennai-taxi), all-inclusive." },
  },
  GUMMIDIPOONDI_PONNERI: {
    sedan: { fare: 1000, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 1600, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  GUMMIDIPOONDI_NELLORE: {
    sedan: { fare: 3800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 5200, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  // Sullurupeta town and Sullurupeta Railway Station (SPE) are DISTINCT search
  // intents that share the same canonical 32 km distance and fares.
  GUMMIDIPOONDI_SULLURUPETA: {
    sedan: { fare: 2200, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 3300, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  GUMMIDIPOONDI_SULLURUPETA_SPE: {
    sedan: { fare: 2200, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 3300, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  // All-inclusive one-way pilgrim transfers (see ALL_INCLUSIVE_ROUTES).
  GUMMIDIPOONDI_TIRUPATI: {
    sedan: { fare: 3800, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 6000, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  GUMMIDIPOONDI_TIRUMALA: {
    sedan: { fare: 4200, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
    suv: { fare: 6600, verifiedAt: GUMMIDIPOONDI_CONFIRMED_AT, evidence: GUMMIDIPOONDI_EVIDENCE },
  },
  // ── Sullurupeta corridor (owner-confirmed 2026-10-01) ──────────────────
  // Values come from src/data/sullurupetaFacts.ts — never literals here.
  // Innova (₹5,000) has no FareVehicle class; pinnedFare.ts resolves it from
  // the same source.
  SULLURUPETA_CHENNAI_CENTRAL: {
    sedan: { fare: SULLURUPETA_CENTRAL.fares.sedan, verifiedAt: SULLURUPETA_CONFIRMED_AT, evidence: SULLURUPETA_EVIDENCE },
    suv: { fare: SULLURUPETA_CENTRAL.fares.suv, verifiedAt: SULLURUPETA_CONFIRMED_AT, evidence: SULLURUPETA_EVIDENCE },
    crysta: { fare: SULLURUPETA_CENTRAL.fares.crysta, verifiedAt: SULLURUPETA_CONFIRMED_AT, evidence: SULLURUPETA_EVIDENCE },
  },
  SULLURUPETA_AIRPORT: {
    sedan: { fare: SULLURUPETA_AIRPORT.fares.sedan, verifiedAt: SULLURUPETA_CONFIRMED_AT, evidence: SULLURUPETA_EVIDENCE },
    suv: { fare: SULLURUPETA_AIRPORT.fares.suv, verifiedAt: SULLURUPETA_CONFIRMED_AT, evidence: SULLURUPETA_EVIDENCE },
    crysta: { fare: SULLURUPETA_AIRPORT.fares.crysta, verifiedAt: SULLURUPETA_CONFIRMED_AT, evidence: SULLURUPETA_EVIDENCE },
  },
  // ── Chennai ↔ Bengaluru (owner-confirmed 2026-10-02, src/data/bangaloreFacts.ts) ──
  CHENNAI_BANGALORE: {
    sedan: { fare: BANGALORE_FACTS.fares.sedan, verifiedAt: BANGALORE_CONFIRMED_AT, evidence: BANGALORE_EVIDENCE },
    suv: { fare: BANGALORE_FACTS.fares.suv, verifiedAt: BANGALORE_CONFIRMED_AT, evidence: BANGALORE_EVIDENCE },
    crysta: { fare: BANGALORE_FACTS.fares.crysta, verifiedAt: BANGALORE_CONFIRMED_AT, evidence: BANGALORE_EVIDENCE },
    tempo: { fare: BANGALORE_FACTS.fares.tempo, verifiedAt: BANGALORE_CONFIRMED_AT, evidence: BANGALORE_EVIDENCE },
  },
};

/** Owner-published durations (minutes) for pinned routes. */
export const PUBLISHED_DURATIONS_MIN: Record<string, number> = {
  CHENNAI_AIRPORT_SRI_CITY: SRI_CITY_AIRPORT_FACTS.durationMinutes,
  SULLURUPETA_CHENNAI_CENTRAL: SULLURUPETA_CENTRAL.durationMinutes,
  SULLURUPETA_AIRPORT: SULLURUPETA_AIRPORT.durationMinutes,
  CHENNAI_BANGALORE: BANGALORE_FACTS.durationMinutes,
};

/** Owner confirmation stamp for the city-origin Chennai → Tirupati SUV fare. */
export const CITY_TIRUPATI_SUV_FARE = 5800;

/** Owner confirmation stamp for the city-origin Chennai → Tirumala SUV fare. */
export const CITY_TIRUMALA_SUV_FARE = 6300;


/** Owner confirmation stamp for the two pinned airport → Tirupati/Tirumala routes. */
export const AIRPORT_TIRU_CONFIRMED_AT_VALUE = "2026-09-24";

/** Date the business owner confirmed the pinned published fares. */
export const OWNER_CONFIRMED_AT_VALUE = "2026-08-23";

/**
 * Owner-published route distances. These override the browse dataset distance
 * for canonical purposes and are labelled `PUBLISHED_ROUTE_DISTANCE`.
 */
export const PUBLISHED_DISTANCES: Record<string, number> = {
  CHENNAI_RAMESWARAM: RAMESWARAM_PRIMARY.distanceKm,
  CHENNAI_RAMESWARAM_VIA_MADURAI: RAMESWARAM_ALTERNATE.distanceKm,
  CHENNAI_PONDICHERRY: 150,
  // Owner-confirmed 2026-11-06 — whole Pondicherry corridor is 150 km.
  CHENNAI_AIRPORT_PONDICHERRY: 150,
  PONDICHERRY_CHENNAI: 150,
  CHENNAI_AIRPORT_SRI_CITY: 90,
  // Owner-confirmed 2026-09-24. Airport-origin routes; kept as separate route
  // identities from the city-origin legs even though the distances match.
  CHENNAI_AIRPORT_TIRUPATI: 160,
  CHENNAI_AIRPORT_TIRUMALA: 180,
  // Owner-confirmed 2026-09-24 (final matrix). City-origin legs.
  CHENNAI_TIRUPATI: 160,
  CHENNAI_TIRUMALA: 180,

  // Owner-confirmed 2026-08-25. Resolves the 45 km vs 305 km conflict in
  // favour of 305 km (Public AI/GEO/AEO Fact Consistency Audit v1.0).
  CHENNAI_HOSUR: 305,

  // Owner-confirmed 2026-09-25 — Gummidipoondi service-area cluster.
  GUMMIDIPOONDI_CHENNAI: 60,
  GUMMIDIPOONDI_AIRPORT: 60,
  GUMMIDIPOONDI_SRI_CITY: 32,
  GUMMIDIPOONDI_TADA: 24,
  CHENNAI_TADA: 85,
  GUMMIDIPOONDI_PONNERI: 22,
  GUMMIDIPOONDI_NELLORE: 110,
  // Sullurupeta town and Sullurupeta Railway Station (SPE) share 32 km.
  // A 35 km SPE value is retired and banned by the truth-sync guard.
  GUMMIDIPOONDI_SULLURUPETA: 32,
  GUMMIDIPOONDI_SULLURUPETA_SPE: 32,
  GUMMIDIPOONDI_TIRUPATI: 114,
  GUMMIDIPOONDI_TIRUMALA: 134,
  // Owner-confirmed 2026-10-01 — Central and Airport are DISTINCT distances.
  SULLURUPETA_CHENNAI_CENTRAL: SULLURUPETA_CENTRAL.distanceKm,
  SULLURUPETA_AIRPORT: SULLURUPETA_AIRPORT.distanceKm,
  CHENNAI_SULLURUPETA: SULLURUPETA_CENTRAL.distanceKm,
  CHENNAI_BANGALORE: BANGALORE_FACTS.distanceKm,
};

/** All-inclusive published fares carry no extra charge lines. */
export const ALL_CHARGES_INCLUDED: InclusionPolicy = {
  tollIncluded: true,
  permitIncluded: true,
  gstIncluded: true,
  parkingIncluded: true,
  driverBataIncluded: true,
};

/** Routes whose published fare is explicitly inclusive of all charges. */
export const ALL_INCLUSIVE_ROUTES = new Set([
  "CHENNAI_AIRPORT_EKAM", "TIRUPATI_AIRPORT_EKAM", "NEMAM_EKAM",
  "CHENNAI_RAMESWARAM",
  "CHENNAI_RAMESWARAM_VIA_MADURAI",
  "CHENNAI_PONDICHERRY",
  // Owner-confirmed 2026-11-06 — Pondicherry reverse and MAA legs.
  "PONDICHERRY_CHENNAI",
  "CHENNAI_AIRPORT_PONDICHERRY",
  "CHENNAI_TADA",
  "CHENNAI_AIRPORT_SRI_CITY",
  "CHENNAI_AIRPORT_TIRUPATI",
  "CHENNAI_AIRPORT_TIRUMALA",
  // Owner-confirmed 2026-09-25 — one-way fare inclusive of all charges.
  "GUMMIDIPOONDI_TIRUPATI",
  "GUMMIDIPOONDI_TIRUMALA",
  // Owner-confirmed 2026-09-29 — Chennai terminal ↔ Sri City.
  "MAS_SRI_CITY",
  "CBMT_SRI_CITY",
  "KILAMBAKKAM_SRI_CITY",
  "CHENNAI_SRI_CITY",
  // Owner-confirmed 2026-10-01 — Sullurupeta corridor.
  "SULLURUPETA_CHENNAI_CENTRAL",
  "SULLURUPETA_AIRPORT",
  "CHENNAI_BANGALORE",
]);

/**
 * How a published route's price is presented to the customer.
 *
 * `PUBLISHED_FIXED_ONE_WAY` — the owner publishes a fixed one-way total. The
 * fare is NOT derived from a displayed per-km rate, so no per-km figure and no
 * extra-charge line may be shown for it: the arithmetic would contradict the
 * published total. `ENGINE_PER_KM` is the default for every other destination,
 * which legitimately quotes a per-km rate plus extras at actuals.
 */
export type PricingModel = "PUBLISHED_FIXED_ONE_WAY" | "ENGINE_PER_KM";

/** Routes presented as a fixed published one-way fare (never as per-km). */
export const PUBLISHED_FIXED_ONE_WAY_ROUTES = new Set([
  "CHENNAI_AIRPORT_EKAM", "TIRUPATI_AIRPORT_EKAM", "NEMAM_EKAM",
  "CHENNAI_RAMESWARAM",
  "CHENNAI_RAMESWARAM_VIA_MADURAI",
  "CHENNAI_PONDICHERRY",
  "PONDICHERRY_CHENNAI",
  "CHENNAI_AIRPORT_PONDICHERRY",
  "CHENNAI_TADA",
  "CHENNAI_AIRPORT_TIRUPATI",
  "CHENNAI_AIRPORT_TIRUMALA",
  // Gummidipoondi cluster — owner-published fixed one-way totals (2026-09-25).
  "GUMMIDIPOONDI_CHENNAI",
  "GUMMIDIPOONDI_AIRPORT",
  "GUMMIDIPOONDI_SRI_CITY",
  "GUMMIDIPOONDI_TADA",
  "GUMMIDIPOONDI_PONNERI",
  "GUMMIDIPOONDI_NELLORE",
  "GUMMIDIPOONDI_SULLURUPETA",
  "GUMMIDIPOONDI_SULLURUPETA_SPE",
  "GUMMIDIPOONDI_TIRUPATI",
  "GUMMIDIPOONDI_TIRUMALA",
  // Chennai terminal ↔ Sri City (2026-09-29).
  "MAS_SRI_CITY",
  "CBMT_SRI_CITY",
  "KILAMBAKKAM_SRI_CITY",
  "CHENNAI_SRI_CITY",
  "SULLURUPETA_CHENNAI_CENTRAL",
  "SULLURUPETA_AIRPORT",
  "CHENNAI_BANGALORE",
]);

export const pricingModelFor = (routeId: string): PricingModel =>
  PUBLISHED_FIXED_ONE_WAY_ROUTES.has(routeId) ? "PUBLISHED_FIXED_ONE_WAY" : "ENGINE_PER_KM";

export const isPublishedRoute = (routeId: string): boolean =>
  Object.keys(PUBLISHED_PINS).includes(routeId);


// ─── Unresolved commercial facts (BLOCKED — never auto-resolved) ────────────

export interface UnresolvedFact {
  code: "UNRESOLVED_COMMERCIAL_FACT";
  routeId: string;
  field: string;
  candidates: { value: string; source: string }[];
  blocking: string;
  status: "BLOCKED_AWAITING_OWNER_CONFIRMATION";
}

/**
 * RESOLVED 2026-08-23 by business-owner confirmation:
 *  - CHENNAI_PONDICHERRY: 150 km; sedan ₹3,200 / SUV ₹4,800 / Crysta ₹5,500,
 *    inclusive of all charges, no hidden charges.
 *  - CHENNAI_AIRPORT_SRI_CITY: 90 km; sedan ₹3,000 / SUV ₹4,500 /
 *    Crysta ₹5,500, inclusive of all charges, no hidden charges.
 * Both are pinned in PUBLISHED_PINS / PUBLISHED_DISTANCES. Nothing is blocked.
 */
export const UNRESOLVED_FACTS: UnresolvedFact[] = [];

export const isBlocked = (routeId: string, field?: string): boolean =>
  UNRESOLVED_FACTS.some((f) => f.routeId === routeId && (!field || f.field === field));

// ─── Fare derivation ────────────────────────────────────────────────────────

function deriveFare(
  routeId: string,
  vehicle: FareVehicle,
  serviceType: ServiceType,
  distanceKm: number,
): FareFact {
  const pin = PUBLISHED_PINS[routeId]?.[vehicle];
  const breakdown = calculateFare({ serviceType, vehicleType: vehicle, distanceKm });
  // Owner-confirmed forward one-way fares (Madurai Sedan/SUV, Vellore Sedan/SUV).
  const directional = serviceType === "outstation_oneway"
    ? (OWNER_DIRECTIONAL_FARES as Record<string, OwnerDirectionalFare>)[routeId]
    : undefined;
  const directionalFare = vehicle === "sedan" ? directional?.sedan : vehicle === "suv" ? directional?.suv : undefined;
  if (!pin && directional && directionalFare) {
    return { vehicleType: vehicle, fare: directionalFare, currency: "INR", fareStatus: "PUBLISHED", perKm: breakdown.perKm, formula: directional.note };
  }
  return {
    vehicleType: vehicle,
    fare: pin ? pin.fare : breakdown.total,
    currency: "INR",
    fareStatus: pin ? "PUBLISHED" : "ESTIMATED",
    perKm: breakdown.perKm,
    formula: pin ? `Owner-published fare (verified ${pin.verifiedAt})` : breakdown.formula,
  };
}

function buildFares(
  routeId: string,
  serviceType: ServiceType,
  distanceKm: number,
): Record<FareVehicle, FareFact> {
  return VEHICLES.reduce((acc, v) => {
    acc[v] = deriveFare(routeId, v, serviceType, distanceKm);
    if (v === "tempo" && ["CHENNAI_PONDICHERRY", "CHENNAI_AIRPORT_PONDICHERRY", "PONDICHERRY_CHENNAI"].includes(routeId)) {
      acc[v] = { ...acc[v], fare: PONDY_TEMPO.oneWay, fareStatus: "PUBLISHED", formula: "Owner-confirmed Pondicherry one-way drop, 2026-12-30" };
    }
    return acc;
  }, {} as Record<FareVehicle, FareFact>);
}

// ─── Registry ───────────────────────────────────────────────────────────────

/** Extra query aliases that must resolve to one canonical record. */
const EXTRA_ALIASES: Record<string, string[]> = {
  "chennai-pondicherry": ["puducherry", "pondy", "pondichery"],
  "chennai-bangalore": ["bengaluru", "blr"],
  "chennai-sricity": ["sri city", "sricity", "sri-city"],
  "chennai-sullurupeta": ["sullurpet", "sullurpeta"],
  "chennai-tirupati": ["tirumala", "tirupathi"],
  "chennai-mahabalipuram": ["mamallapuram"],
  "chennai-trichy": ["tiruchirappalli", "tiruchirapalli"],
  "chennai-thiruvannamalai": ["tiruvannamalai"],
};

/**
 * Route identities whose owner-confirmed pin lives under a different key.
 * `chennai-sricity` (route slug) → `CHENNAI_SRI_CITY` (Option A pin).
 */
const PIN_ALIASES: Record<string, string> = {
  CHENNAI_SRICITY: "CHENNAI_SRI_CITY",
  CHENNAI_SULLURUPETA: "SULLURUPETA_CHENNAI_CENTRAL",
};

function routeFact(r: RouteInfo): CanonicalRouteFact {
  const routeId = toRouteId(r.id);
  const pinId = PIN_ALIASES[routeId] ?? routeId;
  const path = canonicalPathForRouteId(r.id);
  const distanceKm = PUBLISHED_DISTANCES[routeId] ?? r.distance;
  const published = isPublishedRoute(pinId);
  return {
    factId: `FACT_${routeId}_ONEWAY`,
    routeId,
    origin: r.from,
    destination: r.to,
    aliases: [
      r.id,
      r.to.toLowerCase(),
      ...(EXTRA_ALIASES[r.id] ?? []),
    ],
    serviceType: "outstation_oneway",
    distanceKm,
    distanceType: PUBLISHED_DISTANCES[routeId] ? "PUBLISHED_ROUTE_DISTANCE" : "road_km_one_way",
    duration: r.duration,
    destinationType: r.destinationType,
    canonicalUrl: absoluteUrl(path),
    fares: buildFares(pinId, "outstation_oneway", distanceKm),
    inclusions: ALL_INCLUSIVE_ROUTES.has(pinId) ? ALL_CHARGES_INCLUDED : OUTSTATION_INCLUSIONS,
    validFrom: published ? OWNER_CONFIRMED_AT : RATE_CARD_VALID_FROM,
    validUntil: null,
    lastVerified: published ? OWNER_CONFIRMED_AT : businessFacts.lastVerified,
    status: isBlocked(routeId) ? "PENDING_VERIFICATION" : "ACTIVE",
    confidence: isBlocked(routeId) ? "low" : "high",
    source: published ? OWNER_EVIDENCE : CANONICAL_SOURCE,
  };
}

/** Airport-leg service facts that are not `/chennai-to-*-taxi` outstation pages. */
const AIRPORT_SERVICE_FACTS: {
  routeId: string;
  origin: string;
  destination: string;
  aliases: string[];
  distanceKm: number;
  duration: string;
  path: string;
}[] = [
  {
    routeId: SRI_CITY_AIRPORT_FACTS.routeId,
    origin: "Chennai International Airport (MAA)",
    destination: "Sri City",
    aliases: ["sri city airport", "maa to sri city", "chennai airport to sri city"],
    distanceKm: SRI_CITY_AIRPORT_FACTS.distanceKm,
    duration: SRI_CITY_AIRPORT_FACTS.durationText,
    path: "/chennai-airport-to-sri-city",
  },
  {
    routeId: "CHENNAI_AIRPORT_PONDICHERRY",
    origin: "Chennai International Airport (MAA)",
    destination: "Pondicherry",
    aliases: ["maa to pondicherry", "chennai airport to pondicherry", "airport to puducherry"],
    distanceKm: 150,
    duration: "3 hours",
    path: "/chennai-airport-to-pondicherry-taxi",
  },
];

function airportFact(a: (typeof AIRPORT_SERVICE_FACTS)[number]): CanonicalRouteFact {
  const distanceKm = PUBLISHED_DISTANCES[a.routeId] ?? a.distanceKm;
  const published = isPublishedRoute(a.routeId);
  return {
    factId: `FACT_${a.routeId}_AIRPORT`,
    routeId: a.routeId,
    origin: a.origin,
    destination: a.destination,
    aliases: a.aliases,
    serviceType: "airport_transfer",
    distanceKm,
    distanceType: PUBLISHED_DISTANCES[a.routeId] ? "PUBLISHED_ROUTE_DISTANCE" : "road_km_one_way",
    duration: a.duration,
    destinationType: "city",
    canonicalUrl: absoluteUrl(a.path),
    fares: buildFares(a.routeId, "airport_transfer", distanceKm),
    inclusions: ALL_INCLUSIVE_ROUTES.has(a.routeId) ? ALL_CHARGES_INCLUDED : AIRPORT_INCLUSIONS,
    validFrom: published ? OWNER_CONFIRMED_AT : RATE_CARD_VALID_FROM,
    validUntil: null,
    lastVerified: published ? OWNER_CONFIRMED_AT : businessFacts.lastVerified,
    status: isBlocked(a.routeId) ? "PENDING_VERIFICATION" : "ACTIVE",
    confidence: isBlocked(a.routeId) ? "low" : "high",
    source: published ? OWNER_EVIDENCE : CANONICAL_SOURCE,
  };
}

/**
 * Reverse-direction outstation routes registered as their OWN route identity.
 * Never inferred from the forward entry.
 */
const REVERSE_ROUTE_FACTS: {
  routeId: string;
  origin: string;
  destination: string;
  aliases: string[];
  duration: string;
  path: string;
}[] = [
  {
    routeId: "PONDICHERRY_CHENNAI",
    origin: "Pondicherry",
    destination: "Chennai",
    aliases: [
      "pondicherry-chennai",
      "pondicherry to chennai",
      "puducherry to chennai",
      "pondy to chennai",
      "pondicherry to chennai airport",
    ],
    duration: "3 hours",
    path: "/pondicherry-to-chennai-taxi",
  },
];

function reverseFact(r: (typeof REVERSE_ROUTE_FACTS)[number]): CanonicalRouteFact {
  const distanceKm = PUBLISHED_DISTANCES[r.routeId];
  const pin = PUBLISHED_PINS[r.routeId]?.sedan;
  return {
    factId: `FACT_${r.routeId}_ONEWAY`,
    routeId: r.routeId,
    origin: r.origin,
    destination: r.destination,
    aliases: r.aliases,
    serviceType: "outstation_oneway",
    distanceKm,
    distanceType: "PUBLISHED_ROUTE_DISTANCE",
    duration: r.duration,
    destinationType: "city",
    canonicalUrl: absoluteUrl(r.path),
    fares: buildFares(r.routeId, "outstation_oneway", distanceKm),
    inclusions: ALL_INCLUSIVE_ROUTES.has(r.routeId) ? ALL_CHARGES_INCLUDED : OUTSTATION_INCLUSIONS,
    validFrom: pin?.verifiedAt ?? OWNER_CONFIRMED_AT,
    validUntil: null,
    lastVerified: pin?.verifiedAt ?? OWNER_CONFIRMED_AT,
    status: isBlocked(r.routeId) ? "PENDING_VERIFICATION" : "ACTIVE",
    confidence: isBlocked(r.routeId) ? "low" : "high",
    source: pin?.evidence ?? OWNER_EVIDENCE,
  };
}

/** THE canonical commercial fact registry. */
export const canonicalRouteFacts: CanonicalRouteFact[] = [
  ...allRoutes.map(routeFact),
  ...AIRPORT_SERVICE_FACTS.map(airportFact),
  ...REVERSE_ROUTE_FACTS.map(reverseFact),
];

const byRouteId = new Map(canonicalRouteFacts.map((f) => [f.routeId, f]));

export const getCanonicalFact = (routeId: string): CanonicalRouteFact | undefined =>
  byRouteId.get(routeId);

/** Resolve a slug id, destination name or alias to exactly one canonical record. */
export function resolveCanonicalFact(query: string): CanonicalRouteFact | undefined {
  const q = query.trim().toLowerCase();
  if (!q) return undefined;
  const slug = q.replace(/\s+/g, "-");
  return (
    byRouteId.get(toRouteId(q)) ||
    canonicalRouteFacts.find((f) => f.destination.toLowerCase() === q) ||
    canonicalRouteFacts.find((f) => f.aliases.includes(q) || f.aliases.includes(slug)) ||
    canonicalRouteFacts.find((f) => f.destination.toLowerCase().includes(q)) ||
    canonicalRouteFacts.find((f) => f.aliases.some((a) => a.includes(slug)))
  );
}

// ─── Pinned corridor facts (agent/MCP lookup only) ─────────────────────────
// Owner-pinned corridors without their own `/chennai-to-*` page. Kept OUT of
// `canonicalRouteFacts` so sitemaps, audits and pages are unaffected.
const PINNED_CORRIDORS: {
  routeId: string; origin: string; destination: string; serviceType: ServiceType;
  match: RegExp[]; distanceKm: number; duration: string; path: string;
}[] = [
  ...EKAM_ORIGINS.map(o => ({ routeId: o.routeId, origin: o.label, destination: "Ekam campuses / Oneness HQ", serviceType: "outstation_oneway" as ServiceType,
    match: [], distanceKm: 0, duration: "Confirmed at booking using campus gate pin", path: "/chennai-to-tada-taxi" })),
  { routeId: "MAS_SRI_CITY", origin: "Chennai MGR Central Railway Station (MAS)", destination: "Sri City", serviceType: "outstation_oneway",
    match: [/\b(central|mas|mgr|railway station|chennai central)\b.*sri ?city/, /sri ?city.*\b(central|mas|mgr|railway station)\b/], distanceKm: 90, duration: "2 hours", path: "/sri-city" },
  { routeId: "CBMT_SRI_CITY", origin: "Chennai CMBT Koyambedu", destination: "Sri City", serviceType: "outstation_oneway",
    match: [/\b(cmbt|koyambedu|cbmt)\b.*sri ?city/, /sri ?city.*\b(cmbt|koyambedu|cbmt)\b/], distanceKm: 90, duration: "2 hours", path: "/sri-city" },
  { routeId: "KILAMBAKKAM_SRI_CITY", origin: "Kilambakkam Bus Terminus (KCBT)", destination: "Sri City", serviceType: "outstation_oneway",
    match: [/\b(kilambakkam|kcbt)\b.*sri ?city/, /sri ?city.*\b(kilambakkam|kcbt)\b/], distanceKm: 0, duration: "Confirmed at enquiry", path: "/sri-city" },
  { routeId: "CHENNAI_AIRPORT_SRI_CITY", origin: "Chennai International Airport (MAA)", destination: "Sri City", serviceType: "airport_transfer",
    match: [/\b(airport|maa)\b.*sri ?city/, /sri ?city.*\b(airport|maa)\b/], distanceKm: 90, duration: SRI_CITY_AIRPORT_FACTS.durationText, path: "/chennai-airport-to-sri-city" },
  { routeId: "CHENNAI_AIRPORT_TIRUMALA", origin: "Chennai International Airport (MAA)", destination: "Tirumala", serviceType: "airport_transfer",
    match: [/\b(airport|maa)\b.*tirumala/], distanceKm: 180, duration: "4 hours", path: "/chennai-to-tirupati-taxi" },
  { routeId: "CHENNAI_AIRPORT_TIRUPATI", origin: "Chennai International Airport (MAA)", destination: "Tirupati", serviceType: "airport_transfer",
    match: [/\b(airport|maa)\b.*tirupat/], distanceKm: 160, duration: "3 hours 30 minutes", path: "/chennai-to-tirupati-taxi" },
  { routeId: "SULLURUPETA_AIRPORT", origin: "Sullurupeta", destination: "Chennai International Airport (MAA)", serviceType: "airport_transfer",
    match: [/sullur\w*.*\b(airport|maa)\b/, /\b(airport|maa)\b.*sullur/], distanceKm: SULLURUPETA_AIRPORT.distanceKm, duration: `${Math.round(SULLURUPETA_AIRPORT.durationMinutes / 60 * 10) / 10} hours`, path: "/sullurupeta" },
  { routeId: "SULLURUPETA_CHENNAI_CENTRAL", origin: "Sullurupeta", destination: "Chennai Central", serviceType: "outstation_oneway",
    match: [/sullur\w*.*\b(central|mas|chennai)\b/, /\b(central|mas|chennai)\b.*sullur/], distanceKm: SULLURUPETA_CENTRAL.distanceKm, duration: `${Math.round(SULLURUPETA_CENTRAL.durationMinutes / 60 * 10) / 10} hours`, path: "/sullurupeta" },
  ...([
    ["GUMMIDIPOONDI_AIRPORT", "Chennai International Airport (MAA)", /\b(airport|maa)\b/],
    ["GUMMIDIPOONDI_SRI_CITY", "Sri City", /sri ?city/],
    ["GUMMIDIPOONDI_TADA", "Tada", /\btada\b/],
    ["GUMMIDIPOONDI_PONNERI", "Ponneri", /ponneri/],
    ["GUMMIDIPOONDI_NELLORE", "Nellore", /nellore/],
    ["GUMMIDIPOONDI_SULLURUPETA_SPE", "Sullurupeta Railway Station (SPE)", /sullur\w*.*(station|spe)/],
    ["GUMMIDIPOONDI_SULLURUPETA", "Sullurupeta", /sullur/],
    ["GUMMIDIPOONDI_TIRUMALA", "Tirumala", /tirumala/],
    ["GUMMIDIPOONDI_TIRUPATI", "Tirupati", /tirupat/],
    ["GUMMIDIPOONDI_CHENNAI", "Chennai", /chennai/],
  ] as const).map(([routeId, destination, re]) => ({
    routeId, origin: "Gummidipoondi", destination, serviceType: "outstation_oneway" as ServiceType,
    match: [new RegExp(`gummidipoondi.*${re.source}`), new RegExp(`${re.source}.*gummidipoondi`)],
    distanceKm: PUBLISHED_DISTANCES[routeId], duration: "Confirmed at enquiry", path: "/gummidipoondi",
  })),
];

export const pinnedCorridorFacts: CanonicalRouteFact[] = PINNED_CORRIDORS.map((c) => {
  const pin = PUBLISHED_PINS[c.routeId]?.sedan;
  return {
    factId: `FACT_${c.routeId}_PINNED`,
    routeId: c.routeId,
    origin: c.origin,
    destination: c.destination,
    aliases: [],
    serviceType: c.serviceType,
    distanceKm: PUBLISHED_DISTANCES[c.routeId] ?? c.distanceKm,
    distanceType: PUBLISHED_DISTANCES[c.routeId] ? "PUBLISHED_ROUTE_DISTANCE" : "road_km_one_way",
    duration: c.duration,
    destinationType: "city",
    canonicalUrl: absoluteUrl(c.path),
    fares: buildFares(c.routeId, c.serviceType, PUBLISHED_DISTANCES[c.routeId] ?? c.distanceKm),
    inclusions: ALL_INCLUSIVE_ROUTES.has(c.routeId) ? ALL_CHARGES_INCLUDED : OUTSTATION_INCLUSIONS,
    validFrom: pin?.verifiedAt ?? OWNER_CONFIRMED_AT,
    validUntil: null,
    lastVerified: pin?.verifiedAt ?? OWNER_CONFIRMED_AT,
    status: "ACTIVE",
    confidence: "high",
    source: pin?.evidence ?? OWNER_EVIDENCE,
  };
});

/**
 * Agent lookup that keeps the ORIGIN (airport, Central, CMBT, Kilambakkam,
 * Gummidipoondi, Sullurupeta) so owner-pinned corridors win over estimates.
 */
export function resolveAgentFact(query: string): CanonicalRouteFact | undefined {
  const q = query.slice(0, 120).trim().toLowerCase().replace(/puducherry|pondy\b/g, "pondicherry");
  if (!q) return undefined;
  if (EKAM_ENDPOINT.test(q)) {
    const origin = EKAM_ORIGINS.find(o => o.pattern.test(q));
    if (origin) return pinnedCorridorFacts.find(f => f.routeId === origin.routeId);
    return undefined;
  }
  if (/\bramesh?waram\b/.test(q) && (!/\bto\b/.test(q) || /\bchennai\b|\bmaa\b/.test(q))) {
    const primary = getCanonicalFact("CHENNAI_RAMESWARAM");
    if (!primary) return undefined;
    if (!/\b610\b|via\s+madurai/.test(q)) return { ...primary, source: RAMESWARAM_INCLUSION, lastVerified: RAMESWARAM_CONFIRMED_AT };
    return { ...primary, factId: "FACT_CHENNAI_RAMESWARAM_VIA_MADURAI_ONEWAY", routeId: "CHENNAI_RAMESWARAM_VIA_MADURAI",
      distanceKm: RAMESWARAM_ALTERNATE.distanceKm, duration: "11 hours", fares: buildFares("CHENNAI_RAMESWARAM_VIA_MADURAI", "outstation_oneway", RAMESWARAM_ALTERNATE.distanceKm),
      source: RAMESWARAM_INCLUSION, lastVerified: RAMESWARAM_CONFIRMED_AT };
  }
  const i = PINNED_CORRIDORS.findIndex((c) => c.match.some((re) => re.test(q)));
  if (i >= 0) return pinnedCorridorFacts[i];
  if (/\b(airport|maa)\b.*pondicherry/.test(q)) return getCanonicalFact("CHENNAI_AIRPORT_PONDICHERRY");
  if (/pondicherry.*\bto\b.*chennai/.test(q)) return getCanonicalFact("PONDICHERRY_CHENNAI");
  return undefined;
}

/** Agent-facing distance text; never invents an unconfirmed distance. */
export const agentDistanceText = (f: CanonicalRouteFact): string =>
  f.distanceKm > 0 ? `${f.distanceKm} km` : "Confirmed at enquiry";

/** Canonical URL for a route — the ONLY sanctioned way to produce a route URL. */
export function canonicalUrlFor(query: string): string | null {
  return resolveCanonicalFact(query)?.canonicalUrl ?? null;
}

/** Agent-facing fare summary; always carries the published/estimated label. */
export function fareSummary(fact: CanonicalRouteFact) {
  const label = (v: FareVehicle) => {
    const f = fact.fares[v];
    if (fact.routeId.endsWith("_EKAM") && v === "crysta") return { amount: null, currency: f.currency, display: "Quote required; no owner-confirmed Crysta fare", fareStatus: "ESTIMATED" as FareStatus };
    return { amount: f.fare, currency: f.currency, display: `₹${f.fare.toLocaleString("en-IN")}`, fareStatus: f.fareStatus };
  };
  return {
    sedan: label("sedan"),
    suv: label("suv"),
    crysta: label("crysta"),
    tempo: label("tempo"),
  };
}
