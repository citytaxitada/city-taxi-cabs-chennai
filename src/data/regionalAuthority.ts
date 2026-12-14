/**
 * REGIONAL SERVICE AUTHORITY LAYER v1.0
 *
 * A machine-readable classification of City Cabs Chennai's EXISTING,
 * evidence-backed service geography. This module is deliberately
 * NON-AUTHORITATIVE FOR TRANSACTIONS:
 *
 *   - It never controls booking eligibility, fare calculation, vehicle
 *     selection, serviceability or any customer-facing flow.
 *   - It MUST NOT be imported by client/booking code. It is consumed by
 *     build-time audits, server-side generation and (optionally, additively)
 *     the server-side MCP `get_service_area` payload.
 *
 * Authority boundaries
 * --------------------
 *   src/lib/pricing.ts       → fare engine (untouched here)
 *   src/data/canonicalFacts.ts → commercial facts: fares, distances, inclusions,
 *                                canonical URLs, route identity (untouched here)
 *   src/data/businessFacts.ts  → business identity + coverage tags
 *   THIS MODULE               → geographic/service AUTHORITY CLASSIFICATION only
 *
 * No fare, distance, toll, permit, GST, parking or driver-bata value is
 * restated here. Route identity is referenced by canonical `routeId`, never
 * re-invented.
 *
 * Hierarchy (never invert):
 *   CORE → CORE_CORRIDOR → REGIONAL → SUPPORTED_DESTINATION
 *
 * "South India" is a SECONDARY layer. A REGIONAL state never implies that
 * every city in that state is served.
 */

import { canonicalRouteFacts, type CanonicalRouteFact } from "./canonicalFacts";
import { businessFacts } from "./businessFacts";

// ─── Types ──────────────────────────────────────────────────────────────────

export type AuthorityNodeType =
  | "city"
  | "airport"
  | "corridor"
  | "state"
  | "union_territory";

export type AuthorityClassification =
  | "CORE"
  | "CORE_CORRIDOR"
  | "REGIONAL"
  | "SUPPORTED_DESTINATION"
  | "NOT_CLAIMED";

export type EvidenceLevel = "HIGH" | "MEDIUM" | "LOW" | "UNVERIFIED";

export type AuthorityServiceType =
  | "AIRPORT_TRANSFER"
  | "ONE_WAY"
  | "ROUND_TRIP"
  | "LOCAL_RENTAL"
  | "OUTSTATION"
  | "GROUP_TRANSPORT";

export type AuthorityStatus = "ACTIVE" | "NOT_CLAIMED";

export type DirectionStatus = "VERIFIED" | "PARTIAL" | "UNVERIFIED";

/**
 * Directional evidence for a corridor. Reverse evidence is NEVER inferred from
 * the forward route: it requires its own canonical route id and/or a
 * registered reverse surface in src/App.tsx.
 */
export interface CorridorDirectionality {
  forwardStatus: DirectionStatus;
  reverseStatus: DirectionStatus;
  forwardRouteId: string | null;
  reverseRouteId: string | null;
  /** Registered reverse page path (src/App.tsx), when one exists. */
  reversePath: string | null;
  evidenceSources: string[];
}

export interface RegionalAuthorityNode {
  id: string;
  name: string;
  type: AuthorityNodeType;
  classification: AuthorityClassification;
  state: string | null;
  country: "IN";
  evidenceLevel: EvidenceLevel;
  /** Repo paths, canonical route IDs or registered page URLs. Never prose. */
  evidenceSources: string[];
  canonicalUrl: string | null;
  /** Canonical route IDs from src/data/canonicalFacts.ts. Never invented. */
  routeIds: string[];
  serviceTypes: AuthorityServiceType[];
  lastVerified: string;
  status: AuthorityStatus;
  /** Corridor endpoints — present only for type === "corridor". */
  origin?: string;
  destination?: string;
  /** Why the node is not claimed (NOT_CLAIMED only). */
  gapReason?: string;
  /** Directional evidence — present only for type === "corridor". */
  directionality?: CorridorDirectionality;
  /**
   * TRUE only when `src/data/businessFacts.ts#branches` carries a verified
   * City Cabs operating record for this place. This is a PHYSICAL OPERATING
   * LOCATION fact — it is NOT a classification signal and never promotes a
   * node to CORE. It is also a different concept from the intent-layer field
   * `physicalPresence` in src/data/regionalIntents.ts, which describes
   * user-intent semantics (no local branch is implied by an intent).
   */
  physicalOperatingLocation?: boolean;
  /** Source record backing `physicalOperatingLocation`. */
  physicalOperatingLocationSource?: string;
}

/**
 * Destination scope — a place City Cabs SERVES INTO without operating there.
 *
 * This exists so a legitimate destination relationship is not lost when a
 * place is (correctly) refused REGIONAL status. It carries no fare, distance,
 * route or page. It is build-time/server-side only.
 */
export type ServiceMode = "DROP_OFF_ONLY";
export type OriginServiceStatus = "SUPPORTED" | "NOT_SUPPORTED";

export interface DestinationScope {
  id: string;
  name: string;
  state: string;
  country: "IN";
  /** How the place is served. DROP_OFF_ONLY = outbound drops, nothing else. */
  serviceMode: ServiceMode;
  /** States a drop-off may originate from. Nothing outside this list. */
  allowedOriginStates: string[];
  /** Service ORIGINATING in this place. */
  originServiceStatus: OriginServiceStatus;
  /** Local/city taxi service inside this place. */
  localServiceStatus: OriginServiceStatus;
  evidenceSources: string[];
  lastVerified: string;
  note: string;
}

export const AUTHORITY_VERIFIED_AT = "2026-08-23";

const factById = new Map(canonicalRouteFacts.map((f) => [f.routeId, f]));
const hasRoute = (id: string) => factById.has(id);
const factUrl = (id: string): string | null => factById.get(id)?.canonicalUrl ?? null;
const pathOf = (url: string | null) => (url ? url.replace(businessFacts.website, "") : null);

/**
 * Verified City Cabs physical operating locations, read from the business
 * record. Never hand-listed here: if `businessFacts.branches` drops a record,
 * the flag disappears with it. The head office is excluded — Chennai's CORE
 * status already carries it.
 */
const branchByPlace = new Map(
  businessFacts.branches
    .filter((b) => b.role !== "hq")
    // Keyed on locality ONLY. The Sri City record sits in the municipality of
    // Tada; matching on `city` would wrongly flag Tada as an operating base.
    .map((b) => [b.locality.toLowerCase(), b] as const),
);

/**
 * A physical operating location is an OPERATIONAL fact, not a classification.
 * It never promotes a node (see validator: "physical presence never implies
 * CORE").
 */
function physicalOperatingLocationFor(
  place: string,
): Pick<RegionalAuthorityNode, "physicalOperatingLocation" | "physicalOperatingLocationSource"> {
  const branch = branchByPlace.get(place.toLowerCase());
  if (!branch) return { physicalOperatingLocation: false };
  return {
    physicalOperatingLocation: true,
    physicalOperatingLocationSource: `src/data/businessFacts.ts#branches ("${branch.name}", ${branch.locality}, ${branch.state})`,
  };
}

/** Service types implied by a canonical fact's own serviceType — never by geography. */
function serviceTypesFor(fact: CanonicalRouteFact): AuthorityServiceType[] {
  switch (fact.serviceType) {
    case "airport_transfer":
      return ["AIRPORT_TRANSFER", "ONE_WAY"];
    case "outstation_oneway":
      return ["OUTSTATION", "ONE_WAY"];
    case "outstation_roundtrip":
      return ["OUTSTATION", "ROUND_TRIP"];
    case "local_package":
      return ["LOCAL_RENTAL"];
    default:
      return ["OUTSTATION"];
  }
}

const uniq = <T,>(xs: T[]): T[] => Array.from(new Set(xs));

// ─── CORE service areas (intentionally narrow) ──────────────────────────────

/**
 * Only locations with first-party operating evidence (HQ/branch address in
 * businessFacts + a dedicated primary service surface) may be CORE. Nothing
 * else in this repository qualifies today.
 */
export const coreServiceAreas: RegionalAuthorityNode[] = [
  {
    id: "core:chennai",
    name: "Chennai",
    type: "city",
    classification: "CORE",
    state: "Tamil Nadu",
    country: "IN",
    evidenceLevel: "HIGH",
    evidenceSources: [
      "src/data/businessFacts.ts#headquarters (Anna Nagar West, Chennai 600101)",
      "src/data/businessFacts.ts#serviceAreas (\"Chennai (all zones)\")",
      "src/data/chennaiPickupAreas.ts (first-party pickup-zone register)",
      "route:/ (homepage booking surface, src/App.tsx)",
      "route:/tariff (published Chennai local + outstation rate card)",
    ],
    canonicalUrl: businessFacts.website,
    routeIds: [],
    serviceTypes: [
      "LOCAL_RENTAL",
      "AIRPORT_TRANSFER",
      "ONE_WAY",
      "ROUND_TRIP",
      "OUTSTATION",
      "GROUP_TRANSPORT",
    ],
    lastVerified: AUTHORITY_VERIFIED_AT,
    status: "ACTIVE",
  },
  {
    id: "core:maa-airport",
    name: "Chennai International Airport (MAA)",
    type: "airport",
    classification: "CORE",
    state: "Tamil Nadu",
    country: "IN",
    evidenceLevel: "HIGH",
    evidenceSources: [
      "src/data/airportFacts.ts (AAI terminal register: T1/T4 domestic, T2 international)",
      "src/data/airportAnswers.ts (first-party airport answer layer)",
      "route:/airport-transfers (dedicated MAA hub page, src/App.tsx)",
      "route:/chennai-airport-drop-taxi",
      "canonicalFact:CHENNAI_AIRPORT_SRI_CITY",
      "canonicalFact:CHENNAI_AIRPORT_PONDICHERRY",
    ],
    canonicalUrl: `${businessFacts.website}/airport-transfers`,
    routeIds: ["CHENNAI_AIRPORT_SRI_CITY", "CHENNAI_AIRPORT_PONDICHERRY"].filter(hasRoute),
    serviceTypes: ["AIRPORT_TRANSFER", "ONE_WAY", "ROUND_TRIP", "GROUP_TRANSPORT"],
    lastVerified: AUTHORITY_VERIFIED_AT,
    status: "ACTIVE",
  },
];

// ─── CORE corridors (route-specific authority) ──────────────────────────────

/**
 * A corridor is admitted only when the repository carries BOTH a canonical
 * route fact AND dedicated corridor surfaces (hub page and/or a v3.1 reverse
 * knowledge asset). A corridor is an origin→destination relationship, and is
 * deliberately kept distinct from the destination node of the same name.
 */
interface CorridorSeed {
  id: string;
  name: string;
  origin: string;
  destination: string;
  state: string;
  routeIds: string[];
  evidenceSources: string[];
  extraServiceTypes?: AuthorityServiceType[];
  directionality: CorridorDirectionality;
}

const CORRIDOR_SEEDS: CorridorSeed[] = [
  {
    id: "corridor:chennai-gummidipoondi",
    name: "Chennai → Gummidipoondi",
    origin: "Chennai",
    destination: "Gummidipoondi",
    state: "Tamil Nadu",
    routeIds: ["CHENNAI_GUMMIDIPOONDI"],
    evidenceSources: [
      "canonicalFact:CHENNAI_GUMMIDIPOONDI",
      "route:/gummidipoondi-to-chennai-taxi (reverse knowledge asset v3.1)",
      "src/data/reverseRouteContent.ts#gummidipoondi-to-chennai-taxi",
      "src/data/forwardRouteKnowledge.ts (industrial visitor intelligence layer)",
      "src/data/knowledgeEvidence.ts (Gummidipoondi verified fact block, 2026-08-16)",
    ],
    extraServiceTypes: ["GROUP_TRANSPORT", "ROUND_TRIP"],
    directionality: {
      forwardStatus: "VERIFIED",
      reverseStatus: "VERIFIED",
      forwardRouteId: "CHENNAI_GUMMIDIPOONDI",
      reverseRouteId: null,
      reversePath: "/gummidipoondi-to-chennai-taxi",
      evidenceSources: [
        "canonicalFact:CHENNAI_GUMMIDIPOONDI",
        "route:/gummidipoondi-to-chennai-taxi (registered in src/App.tsx)",
      ],
    },
  },
  {
    id: "corridor:chennai-sricity",
    name: "Chennai → Sri City",
    origin: "Chennai",
    destination: "Sri City",
    state: "Andhra Pradesh",
    routeIds: ["CHENNAI_SRICITY", "CHENNAI_AIRPORT_SRI_CITY"],
    evidenceSources: [
      "canonicalFact:CHENNAI_SRICITY",
      "canonicalFact:CHENNAI_AIRPORT_SRI_CITY (owner-published fare, 2026-08-23)",
      "route:/sri-city (dedicated hub page)",
      "route:/chennai-airport-to-sri-city",
      "route:/sri-city-employee-transport",
      "src/data/sriCityHubPages.ts",
      "src/data/reverseRouteContent.ts#sricity-to-chennai-taxi (v3.1)",
    ],
    extraServiceTypes: ["AIRPORT_TRANSFER", "GROUP_TRANSPORT", "ROUND_TRIP"],
    directionality: {
      forwardStatus: "VERIFIED",
      reverseStatus: "VERIFIED",
      forwardRouteId: "CHENNAI_SRICITY",
      reverseRouteId: null,
      reversePath: "/sricity-to-chennai-taxi",
      evidenceSources: [
        "canonicalFact:CHENNAI_SRICITY",
        "route:/sricity-to-chennai-taxi (registered in src/App.tsx)",
      ],
    },
  },
  {
    id: "corridor:chennai-tada",
    name: "Chennai → Tada",
    origin: "Chennai",
    destination: "Tada",
    state: "Andhra Pradesh",
    routeIds: ["CHENNAI_TADA"],
    evidenceSources: [
      "canonicalFact:CHENNAI_TADA",
      "route:/tada-to-chennai-taxi (reverse knowledge asset v3.1)",
      "src/data/reverseRouteContent.ts#tada-to-chennai-taxi",
    ],
    extraServiceTypes: ["ROUND_TRIP"],
    directionality: {
      forwardStatus: "VERIFIED",
      reverseStatus: "VERIFIED",
      forwardRouteId: "CHENNAI_TADA",
      reverseRouteId: null,
      reversePath: "/tada-to-chennai-taxi",
      evidenceSources: [
        "canonicalFact:CHENNAI_TADA",
        "route:/tada-to-chennai-taxi (registered in src/App.tsx)",
      ],
    },
  },
  {
    id: "corridor:chennai-sullurupeta",
    name: "Chennai → Sullurupeta",
    origin: "Chennai",
    destination: "Sullurupeta",
    state: "Andhra Pradesh",
    routeIds: ["CHENNAI_SULLURUPETA"],
    evidenceSources: [
      "canonicalFact:CHENNAI_SULLURUPETA",
      "route:/sullurupeta (dedicated hub page)",
      "route:/sullurupeta-to-chennai-taxi (reverse knowledge asset v3.1)",
      "src/data/reverseRouteContent.ts#sullurupeta-to-chennai-taxi",
    ],
    extraServiceTypes: ["ROUND_TRIP", "GROUP_TRANSPORT"],
    directionality: {
      forwardStatus: "VERIFIED",
      reverseStatus: "VERIFIED",
      forwardRouteId: "CHENNAI_SULLURUPETA",
      reverseRouteId: null,
      reversePath: "/sullurupeta-to-chennai-taxi",
      evidenceSources: [
        "canonicalFact:CHENNAI_SULLURUPETA",
        "route:/sullurupeta-to-chennai-taxi (registered in src/App.tsx)",
      ],
    },
  },
];

export const coreCorridors: RegionalAuthorityNode[] = CORRIDOR_SEEDS.map((seed) => {
  const routeIds = seed.routeIds.filter(hasRoute);
  const facts = routeIds.map((id) => factById.get(id)!) as CanonicalRouteFact[];
  return {
    id: seed.id,
    name: seed.name,
    type: "corridor" as const,
    classification: "CORE_CORRIDOR" as const,
    state: seed.state,
    country: "IN" as const,
    evidenceLevel: "HIGH" as const,
    evidenceSources: seed.evidenceSources,
    canonicalUrl: factUrl(routeIds[0]),
    routeIds,
    serviceTypes: uniq([
      ...facts.flatMap(serviceTypesFor),
      ...(seed.extraServiceTypes ?? []),
    ]),
    lastVerified: AUTHORITY_VERIFIED_AT,
    status: "ACTIVE" as const,
    origin: seed.origin,
    destination: seed.destination,
    directionality: seed.directionality,
    // Operational fact only — classification stays CORE_CORRIDOR regardless.
    ...physicalOperatingLocationFor(seed.destination),
  };
});

// ─── Destination → state mapping (identity only, no commercial values) ──────

const DESTINATION_STATE: Record<string, string> = {
  CHENNAI_PONDICHERRY: "Puducherry",
  CHENNAI_AIRPORT_PONDICHERRY: "Puducherry",
  CHENNAI_KARAIKAL: "Puducherry",
  CHENNAI_AUROVILLE: "Puducherry",
  CHENNAI_TIRUPATI: "Andhra Pradesh",
  CHENNAI_NELLORE: "Andhra Pradesh",
  CHENNAI_SULLURUPETA: "Andhra Pradesh",
  CHENNAI_SRICITY: "Andhra Pradesh",
  CHENNAI_AIRPORT_SRI_CITY: "Andhra Pradesh",
  CHENNAI_TADA: "Andhra Pradesh",
  CHENNAI_VIJAYAWADA: "Andhra Pradesh",
  CHENNAI_BANGALORE: "Karnataka",
  CHENNAI_MYSORE: "Karnataka",
  CHENNAI_HYDERABAD: "Telangana",
};

/** Everything else in the published route dataset is a Tamil Nadu destination. */
const stateForRoute = (routeId: string): string =>
  DESTINATION_STATE[routeId] ?? "Tamil Nadu";

// ─── Supported destinations (derived from canonical route facts) ────────────

/** Destinations carrying a dedicated hub/reverse surface beyond the route page. */
const DESTINATION_EXTRA_EVIDENCE: Record<string, string[]> = {
  CHENNAI_PONDICHERRY: [
    "route:/chennai-to-pondicherry-taxi (bespoke destination page)",
    "route:/pondicherry-to-chennai-taxi (reverse knowledge asset)",
    "src/data/pondyAiStacks.ts (Pondicherry knowledge cluster)",
    "owner-published fare pinned in src/data/canonicalFacts.ts (2026-08-23)",
  ],
  CHENNAI_TIRUPATI: ["route:/chennai-to-tirupati-taxi (bespoke destination page)"],
  CHENNAI_BANGALORE: ["route:/chennai-to-bangalore-taxi (bespoke destination page)"],
  CHENNAI_NELLORE: [
    "route:/nellore-to-chennai-taxi (reverse knowledge asset v3.1)",
    "src/data/reverseRouteContent.ts#nellore-to-chennai-taxi",
  ],
  CHENNAI_SRICITY: [
    "route:/sri-city (dedicated hub page)",
    "src/data/sriCityHubPages.ts",
  ],
  CHENNAI_SULLURUPETA: ["route:/sullurupeta (dedicated hub page)"],
  CHENNAI_GUMMIDIPOONDI: [
    "route:/gummidipoondi-to-chennai-taxi (reverse knowledge asset v3.1)",
  ],
  CHENNAI_TADA: ["route:/tada-to-chennai-taxi (reverse knowledge asset v3.1)"],
};

/** Destinations named as first-party coverage in businessFacts.serviceAreas. */
const BUSINESS_FACT_DESTINATIONS = new Set(
  businessFacts.serviceAreas.map((s) => s.toLowerCase().replace(/\s*\(.*\)$/, "").trim()),
);

function destinationNode(fact: CanonicalRouteFact): RegionalAuthorityNode {
  const extra = DESTINATION_EXTRA_EVIDENCE[fact.routeId] ?? [];
  const namedInBusinessFacts = BUSINESS_FACT_DESTINATIONS.has(
    fact.destination.toLowerCase(),
  );
  const evidenceSources = [
    `canonicalFact:${fact.routeId}`,
    `route:${pathOf(fact.canonicalUrl)}`,
    ...extra,
    ...(namedInBusinessFacts
      ? [`src/data/businessFacts.ts#serviceAreas ("${fact.destination}")`]
      : []),
  ];
  // HIGH requires a dedicated first-party surface beyond the generated route
  // page (hub page, reverse knowledge asset or owner-published fact).
  // MEDIUM requires a named business-facts coverage reference.
  // LOW = canonical route evidence only.
  const evidenceLevel: EvidenceLevel =
    extra.length > 0 ? "HIGH" : namedInBusinessFacts ? "MEDIUM" : "LOW";

  return {
    id: `destination:${fact.routeId.toLowerCase()}`,
    name: fact.destination,
    type: fact.serviceType === "airport_transfer" ? "city" : "city",
    classification: "SUPPORTED_DESTINATION",
    state: stateForRoute(fact.routeId),
    country: "IN",
    evidenceLevel,
    evidenceSources,
    canonicalUrl: fact.canonicalUrl,
    routeIds: [fact.routeId],
    serviceTypes: serviceTypesFor(fact),
    lastVerified: fact.lastVerified,
    status: "ACTIVE",
    // Operational fact only — never a promotion signal.
    ...physicalOperatingLocationFor(fact.destination),
  };
}

/**
 * One node per destination NAME (a destination served by both an outstation
 * and an airport leg is a single geographic node with both route IDs).
 */
export const supportedDestinations: RegionalAuthorityNode[] = (() => {
  const byName = new Map<string, RegionalAuthorityNode>();
  for (const fact of canonicalRouteFacts) {
    const key = fact.destination.toLowerCase();
    const node = destinationNode(fact);
    const existing = byName.get(key);
    if (!existing) {
      byName.set(key, node);
      continue;
    }
    existing.routeIds = uniq([...existing.routeIds, ...node.routeIds]);
    existing.serviceTypes = uniq([...existing.serviceTypes, ...node.serviceTypes]);
    existing.evidenceSources = uniq([...existing.evidenceSources, ...node.evidenceSources]);
    const rank: EvidenceLevel[] = ["UNVERIFIED", "LOW", "MEDIUM", "HIGH"];
    if (rank.indexOf(node.evidenceLevel) > rank.indexOf(existing.evidenceLevel)) {
      existing.evidenceLevel = node.evidenceLevel;
    }
  }
  return Array.from(byName.values()).sort((a, b) => a.name.localeCompare(b.name));
})();

// ─── REGIONAL scope (secondary layer) ───────────────────────────────────────

/**
 * A state qualifies as REGIONAL only when at least one canonical route fact
 * terminates inside it. Regional membership NEVER implies that every city in
 * that state is served — only the destinations listed above are claimed.
 */
const REGIONAL_STATE_SEEDS: { id: string; name: string; type: AuthorityNodeType }[] = [
  { id: "region:tamil-nadu", name: "Tamil Nadu", type: "state" },
  { id: "region:andhra-pradesh", name: "Andhra Pradesh", type: "state" },
  { id: "region:puducherry", name: "Puducherry", type: "union_territory" },
  { id: "region:karnataka", name: "Karnataka", type: "state" },
  // Telangana is not a blanket REGIONAL service area. Owner-confirmed
  // Sri City/Tada ↔ Hyderabad pickups and drops are corridor-scoped below;
  // no Hyderabad local service or Telangana-wide coverage is inferred.
  // Kerala intentionally omitted (owner decision, 2026-08-23): drop-off-only
  // destination scope, never an operating region. See destinationScopes.
];

/**
 * Blocks blanket REGIONAL status, not explicitly confirmed city corridors.
 * A state listed here can NEVER become REGIONAL, whatever a seed
 * or a future edit says. Enforced again in scripts/audit-regional-authority.mjs.
 */
export const NON_OPERATING_STATES: string[] = ["Kerala", "Telangana"];

/** Owner-confirmed quote-only corridor; no invented canonical route or fare. */
export const ownerConfirmedTransferConnections = [{
  id: "connection:sri-city-tada-hyderabad",
  originPlaces: ["Sri City", "Tada"],
  destination: "Hyderabad",
  destinationState: "Telangana",
  directionality: "BIDIRECTIONAL",
  pickupAndDropSupported: true,
  localServiceSupported: false,
  confirmedOn: "2026-12-14",
  evidenceSources: ["owner confirmation 2026-12-14: both pickup and drop-off from Hyderabad"],
  quotePage: "/sri-city-employee-transport",
  note: "Sri City/Tada ↔ Hyderabad transfers on advance confirmation. No blanket Telangana coverage, Hyderabad local dispatch, new branch or published fare is asserted.",
}] as const;

export const REGIONAL_SCOPE_DISCLAIMER =
  "Regional coverage is destination-scoped: a listed state indicates verified City Cabs Chennai outstation service to the specific destinations enumerated in supportedDestinations, not blanket coverage of every city in that state.";

export const regionalStates: RegionalAuthorityNode[] = REGIONAL_STATE_SEEDS.filter(
  (seed) => !NON_OPERATING_STATES.includes(seed.name),
).map((seed) => {
  const routeIds = canonicalRouteFacts
    .filter((f) => stateForRoute(f.routeId) === seed.name)
    .map((f) => f.routeId);
  const destinations = supportedDestinations.filter((d) => d.state === seed.name);
  return {
    id: seed.id,
    name: seed.name,
    type: seed.type,
    classification: "REGIONAL" as const,
    state: seed.name,
    country: "IN" as const,
    evidenceLevel: (routeIds.length >= 3 ? "HIGH" : routeIds.length > 0 ? "MEDIUM" : "UNVERIFIED") as EvidenceLevel,
    evidenceSources: [
      ...routeIds.slice(0, 6).map((id) => `canonicalFact:${id}`),
      `${destinations.length} verified destination node(s) in src/data/regionalAuthority.ts`,
    ],
    canonicalUrl: `${businessFacts.website}/routes`,
    routeIds,
    serviceTypes: uniq(destinations.flatMap((d) => d.serviceTypes)),
    lastVerified: AUTHORITY_VERIFIED_AT,
    status: "ACTIVE" as const,
  };
}).filter((n) => n.routeIds.length > 0);

// ─── NOT_CLAIMED (mentioned somewhere, insufficient service evidence) ───────

export const notClaimed: RegionalAuthorityNode[] = [
  {
    id: "gap:kerala-origin-service",
    name: "Kerala (origin / local service)",
    type: "state",
    classification: "NOT_CLAIMED",
    state: "Kerala",
    country: "IN",
    evidenceLevel: "UNVERIFIED",
    evidenceSources: [
      "owner decision 2026-08-23: no Kerala-origin pickup, no Kerala local dispatch, no Kerala branch",
    ],
    canonicalUrl: null,
    routeIds: [],
    serviceTypes: [],
    lastVerified: AUTHORITY_VERIFIED_AT,
    status: "NOT_CLAIMED",
    gapReason:
      "Kerala-origin and Kerala-local taxi service are NOT supported: no pickup, no dispatch, no branch, no canonical route originating in Kerala. Kerala is served only as an outbound drop-off destination — see destinationScopes#scope:kerala (DROP_OFF_ONLY from Tamil Nadu, Andhra Pradesh, Karnataka). Kerala is never a REGIONAL operating state.",
  },
  {
    id: "gap:south-india-blanket",
    name: "South India (blanket coverage)",
    type: "state",
    classification: "NOT_CLAIMED",
    state: null,
    country: "IN",
    evidenceLevel: "UNVERIFIED",
    evidenceSources: ["marketing phrasing across content surfaces — no route-level backing"],
    canonicalUrl: null,
    routeIds: [],
    serviceTypes: [],
    lastVerified: AUTHORITY_VERIFIED_AT,
    status: "NOT_CLAIMED",
    gapReason:
      "\"South India\" is not a service area. It is a secondary regional descriptor of the enumerated REGIONAL states; blanket coverage is never claimed.",
  },
];

// ─── Destination scopes (served INTO, not operated FROM) ────────────────────

/**
 * Kerala: City Cabs drops passengers INTO Kerala from its operating regions.
 * It does not pick up in Kerala, does not run local Kerala trips and has no
 * Kerala base. No fare, distance, route or page is attached to this scope.
 */
export const destinationScopes: DestinationScope[] = [
  {
    id: "scope:kerala",
    name: "Kerala",
    state: "Kerala",
    country: "IN",
    serviceMode: "DROP_OFF_ONLY",
    allowedOriginStates: ["Tamil Nadu", "Andhra Pradesh", "Karnataka"],
    originServiceStatus: "NOT_SUPPORTED",
    localServiceStatus: "NOT_SUPPORTED",
    evidenceSources: [
      "owner confirmation 2026-08-23: drop-off into Kerala from Tamil Nadu / Andhra Pradesh / Karnataka only",
    ],
    lastVerified: AUTHORITY_VERIFIED_AT,
    note:
      "Outbound drop-off destination only. Valid: a drop from Tamil Nadu, Andhra Pradesh or Karnataka into Kerala. Not supported: Kerala-origin pickup, Kerala-to-anywhere return legs, Kerala local taxi service, or any Kerala branch/dispatch claim.",
  },
];

export const getDestinationScope = (state: string): DestinationScope | undefined =>
  destinationScopes.find((s) => s.state.toLowerCase() === state.toLowerCase());

// ─── Combined graph + helpers ───────────────────────────────────────────────

export const regionalAuthorityNodes: RegionalAuthorityNode[] = [
  ...coreServiceAreas,
  ...coreCorridors,
  ...regionalStates,
  ...supportedDestinations,
  ...notClaimed,
];

export const activeAuthorityNodes = regionalAuthorityNodes.filter(
  (n) => n.status === "ACTIVE",
);

const nodeById = new Map(regionalAuthorityNodes.map((n) => [n.id, n]));

export const getAuthorityNode = (id: string): RegionalAuthorityNode | undefined =>
  nodeById.get(id);

export const nodesForRouteId = (routeId: string): RegionalAuthorityNode[] =>
  regionalAuthorityNodes.filter((n) => n.routeIds.includes(routeId));

/** Ordered hierarchy — consumers must not flatten or invert this. */
export const AUTHORITY_HIERARCHY: AuthorityClassification[] = [
  "CORE",
  "CORE_CORRIDOR",
  "REGIONAL",
  "SUPPORTED_DESTINATION",
];

/** Compact, additive summary safe for server-side/machine-readable consumers. */
export function regionalAuthoritySummary() {
  const strip = (n: RegionalAuthorityNode) => ({
    id: n.id,
    name: n.name,
    type: n.type,
    classification: n.classification,
    state: n.state,
    evidenceLevel: n.evidenceLevel,
    canonicalUrl: n.canonicalUrl,
    routeIds: n.routeIds,
    serviceTypes: n.serviceTypes,
    ...(n.origin ? { origin: n.origin, destination: n.destination } : {}),
    ...(n.physicalOperatingLocation
      ? {
          physicalOperatingLocation: true,
          physicalOperatingLocationSource: n.physicalOperatingLocationSource,
        }
      : {}),
  });
  return {
    hierarchy: AUTHORITY_HIERARCHY,
    ownerConfirmedTransferConnections,
    coreServiceAreas: coreServiceAreas.map(strip),
    coreCorridors: coreCorridors.map(strip),
    regionalStates: regionalStates.map(strip),
    supportedDestinations: supportedDestinations.map(strip),
    // Places served INTO without being operated FROM. Direction matters.
    destinationScopes,
    // Owner-confirmed corridor towns with stationed vehicles + local service.
    serviceAreaTowns,
    outstationDestinationsOnly,
    notClaimed: notClaimed.map((n) => ({ ...strip(n), gapReason: n.gapReason })),
    regionalScopeDisclaimer: REGIONAL_SCOPE_DISCLAIMER,
    coverageAuthorityNote:
      "This classification is the authoritative City Cabs Chennai coverage answer. Business-record fields (businessFacts.primaryStates / serviceAreas) are supporting inputs and never widen it.",
    physicalPresenceNote:
      "physicalOperatingLocation marks a verified City Cabs operating record. It is an operational fact, not a classification signal, and never promotes a node to CORE.",
    lastVerified: AUTHORITY_VERIFIED_AT,
    note: "Geographic authority classification only. Fares, distances and inclusions live in the canonical commercial fact layer and are not restated here.",
  };
}

// ─── Corridor service-area towns (owner-confirmed, 2026-09-16) ──────────────

/**
 * Towns where City Cabs keeps vehicles stationed locally and therefore serves
 * LOCAL intent (half-day / full-day rentals, station and airport transfers)
 * in addition to the corridor route work already classified above.
 *
 * This layer is additive and carries NO fare, distance, address or geo point.
 * It never promotes a node, never creates a branch claim and never widens the
 * classification graph — it records WHICH SERVICES are truthfully offered in
 * an already-served corridor town, so public surfaces stop under-claiming
 * local service and stop over-claiming places that are only destinations.
 */
export type CorridorServiceType =
  | "LOCAL_RENTAL"
  | "AIRPORT_TRANSFER"
  | "RAILWAY_TRANSFER"
  | "ONE_WAY"
  | "OUTSTATION";

export interface ServiceAreaTown {
  id: string;
  name: string;
  state: string;
  country: "IN";
  /** Vehicles stationed in or around the town (owner-confirmed operational fact). */
  stationedFleet: boolean;
  serviceTypes: CorridorServiceType[];
  /** Page that owns this town's search intent today. */
  owningPath: string;
  evidenceSources: string[];
  lastVerified: string;
}

export const SERVICE_AREA_CONFIRMED_AT = "2026-09-16";

const ownerConfirmation = `owner confirmation ${SERVICE_AREA_CONFIRMED_AT}: local, outstation and airport service with vehicles stationed in the town`;

export const serviceAreaTowns: ServiceAreaTown[] = [
  {
    id: "servicearea:sri-city",
    name: "Sri City",
    state: "Andhra Pradesh",
    country: "IN",
    stationedFleet: true,
    serviceTypes: ["LOCAL_RENTAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER", "ONE_WAY", "OUTSTATION"],
    owningPath: "/sri-city",
    evidenceSources: [ownerConfirmation, "corridor:chennai-sricity", "route:/sri-city"],
    lastVerified: SERVICE_AREA_CONFIRMED_AT,
  },
  {
    id: "servicearea:sullurupeta",
    name: "Sullurupeta",
    state: "Andhra Pradesh",
    country: "IN",
    stationedFleet: true,
    serviceTypes: ["LOCAL_RENTAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER", "ONE_WAY", "OUTSTATION"],
    owningPath: "/sullurupeta",
    evidenceSources: [ownerConfirmation, "corridor:chennai-sullurupeta", "route:/sullurupeta"],
    lastVerified: SERVICE_AREA_CONFIRMED_AT,
  },
  {
    id: "servicearea:gummidipoondi",
    name: "Gummidipoondi",
    state: "Tamil Nadu",
    country: "IN",
    stationedFleet: true,
    serviceTypes: ["LOCAL_RENTAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER", "ONE_WAY", "OUTSTATION"],
    owningPath: "/gummidipoondi-to-chennai-taxi",
    evidenceSources: [ownerConfirmation, "corridor:chennai-gummidipoondi", "route:/gummidipoondi-to-chennai-taxi"],
    lastVerified: SERVICE_AREA_CONFIRMED_AT,
  },
  {
    id: "servicearea:tada",
    name: "Tada",
    state: "Andhra Pradesh",
    country: "IN",
    stationedFleet: true,
    serviceTypes: ["LOCAL_RENTAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER", "ONE_WAY", "OUTSTATION"],
    owningPath: "/tada-to-chennai-taxi",
    evidenceSources: [ownerConfirmation, "corridor:chennai-tada", "route:/tada-to-chennai-taxi"],
    lastVerified: SERVICE_AREA_CONFIRMED_AT,
  },
  {
    id: "servicearea:ponneri",
    name: "Ponneri",
    state: "Tamil Nadu",
    country: "IN",
    stationedFleet: true,
    serviceTypes: ["LOCAL_RENTAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER", "ONE_WAY", "OUTSTATION"],
    owningPath: "/service-network",
    evidenceSources: [ownerConfirmation],
    lastVerified: SERVICE_AREA_CONFIRMED_AT,
  },
  {
    id: "servicearea:kavaraipettai",
    name: "Kavaraipettai",
    state: "Tamil Nadu",
    country: "IN",
    stationedFleet: true,
    serviceTypes: ["LOCAL_RENTAL", "AIRPORT_TRANSFER", "RAILWAY_TRANSFER", "ONE_WAY", "OUTSTATION"],
    owningPath: "/service-network",
    evidenceSources: [ownerConfirmation],
    lastVerified: SERVICE_AREA_CONFIRMED_AT,
  },
];

/**
 * Places reached as OUTSTATION DESTINATIONS only. No stationed fleet, no local
 * service, no address. They must never appear as a served city in an
 * `areaServed` list or a Google Business Profile service area.
 */
export const outstationDestinationsOnly: string[] = [
  "Gudur",
  "Naidupeta",
  "Nellore",
  "Sri Kalahasthi",
  "Tirupati",
  "Tirumala",
];

export const isServiceAreaTown = (name: string): boolean =>
  serviceAreaTowns.some((t) => t.name.toLowerCase() === name.toLowerCase());
