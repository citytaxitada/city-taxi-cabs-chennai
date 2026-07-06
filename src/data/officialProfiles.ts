/**
 * Official Profiles Registry — Phase 3 Authority Engineering.
 *
 * Renders on /about/official-profiles and also drives the sitewide
 * Organization.sameAs array. Marketing team adds new entries here after
 * verifying the profile is live, claimed, and matches sitewide NAP.
 *
 * DO NOT add unverified / unclaimed listings. Empty categories are fine.
 */

import { businessFacts } from "./businessFacts";

export type ProfileCategory =
  | "map"
  | "social"
  | "video"
  | "professional"
  | "directory"
  | "compliance"
  | "review";

export interface OfficialProfile {
  category: ProfileCategory;
  platform: string;
  url: string;
  /** True if the listing has been claimed / verified by us. */
  verified: boolean;
  /** Short human note — what the profile is for. */
  note?: string;
}

export const officialProfiles: OfficialProfile[] = [
  {
    category: "map",
    platform: "Google Business Profile",
    url: "https://maps.google.com/?cid=15051048667743216335",
    verified: true,
    note: "Primary NAP source — Anna Nagar HQ; used by Google Search, Maps and AI Overviews.",
  },
  {
    category: "social",
    platform: "Facebook",
    url: "https://www.facebook.com/www.citytaxi.co.in/",
    verified: true,
  },
  {
    category: "social",
    platform: "X (Twitter)",
    url: "https://x.com/AirportTaxi_Cab",
    verified: true,
  },
  {
    category: "social",
    platform: "Instagram",
    url: "https://www.instagram.com/citycabsoutstation/",
    verified: true,
  },
  {
    category: "professional",
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/city-taxi-461053227/",
    verified: true,
  },
  {
    category: "video",
    platform: "YouTube",
    url: "https://www.youtube.com/@taxitrends",
    verified: true,
    note: "Airport pickup walk-throughs, driver introductions, route previews.",
  },
  {
    category: "directory",
    platform: "citytaxi.co.in",
    url: "https://www.citytaxi.co.in",
    verified: true,
    note: "Sister brand — same operator, same fleet, alternate booking channel.",
  },
];

/**
 * The subset of profile URLs that should appear in Organization.sameAs.
 * Consumed by index.html schema (via the prerender helper) and any
 * per-page schema that references the sitewide Organization node.
 */
export const sameAsUrls: string[] = officialProfiles
  .filter((p) => p.verified)
  .map((p) => p.url);

/** Sanity check at import time: business facts sameAs stays consistent. */
export const sameAsMatchesBusinessFacts: boolean =
  businessFacts.sameAs.length === sameAsUrls.length &&
  businessFacts.sameAs.every((u) => sameAsUrls.includes(u));

export const CATEGORY_LABEL: Record<ProfileCategory, string> = {
  map: "Maps & Local Search",
  social: "Social Media",
  video: "Video",
  professional: "Professional",
  directory: "Directories & Sister Brands",
  compliance: "Compliance & Registration",
  review: "Review Platforms",
};
