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
import { calculateFare, type FareVehicle } from "../lib/pricing";

// ─── Types ──────────────────────────────────────────────────────────────────

export type ServiceType =
  | "outstation_oneway"
  | "outstation_roundtrip"
  | "airport_transfer"
  | "local_package";

export type FareStatus = "PUBLISHED" | "ESTIMATED";
export type FactStatus = "ACTIVE" | "INACTIVE" | "PENDING_VERIFICATION";
export type Confidence = "high" | "medium" | "low";
export type DistanceType = "road_km_one_way" | "road_km_round_trip";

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
export const PUBLISHED_PINS: Record<
  string,
  Partial<Record<FareVehicle, { fare: number; verifiedAt: string; evidence: string }>>
> = {};

// ─── Unresolved commercial facts (BLOCKED — never auto-resolved) ────────────

export interface UnresolvedFact {
  code: "UNRESOLVED_COMMERCIAL_FACT";
  routeId: string;
  field: string;
  candidates: { value: string; source: string }[];
  blocking: string;
  status: "BLOCKED_AWAITING_OWNER_CONFIRMATION";
}

export const UNRESOLVED_FACTS: UnresolvedFact[] = [
  {
    code: "UNRESOLVED_COMMERCIAL_FACT",
    routeId: "CHENNAI_PONDICHERRY",
    field: "distanceKm",
    candidates: [
      { value: "150", source: "src/data/allRoutes.ts + public/llms.txt" },
      { value: "160", source: "route page title / src/data/fareDestinations.ts" },
    ],
    blocking: "Distance drives every derived fare for this route; cannot be chosen without owner confirmation.",
    status: "BLOCKED_AWAITING_OWNER_CONFIRMATION",
  },
  {
    code: "UNRESOLVED_COMMERCIAL_FACT",
    routeId: "CHENNAI_PONDICHERRY",
    field: "publishedSedanOneWay",
    candidates: [
      { value: "3000", source: "src/data/allRoutes.ts band minimum, route page title" },
      { value: "3200", source: "public/llms.txt (hub + one-way entries)" },
    ],
    blocking: "Two current published sedan fares for the same route; no authoritative record settles it.",
    status: "BLOCKED_AWAITING_OWNER_CONFIRMATION",
  },
  {
    code: "UNRESOLVED_COMMERCIAL_FACT",
    routeId: "CHENNAI_AIRPORT_SRI_CITY",
    field: "publishedSedanOneWay",
    candidates: [
      { value: "2800-3300", source: "src/pages/SriCity.tsx visible 'Sedan One-Way' card" },
      { value: "3000", source: "src/pages/SriCity.tsx meta description, OG, FAQ JSON-LD, MGR Central block" },
    ],
    blocking: "Visible copy contradicts structured data on the same page; owner must confirm the current fare.",
    status: "BLOCKED_AWAITING_OWNER_CONFIRMATION",
  },
];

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

function routeFact(r: RouteInfo): CanonicalRouteFact {
  const routeId = toRouteId(r.id);
  const path = canonicalPathForRouteId(r.id);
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
    distanceKm: r.distance,
    distanceType: "road_km_one_way",
    duration: r.duration,
    destinationType: r.destinationType,
    canonicalUrl: absoluteUrl(path),
    fares: buildFares(routeId, "outstation_oneway", r.distance),
    inclusions: OUTSTATION_INCLUSIONS,
    validFrom: RATE_CARD_VALID_FROM,
    validUntil: null,
    lastVerified: businessFacts.lastVerified,
    status: isBlocked(routeId) ? "PENDING_VERIFICATION" : "ACTIVE",
    confidence: isBlocked(routeId) ? "low" : "high",
    source: CANONICAL_SOURCE,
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
    routeId: "CHENNAI_AIRPORT_SRI_CITY",
    origin: "Chennai International Airport (MAA)",
    destination: "Sri City",
    aliases: ["sri city airport", "maa to sri city", "chennai airport to sri city"],
    distanceKm: 95,
    duration: "2 hr 15 min",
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
  return {
    factId: `FACT_${a.routeId}_AIRPORT`,
    routeId: a.routeId,
    origin: a.origin,
    destination: a.destination,
    aliases: a.aliases,
    serviceType: "airport_transfer",
    distanceKm: a.distanceKm,
    distanceType: "road_km_one_way",
    duration: a.duration,
    destinationType: "city",
    canonicalUrl: absoluteUrl(a.path),
    fares: buildFares(a.routeId, "airport_transfer", a.distanceKm),
    inclusions: AIRPORT_INCLUSIONS,
    validFrom: RATE_CARD_VALID_FROM,
    validUntil: null,
    lastVerified: businessFacts.lastVerified,
    status: isBlocked(a.routeId) ? "PENDING_VERIFICATION" : "ACTIVE",
    confidence: isBlocked(a.routeId) ? "low" : "high",
    source: CANONICAL_SOURCE,
  };
}

/** THE canonical commercial fact registry. */
export const canonicalRouteFacts: CanonicalRouteFact[] = [
  ...allRoutes.map(routeFact),
  ...AIRPORT_SERVICE_FACTS.map(airportFact),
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

/** Canonical URL for a route — the ONLY sanctioned way to produce a route URL. */
export function canonicalUrlFor(query: string): string | null {
  return resolveCanonicalFact(query)?.canonicalUrl ?? null;
}

/** Agent-facing fare summary; always carries the published/estimated label. */
export function fareSummary(fact: CanonicalRouteFact) {
  const label = (v: FareVehicle) => {
    const f = fact.fares[v];
    return { amount: f.fare, currency: f.currency, display: `₹${f.fare.toLocaleString("en-IN")}`, fareStatus: f.fareStatus };
  };
  return {
    sedan: label("sedan"),
    suv: label("suv"),
    crysta: label("crysta"),
    tempo: label("tempo"),
  };
}
