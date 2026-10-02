/**
 * CLUSTER LEG FACTS — Sri City / Sullurupeta corridor single source of truth.
 *
 * Every Sri City and Sullurupeta surface (cluster intent tables, page copy,
 * hub pages, reverse-route knowledge, Google Business Profile sync sheet)
 * must publish exactly these distances, drive times and one-way fares.
 *
 * `scripts/audit-cluster-fare-sync.mjs` fails the build when a retired value
 * reappears anywhere in the repository.
 *
 * Owner-published, verified 2026-09-08.
 */

import { SRI_CITY_AIRPORT_FACTS } from "./sriCityAirportFacts";

export interface ClusterLegFact {
  from: string;
  to: string;
  /** One-way road distance, display form. */
  distance: string;
  /** Typical door-to-door drive time, display form. */
  drive: string;
  sedan?: string;
  suv?: string;
  innovaCrysta?: string;
  tempoTraveller?: string;
  /** True when the same numbers apply in the reverse direction. */
  bidirectional: boolean;
}

export const clusterLegFacts: ClusterLegFact[] = [
  {
    from: "Chennai (city)",
    to: "Sri City",
    distance: "90 km",
    drive: "2 hr",
    sedan: "₹3,000",
    suv: "₹4,500",
    innovaCrysta: "₹5,500",
    tempoTraveller: "₹10,500",
    bidirectional: true,
  },
  {
    from: "Chennai Airport (MAA)",
    to: "Sri City",
    distance: `${SRI_CITY_AIRPORT_FACTS.distanceKm} km`,
    drive: SRI_CITY_AIRPORT_FACTS.durationText,
    sedan: "₹3,000",
    suv: "₹4,500",
    innovaCrysta: "₹5,500",
    tempoTraveller: "₹10,500",
    bidirectional: true,
  },
  {
    from: "Sri City",
    to: "Tirupati (Renigunta) Airport",
    distance: "115 km",
    drive: "2 hr 30 min",
    sedan: "₹3,200",
    suv: "₹4,500",
    bidirectional: true,
  },
  {
    from: "Sri City",
    to: "Sullurupeta",
    distance: "25 km",
    drive: "45 min",
    sedan: "₹1,200",
    suv: "₹2,000",
    bidirectional: true,
  },
  {
    from: "Tada Railway Station",
    to: "Sri City",
    distance: "12 km",
    drive: "20 min",
    sedan: "₹600",
    suv: "₹900",
    bidirectional: true,
  },
  {
    // Owner-confirmed 2026-10-01 — see src/data/sullurupetaFacts.ts.
    from: "Sullurupeta",
    to: "Chennai Airport (MAA)",
    distance: "95 km",
    drive: "3 hr",
    sedan: "₹3,500",
    suv: "₹4,500",
    innovaCrysta: "₹6,000",
    bidirectional: true,
  },
  {
    from: "Sullurupeta",
    to: "Chennai Central",
    distance: "85 km",
    drive: "3 hr",
    sedan: "₹3,500",
    suv: "₹4,500",
    innovaCrysta: "₹6,000",
    bidirectional: true,
  },
  {
    from: "Sullurupeta",
    to: "Tada",
    distance: "12 km",
    drive: "20 min",
    sedan: "₹800",
    suv: "₹1,500",
    bidirectional: true,
  },
  {
    from: "Sullurupeta",
    to: "Tirupati",
    distance: "75 km",
    drive: "1 hr 30 min",
    sedan: "₹3,200",
    suv: "₹4,500",
    bidirectional: true,
  },
  {
    from: "Sullurupeta",
    to: "Sriharikota (SHAR)",
    distance: "18 km",
    drive: "30 min",
    sedan: "₹1,800",
    suv: "₹2,500",
    bidirectional: true,
  },
  {
    from: "Sri City",
    to: "Kattupalli Port",
    distance: "65 km",
    drive: "1 hr 15 min",
    sedan: "₹1,900",
    suv: "₹3,500",
    bidirectional: true,
  },
  {
    from: "Sri City",
    to: "Krishnapatnam Port",
    distance: "95 km",
    drive: "1 hr 45 min",
    sedan: "₹4,000",
    suv: "₹5,500",
    bidirectional: true,
  },
  // Chennai terminal ↔ Sri City, owner-confirmed 2026-09-29. All-inclusive.
  // Distances and drive times are NOT verified and are not published.
  { from: "MGR Chennai Central (MAS)", to: "Sri City", distance: "not published", drive: "not published", sedan: "₹3,000", suv: "₹4,500", innovaCrysta: "₹5,500", tempoTraveller: "₹10,500", bidirectional: true },
  { from: "Koyambedu CMBT", to: "Sri City", distance: "not published", drive: "not published", sedan: "₹3,000", suv: "₹4,500", innovaCrysta: "₹5,500", tempoTraveller: "₹10,500", bidirectional: true },
  { from: "Kilambakkam Bus Stand", to: "Sri City", distance: "not published", drive: "not published", sedan: "₹3,500", suv: "₹5,500", innovaCrysta: "₹6,000", tempoTraveller: "₹11,500", bidirectional: true },
  {
    // Owner-confirmed 2026-09-15 — resolves the 100 km vs 115 km conflict.
    from: "Sri City",
    to: "Nellore",
    distance: "100 km",
    drive: "2 hr 30 min",
    sedan: "₹3,500",
    suv: "₹4,500",
    bidirectional: true,
  },
  {

    from: "Gummidipoondi",
    to: "Sri City",
    distance: "32 km",
    drive: "45 min",
    sedan: "₹1,500",
    suv: "₹2,500",
    bidirectional: true,
  },
  {
    from: "Gummidipoondi",
    to: "Chennai Airport (MAA)",
    distance: "60 km",
    drive: "1 hr 30 min",
    sedan: "₹1,800",
    suv: "₹2,800",
    bidirectional: true,
  },
  // ── Gummidipoondi service-area cluster, owner-confirmed 2026-09-25 ───────
  {
    from: "Gummidipoondi",
    to: "Chennai (city)",
    distance: "60 km",
    drive: "1 hr 30 min",
    sedan: "₹1,800",
    suv: "₹2,800",
    tempoTraveller: "₹7,500",
    bidirectional: true,
  },
  {
    from: "Gummidipoondi",
    to: "Tada",
    distance: "24 km",
    drive: "35 min",
    sedan: "₹1,200",
    suv: "₹1,800",
    bidirectional: true,
  },
  {
    from: "Gummidipoondi",
    to: "Ponneri",
    distance: "22 km",
    drive: "30 min",
    sedan: "₹1,000",
    suv: "₹1,600",
    bidirectional: true,
  },
  {
    from: "Gummidipoondi",
    to: "Nellore",
    distance: "110 km",
    drive: "2 hr 15 min",
    sedan: "₹3,800",
    suv: "₹5,200",
    bidirectional: true,
  },
  {
    from: "Gummidipoondi",
    to: "Sullurupeta",
    distance: "32 km",
    drive: "45 min",
    sedan: "₹2,200",
    suv: "₹3,300",
    bidirectional: false,
  },
  {
    // DISTINCT search intent from Sullurupeta town, IDENTICAL canonical
    // distance and fares. A 35 km SPE value is retired.
    from: "Gummidipoondi",
    to: "Sullurupeta Railway Station (SPE)",
    distance: "32 km",
    drive: "45 min",
    sedan: "₹2,200",
    suv: "₹3,300",
    bidirectional: false,
  },
  {
    // One-way fare inclusive of all charges.
    from: "Gummidipoondi",
    to: "Tirupati",
    distance: "114 km",
    drive: "2 hr 30 min",
    sedan: "₹3,800",
    suv: "₹6,000",
    bidirectional: false,
  },
  {
    // One-way fare inclusive of all charges, hill climb included.
    from: "Gummidipoondi",
    to: "Tirumala",
    distance: "134 km",
    drive: "3 hr",
    sedan: "₹4,200",
    suv: "₹6,600",
    bidirectional: false,
  },
];

/**
 * Look up a corridor leg. Matching is case-insensitive and honours
 * `bidirectional` legs, so `Nellore → Sri City` resolves to the same record.
 * Returns `undefined` when the leg is not an owner-published fact — callers
 * must never invent one.
 */
export const getClusterLeg = (from: string, to: string): ClusterLegFact | undefined => {
  const a = from.trim().toLowerCase();
  const b = to.trim().toLowerCase();
  return clusterLegFacts.find(
    (l) =>
      (l.from.toLowerCase() === a && l.to.toLowerCase() === b) ||
      (l.bidirectional && l.from.toLowerCase() === b && l.to.toLowerCase() === a),
  );
};

/** The single published Sri City ↔ Nellore leg (100 km · 2 hr 30 min). */
export const sriCityNelloreLeg = getClusterLeg("Sri City", "Nellore")!;



/**
 * Values retired on 2026-09-08. Any reappearance in Sri City / Sullurupeta
 * surfaces is a contradiction — the audit script blocks them.
 */
export const retiredClusterValues: string[] = [
  "₹2,400",
  "₹2,500 sedan",
  "₹2,600 sedan",
  "₹2,900 sedan",
  "₹3,400 sedan",
  "₹5,800 SUV",
  "80 km corridor",
];
