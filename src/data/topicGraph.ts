/**
 * Topic Graph — Phase 1 SEO/AEO v3 (Section I).
 *
 * Generates contextual internal-link surfaces (Parent / Children / Siblings /
 * Nearby Routes / Nearby Districts / Nearby Airports / Popular Round Trips).
 * Used by <TopicGraphBlock /> on route, locality and district pages.
 *
 * Pure functions only — no data ownership. Reads from existing maps:
 *   - allRoutes.ts (route catalog)
 *   - chennaiLocalities.ts (locality catalog)
 *   - destinationKnowledge.ts (nearbyDestinations field)
 *   - internalLinksMap.ts (district adjacency)
 */

export interface TopicLink {
  label: string;
  href: string;
  hint?: string;
}

export interface TopicGraph {
  parent?: TopicLink;
  siblings: TopicLink[];
  nearbyRoutes: TopicLink[];
  nearbyDistricts: TopicLink[];
  nearbyAirports: TopicLink[];
  popularRoundTrips: TopicLink[];
  recentGuides: TopicLink[];
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export function buildRouteTopicGraph(opts: {
  from: string;
  to: string;
  slug: string;
  nearbyDestinations?: string[];
}): TopicGraph {
  const nearby = (opts.nearbyDestinations || []).map((line) => {
    const name = line.replace(/\s*\(.*\)\s*/, "").trim();
    return {
      label: `Chennai to ${name} taxi`,
      href: `/chennai-to-${slugify(name)}-taxi`,
      hint: line.includes("(") ? line.match(/\(([^)]+)\)/)?.[1] : undefined,
    } as TopicLink;
  });
  return {
    parent: { label: "All Outstation Routes", href: "/routes" },
    siblings: [],
    nearbyRoutes: nearby.slice(0, 6),
    nearbyDistricts: [],
    nearbyAirports: [{ label: "Chennai Airport (MAA) Transfer", href: "/airport-transfers" }],
    popularRoundTrips: [
      { label: `Book Chennai to ${opts.to} round trip`, href: `/${opts.slug}#booking` },
    ],
    recentGuides: [{ label: "Travel guides & advisories", href: "/travel-guide" }],
  };
}

export function buildLocalityTopicGraph(opts: {
  name: string;
  popularRoutes?: Array<{ to: string; slug: string }>;
}): TopicGraph {
  return {
    parent: { label: "All Chennai Localities", href: "/locations" },
    siblings: [],
    nearbyRoutes: (opts.popularRoutes || []).slice(0, 6).map((r) => ({
      label: `${opts.name} → ${r.to}`,
      href: `/${r.slug}`,
    })),
    nearbyDistricts: [],
    nearbyAirports: [{ label: `${opts.name} → MAA Airport`, href: "/airport-transfers" }],
    popularRoundTrips: [],
    recentGuides: [{ label: "Tariff & pricing", href: "/tariff" }],
  };
}

export function buildDistrictTopicGraph(opts: {
  name: string;
  nearbyDistricts?: string[];
  popularChennaiRoutes?: Array<{ label: string; slug: string }>;
}): TopicGraph {
  return {
    parent: { label: "All Tamil Nadu Districts", href: "/tamil-nadu" },
    siblings: [],
    nearbyRoutes: (opts.popularChennaiRoutes || []).map((r) => ({ label: r.label, href: `/${r.slug}` })),
    nearbyDistricts: (opts.nearbyDistricts || []).map((d) => ({
      label: d,
      href: `/tamil-nadu/${slugify(d)}`,
    })),
    nearbyAirports: [{ label: "Chennai Airport (MAA) Transfer", href: "/airport-transfers" }],
    popularRoundTrips: [],
    recentGuides: [{ label: "Tamil Nadu travel guides", href: "/travel-guide" }],
  };
}
