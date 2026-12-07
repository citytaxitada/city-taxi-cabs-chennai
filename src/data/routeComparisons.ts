import { SITE_CONTENT_REVISED } from "./contentRevision";
/**
 * Route Comparison Data — Phase 1 SEO/AEO v3 (Section F).
 *
 * Sibling-route comparison tables for hub cluster pages. Each entry compares
 * 2–3 destinations that share a parent intent so users (and AI engines)
 * can pick the right one. Renders via RouteComparisonTable.tsx.
 *
 * Keyed by hub slug; resolved from `to` field of RouteInfo.
 */

export interface RouteComparisonRow {
  destination: string;
  slug: string;
  distanceKm: number;
  durationHrs: string;
  highway: string;
  tollOneWayRupees: number;
  sedanFareRupees: number;
  bestVehicle: "Sedan" | "SUV" | "Maxi" | "Sedan or SUV";
  bestSeason: string;
  idealFor: string;
}

export interface RouteComparisonSet {
  hubSlug: string;
  hubTitle: string;
  intro: string;
  rows: RouteComparisonRow[];
  lastReviewed: string;
}

const today = SITE_CONTENT_REVISED;

export const routeComparisons: Record<string, RouteComparisonSet> = {
  "pilgrimage-north": {
    hubSlug: "pilgrimage-north",
    hubTitle: "Chennai → Tirupati vs Vellore vs Sri City",
    intro:
      "All three destinations sit on the Chennai–Tirupati corridor (NH716 / NH48). Pick by trip purpose: darshan (Tirupati), Golden Temple + Vellore Fort (Vellore), or industrial / Krea University (Sri City).",
    rows: [
      {
        destination: "Tirupati",
        slug: "chennai-to-tirupati-taxi",
        distanceKm: 150,
        durationHrs: "3h 15m",
        highway: "NH716 via Tiruttani",
        tollOneWayRupees: 125,
        sedanFareRupees: 2250,
        bestVehicle: "Sedan",
        bestSeason: "Oct–Mar (avoid Brahmotsavam)",
        idealFor: "Darshan, Padmavathi temple, Sri Kalahasti combo",
      },
      {
        destination: "Vellore",
        slug: "chennai-to-vellore-taxi",
        distanceKm: 140,
        durationHrs: "2h 30m",
        highway: "NH48 Expressway",
        tollOneWayRupees: 210,
        sedanFareRupees: 2100,
        bestVehicle: "Sedan",
        bestSeason: "Nov–Feb",
        idealFor: "CMC Hospital, Sripuram Golden Temple, Vellore Fort",
      },
      {
        destination: "Sri City",
        slug: "chennai-to-sricity-taxi",
        distanceKm: 55,
        durationHrs: "1h 15m",
        highway: "NH16 via Tada",
        tollOneWayRupees: 80,
        sedanFareRupees: 3000,
        bestVehicle: "Sedan",
        bestSeason: "Year-round",
        idealFor: "Kimberly-Clark / Daikin corporate visits, Krea University",
      },
    ],
    lastReviewed: today,
  },

  "ecr-leisure": {
    hubSlug: "ecr-leisure",
    hubTitle: "Chennai → Pondicherry vs Mahabalipuram",
    intro:
      "Both lie on the East Coast Road. Mahabalipuram is a half-day shore-temple trip; Pondicherry needs 2 nights to enjoy the French Quarter and Auroville.",
    rows: [
      {
        destination: "Mahabalipuram",
        slug: "chennai-to-mahabalipuram-taxi",
        distanceKm: 58,
        durationHrs: "1h 15m",
        highway: "ECR (toll-free for cars)",
        tollOneWayRupees: 0,
        sedanFareRupees: 1500,
        bestVehicle: "Sedan",
        bestSeason: "Oct–Feb",
        idealFor: "Shore Temple, Five Rathas, half-day return",
      },
      {
        destination: "Pondicherry",
        slug: "chennai-to-pondicherry-taxi",
        distanceKm: 165,
        durationHrs: "3h 15m",
        highway: "ECR or NH32",
        tollOneWayRupees: 0,
        sedanFareRupees: 2500,
        bestVehicle: "Sedan",
        bestSeason: "Oct–Mar",
        idealFor: "French Quarter, Auroville, beach weekend",
      },
    ],
    lastReviewed: today,
  },

  "long-haul-south": {
    hubSlug: "long-haul-south",
    hubTitle: "Chennai → Bangalore vs Salem vs Coimbatore",
    intro:
      "Three different highways serving three different reasons to travel — business hub (Bangalore), midway stop (Salem), or textile capital (Coimbatore).",
    rows: [
      {
        destination: "Bangalore",
        slug: "chennai-to-bangalore-taxi",
        distanceKm: 330,
        durationHrs: "About 6h",
        highway: "Vellore – Ambur – Hosur",
        // Owner-published fare is all-inclusive on the standard route.
        tollOneWayRupees: 0,
        sedanFareRupees: 6500,
        bestVehicle: "Sedan or SUV",
        bestSeason: "Year-round",
        idealFor: "Corporate, weekend getaways, Electronic City pickups",
      },
      {
        destination: "Salem",
        slug: "chennai-to-salem-taxi",
        distanceKm: 340,
        durationHrs: "5h 30m",
        highway: "NH44 via Krishnagiri",
        tollOneWayRupees: 380,
        sedanFareRupees: 5100,
        bestVehicle: "Sedan or SUV",
        bestSeason: "Year-round",
        idealFor: "Steel-city business, Yercaud connector",
      },
      {
        destination: "Coimbatore",
        slug: "chennai-to-coimbatore-taxi",
        distanceKm: 500,
        durationHrs: "7h 30m",
        highway: "NH44 via Salem",
        tollOneWayRupees: 520,
        sedanFareRupees: 7500,
        bestVehicle: "SUV",
        bestSeason: "Year-round",
        idealFor: "Textile business, Ooty connector, family long-haul",
      },
    ],
    lastReviewed: today,
  },
};

/** Resolve the comparison set a destination belongs to (or undefined). */
export function getComparisonForDestination(slug: string): RouteComparisonSet | undefined {
  return Object.values(routeComparisons).find((set) =>
    set.rows.some((r) => r.slug === slug),
  );
}
