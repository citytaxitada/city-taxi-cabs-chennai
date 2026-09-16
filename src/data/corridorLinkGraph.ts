/**
 * CORRIDOR LINK GRAPH — north-corridor town ↔ town internal link mesh.
 *
 * Purpose: give every corridor town a single, consistent set of outbound and
 * inbound links so authority flows between the towns instead of pooling on the
 * Chennai pages, and so local search intent ("taxi in Gummidipoondi",
 * "Ponneri to Tirupati cab") reaches a page that owns it.
 *
 * Rules enforced by scripts/audit-corridor-authority.mjs:
 *   - Every `path` must be a registered route in src/App.tsx. Towns without a
 *     dedicated page point at their owning hub — never at a URL that does not
 *     exist.
 *   - Distances and drive times are read from src/data/clusterLegFacts.ts only.
 *     A pair with no verified leg is rendered WITHOUT numbers, never guessed.
 *   - No fare, no address, no geo point and no branch claim lives here.
 *   - Coverage truth (which towns are served, and how) is owned by
 *     src/data/regionalAuthority.ts#serviceAreaTowns. This module must stay in
 *     sync with it and is checked against it at build time.
 */

import { getClusterLeg } from "./clusterLegFacts";

export type CorridorRole = "SERVICE_AREA" | "DESTINATION" | "HUB";

export interface CorridorPlace {
  /** Display name — must match serviceAreaTowns / outstationDestinationsOnly. */
  name: string;
  /** Registered page that owns this place's search intent. */
  path: string;
  state: string;
  role: CorridorRole;
  /** Vehicles stationed locally (owner-confirmed 2026-09-16). */
  stationedFleet: boolean;
  /** Name used in src/data/clusterLegFacts.ts, when it differs. */
  legAlias?: string;
}

export const CORRIDOR_CONFIRMED_AT = "2026-09-16";

export const corridorPlaces: CorridorPlace[] = [
  { name: "Chennai", path: "/", state: "Tamil Nadu", role: "HUB", stationedFleet: true, legAlias: "Chennai (city)" },
  { name: "Chennai Airport (MAA)", path: "/airport-transfers", state: "Tamil Nadu", role: "HUB", stationedFleet: true },
  { name: "Ponneri", path: "/service-network", state: "Tamil Nadu", role: "SERVICE_AREA", stationedFleet: true },
  { name: "Kavaraipettai", path: "/service-network", state: "Tamil Nadu", role: "SERVICE_AREA", stationedFleet: true },
  { name: "Gummidipoondi", path: "/gummidipoondi-to-chennai-taxi", state: "Tamil Nadu", role: "SERVICE_AREA", stationedFleet: true },
  { name: "Tada", path: "/tada-to-chennai-taxi", state: "Andhra Pradesh", role: "SERVICE_AREA", stationedFleet: true },
  { name: "Sri City", path: "/sri-city", state: "Andhra Pradesh", role: "SERVICE_AREA", stationedFleet: true },
  { name: "Sullurupeta", path: "/sullurupeta", state: "Andhra Pradesh", role: "SERVICE_AREA", stationedFleet: true },
  { name: "Naidupeta", path: "/service-network", state: "Andhra Pradesh", role: "DESTINATION", stationedFleet: false },
  { name: "Gudur", path: "/service-network", state: "Andhra Pradesh", role: "DESTINATION", stationedFleet: false },
  { name: "Nellore", path: "/nellore-to-chennai-taxi", state: "Andhra Pradesh", role: "DESTINATION", stationedFleet: false },
  { name: "Sri Kalahasthi", path: "/service-network", state: "Andhra Pradesh", role: "DESTINATION", stationedFleet: false },
  { name: "Tirupati", path: "/chennai-to-tirupati-taxi", state: "Andhra Pradesh", role: "DESTINATION", stationedFleet: false },
  { name: "Tirumala", path: "/chennai-to-tirupati-taxi", state: "Andhra Pradesh", role: "DESTINATION", stationedFleet: false },
];

const byName = new Map(corridorPlaces.map((p) => [p.name.toLowerCase(), p]));

export const getCorridorPlace = (name: string): CorridorPlace | undefined =>
  byName.get(name.toLowerCase());

export interface CorridorLink {
  /** Origin town name. */
  from: string;
  to: CorridorPlace;
  /** Verified one-way distance, or null when no verified leg exists. */
  distance: string | null;
  /** Verified drive time, or null when no verified leg exists. */
  drive: string | null;
}

/**
 * Every town this place connects to, in corridor order. Numbers appear only
 * when src/data/clusterLegFacts.ts carries a verified leg for the pair.
 */
export function corridorLinksFor(placeName: string): CorridorLink[] {
  const origin = getCorridorPlace(placeName);
  if (!origin) return [];
  return corridorPlaces
    .filter((p) => p.name !== origin.name && p.path !== origin.path)
    .map((to) => {
      const leg =
        getClusterLeg(origin.legAlias ?? origin.name, to.legAlias ?? to.name) ??
        getClusterLeg(origin.name, to.name);
      return {
        from: origin.name,
        to,
        distance: leg?.distance ?? null,
        drive: leg?.drive ?? null,
      };
    });
}

/** Service types offered in every town where vehicles are stationed. */
export const CORRIDOR_LOCAL_SERVICES: { label: string; detail: string }[] = [
  { label: "Local half-day & full-day", detail: "Hourly packages inside the town and its industrial parks" },
  { label: "Airport transfer", detail: "Pickup and drop at Chennai International Airport (MAA), T1/T4 domestic and T2 international" },
  { label: "Railway transfer", detail: "Station pickups and drops on the Chennai–Gudur line" },
  { label: "One-way drop", detail: "Fixed one-way fare to Chennai and to corridor towns" },
  { label: "Outstation", detail: "Round trips and multi-day outstation runs" },
];

export const STATIONED_FLEET_NOTE =
  "City Cabs keeps vehicles stationed in this town, so local trips do not wait for a car to travel out from Chennai.";
