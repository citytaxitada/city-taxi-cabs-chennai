/**
 * LOCAL INTENT COVERAGE LAYER v1.1  —  INTERNAL ONLY
 *
 * A derived, referencing layer that records WHICH search/booking intents the
 * repository can actually evidence for each already-classified location.
 *
 * Hard boundaries (enforced by scripts/audit-regional-authority.mjs):
 *   - INTERNAL ONLY. Not exposed through MCP in v1.1 and never imported by
 *     client, booking, pricing, serviceability or lead-routing code.
 *   - Geography authority stays in src/data/regionalAuthority.ts.
 *   - Commercial authority stays in src/data/canonicalFacts.ts. No fare,
 *     distance, toll, permit, GST, parking or driver-bata value appears here.
 *   - Every intent must resolve to an existing authority node; every routeId
 *     must exist in canonicalRouteFacts. Nothing is invented to close a gap.
 *   - NEAR_ME never implies a branch, address, geo point or LocalBusiness.
 *     physicalPresence is false everywhere: service is dispatched from Chennai.
 */

import { canonicalRouteFacts } from "./canonicalFacts";
import {
  supportedDestinations,
  coreCorridors,
  getAuthorityNode,
  AUTHORITY_VERIFIED_AT,
  type RegionalAuthorityNode,
} from "./regionalAuthority";

// ─── Types ──────────────────────────────────────────────────────────────────

export type IntentType =
  | "LOCAL_SERVICE"
  | "LOCAL_DISCOVERY"
  | "ORIGIN_BOOKING"
  | "DESTINATION_BOOKING"
  | "OUTBOUND_ROUTE"
  | "INBOUND_ROUTE"
  | "NEAR_ME"
  | "AIRPORT_TRANSFER"
  | "OUTSTATION";

export type IntentStatus = "VERIFIED" | "PARTIAL" | "UNVERIFIED";

export type IntentDirection = "FORWARD" | "REVERSE" | "NONE";

export interface LocationIntent {
  id: string;
  intentType: IntentType;
  /** Must resolve through getAuthorityNode(). */
  authorityNodeId: string;
  /** Must exist in canonicalRouteFacts, or be null. */
  routeId: string | null;
  direction: IntentDirection;
  evidenceSources: string[];
  status: IntentStatus;
  /** Always false — no local branch, base or address is claimed. */
  physicalPresence: false;
  /** Discovery-only presence semantics for NEAR_ME style queries. */
  presence: "SERVICE_AREA_ONLY";
  lastVerified: string;
}

export const INTENT_TYPES: IntentType[] = [
  "LOCAL_SERVICE",
  "LOCAL_DISCOVERY",
  "ORIGIN_BOOKING",
  "DESTINATION_BOOKING",
  "OUTBOUND_ROUTE",
  "INBOUND_ROUTE",
  "NEAR_ME",
  "AIRPORT_TRANSFER",
  "OUTSTATION",
];

export const NEAR_ME_DISCLAIMER =
  "NEAR_ME and LOCAL_SERVICE intents are discovery intents served by Chennai-dispatched vehicles. City Cabs Chennai claims no local office, fleet base, address or geo point outside its registered Chennai locations.";

export const INTENT_LAYER_SCOPE =
  "Internal build-time layer (v1.1). Not exposed through MCP, not imported by any client, booking, pricing or serviceability code.";

// ─── Source matrix (mirrors the approved v1.1 coverage matrix) ──────────────

const routeExists = new Set(canonicalRouteFacts.map((f) => f.routeId));

const destinationByName = new Map(
  supportedDestinations.map((n) => [n.name.toLowerCase(), n]),
);

const corridorByDestination = new Map(
  coreCorridors.map((c) => [(c.destination ?? "").toLowerCase(), c]),
);

type Row = {
  /** Destination node name as it appears in regionalAuthority. */
  location: string;
  routeId: string;
  /** Registered reverse page path in src/App.tsx, if any. */
  reversePath: string | null;
  /** Extra first-party evidence paths. */
  evidence: string[];
  statuses: Record<IntentType, IntentStatus>;
};

const S = (
  ls: IntentStatus,
  ld: IntentStatus,
  ob: IntentStatus,
  db: IntentStatus,
  out: IntentStatus,
  inb: IntentStatus,
  nm: IntentStatus,
  at: IntentStatus,
  os: IntentStatus,
): Record<IntentType, IntentStatus> => ({
  LOCAL_SERVICE: ls,
  LOCAL_DISCOVERY: ld,
  ORIGIN_BOOKING: ob,
  DESTINATION_BOOKING: db,
  OUTBOUND_ROUTE: out,
  INBOUND_ROUTE: inb,
  NEAR_ME: nm,
  AIRPORT_TRANSFER: at,
  OUTSTATION: os,
});

const ROWS: Row[] = [
  {
    location: "Sullurupeta",
    routeId: "CHENNAI_SULLURUPETA",
    reversePath: "/sullurupeta-to-chennai-taxi",
    evidence: ["route:/sullurupeta (dedicated hub page)"],
    statuses: S("PARTIAL", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "UNVERIFIED", "PARTIAL", "VERIFIED"),
  },
  {
    location: "Nellore",
    routeId: "CHENNAI_NELLORE",
    reversePath: "/nellore-to-chennai-taxi",
    evidence: ["src/data/reverseRouteContent.ts#nellore-to-chennai-taxi"],
    statuses: S("PARTIAL", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "UNVERIFIED", "PARTIAL", "VERIFIED"),
  },
  {
    location: "Tirupati",
    routeId: "CHENNAI_TIRUPATI",
    reversePath: null,
    evidence: ["route:/chennai-to-tirupati-taxi (bespoke destination page)"],
    statuses: S("UNVERIFIED", "VERIFIED", "PARTIAL", "VERIFIED", "VERIFIED", "UNVERIFIED", "UNVERIFIED", "PARTIAL", "VERIFIED"),
  },
  {
    location: "Tada",
    routeId: "CHENNAI_TADA",
    reversePath: "/tada-to-chennai-taxi",
    evidence: ["src/data/reverseRouteContent.ts#tada-to-chennai-taxi"],
    statuses: S("PARTIAL", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "UNVERIFIED", "PARTIAL", "VERIFIED"),
  },
  {
    location: "Gummidipoondi",
    routeId: "CHENNAI_GUMMIDIPOONDI",
    reversePath: "/gummidipoondi-to-chennai-taxi",
    evidence: [
      "src/data/forwardRouteKnowledge.ts (industrial visitor intelligence layer)",
      "src/data/knowledgeEvidence.ts (verified fact block)",
    ],
    statuses: S("PARTIAL", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "UNVERIFIED", "PARTIAL", "VERIFIED"),
  },
  {
    location: "Sri City",
    routeId: "CHENNAI_SRICITY",
    reversePath: "/sricity-to-chennai-taxi",
    evidence: [
      "route:/sri-city (dedicated hub page)",
      "route:/chennai-airport-to-sri-city",
      "canonicalFact:CHENNAI_AIRPORT_SRI_CITY",
      "src/data/sriCityHubPages.ts",
    ],
    statuses: S("VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "UNVERIFIED", "VERIFIED", "VERIFIED"),
  },
  {
    location: "Pondicherry",
    routeId: "CHENNAI_PONDICHERRY",
    reversePath: "/pondicherry-to-chennai-taxi",
    evidence: [
      "route:/chennai-to-pondicherry-taxi (bespoke destination page)",
      "canonicalFact:CHENNAI_AIRPORT_PONDICHERRY",
      "src/data/pondyAiStacks.ts",
    ],
    statuses: S("PARTIAL", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "VERIFIED", "UNVERIFIED", "VERIFIED", "VERIFIED"),
  },
];

/**
 * Locations with real query demand but ZERO service evidence in this
 * repository (no canonical route, no fact, no page). They are recorded as
 * gaps, never as intents, and must not be converted into coverage.
 */
export const unclaimedIntentCandidates = [
  // Ponneri and Kavaraipettai were reclassified on 2026-09-16 after owner
  // confirmation of local, outstation and airport service with vehicles
  // stationed in both towns. They are now recorded in
  // src/data/regionalAuthority.ts#serviceAreaTowns.
  "Karanodai",
  "Thiruvallur",
  "Chengalpattu",
  "Sri Kalahasthi",
  "Naidupeta",
  "Guntur",
].map((name) => ({
  name,
  status: "UNVERIFIED" as const,
  reason:
    "No canonical route fact, no registered page and no first-party evidence. Classified NOT_CLAIMED; no intent is emitted.",
}));

// ─── Derivation ─────────────────────────────────────────────────────────────

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const DIRECTION_BY_INTENT: Record<IntentType, IntentDirection> = {
  LOCAL_SERVICE: "NONE",
  LOCAL_DISCOVERY: "NONE",
  ORIGIN_BOOKING: "REVERSE",
  DESTINATION_BOOKING: "FORWARD",
  OUTBOUND_ROUTE: "FORWARD",
  INBOUND_ROUTE: "REVERSE",
  NEAR_ME: "NONE",
  AIRPORT_TRANSFER: "FORWARD",
  OUTSTATION: "FORWARD",
};

function nodeFor(row: Row): RegionalAuthorityNode | undefined {
  return (
    destinationByName.get(row.location.toLowerCase()) ??
    corridorByDestination.get(row.location.toLowerCase())
  );
}

export const locationIntents: LocationIntent[] = ROWS.flatMap((row) => {
  const node = nodeFor(row);
  if (!node || !getAuthorityNode(node.id)) return [];
  const routeId = routeExists.has(row.routeId) ? row.routeId : null;

  return INTENT_TYPES.map((intentType): LocationIntent => {
    const direction = DIRECTION_BY_INTENT[intentType];
    const status = row.statuses[intentType];
    const reverseBacked = direction === "REVERSE" && row.reversePath;
    const evidenceSources =
      status === "UNVERIFIED"
        ? ["no first-party evidence recorded"]
        : [
            `authorityNode:${node.id}`,
            ...(routeId ? [`canonicalFact:${routeId}`] : []),
            ...(reverseBacked ? [`route:${row.reversePath}`] : []),
            ...row.evidence,
          ];

    return {
      id: `intent:${slug(row.location)}:${intentType}`,
      intentType,
      authorityNodeId: node.id,
      // Direction-only intents that have no dedicated reverse route fact must
      // not borrow the forward routeId as proof of a reverse booking surface.
      routeId: direction === "REVERSE" ? null : routeId,
      direction,
      evidenceSources,
      status,
      physicalPresence: false,
      presence: "SERVICE_AREA_ONLY",
      lastVerified: AUTHORITY_VERIFIED_AT,
    };
  });
});

export const intentsForNode = (nodeId: string): LocationIntent[] =>
  locationIntents.filter((i) => i.authorityNodeId === nodeId);

export const intentsByType = (type: IntentType): LocationIntent[] =>
  locationIntents.filter((i) => i.intentType === type);

/** Internal summary for reports/validators only — NOT an MCP payload. */
export function localIntentSummary() {
  const count = (s: IntentStatus) => locationIntents.filter((i) => i.status === s).length;
  return {
    scope: INTENT_LAYER_SCOPE,
    nearMeDisclaimer: NEAR_ME_DISCLAIMER,
    locations: ROWS.length,
    intents: locationIntents.length,
    verified: count("VERIFIED"),
    partial: count("PARTIAL"),
    unverified: count("UNVERIFIED"),
    unclaimedCandidates: unclaimedIntentCandidates.length,
    lastVerified: AUTHORITY_VERIFIED_AT,
  };
}
