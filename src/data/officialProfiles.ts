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

/* ------------------------------------------------------------------ *
 * Google profile registry — Phase 1 (CID / identity source correction)
 *
 * DATA ONLY. This registry records the three owner-confirmed Google
 * Business Profiles as distinct entities. It is deliberately NOT wired
 * into any schema emitter, sameAs array or MCP response: emitting the
 * City Taxi profiles is Phase 3 work.
 *
 * Rules enforced here:
 * - Business entity, brand, Google profile and location stay separate.
 * - City Taxi CIDs must never represent City Cabs Chennai identity.
 * - Reputation is per profile; the retired 4.9 / 1264 figure is not used.
 * ------------------------------------------------------------------ */

export type GoogleProfileRole = "primary-service-area" | "operating-location";

export interface GoogleBusinessProfileRecord {
  /** Stable key used by later phases. */
  id: "profile-a" | "profile-b" | "profile-c";
  /** Public-facing brand shown on the Google profile. */
  brand: "City Cabs Chennai" | "City Taxi";
  /** Google Maps CID (profile-a re-confirmed 2027-01-01 from the owner's review link; b/c owner-confirmed 2026-08-21). */
  cid: string;
  mapUrl: string;
  role: GoogleProfileRole;
  /** Human label for the locality this profile represents. */
  locality: string;
  rating: number;
  reviewCount: number;
  /** True only for the profile that represents the canonical website entity. */
  isCanonicalWebsiteEntity: boolean;
  /** Phase 1 keeps City Taxi profiles out of all emitted structured data. */
  emitInStructuredData: boolean;
  note: string;
}

export const googleProfiles: GoogleBusinessProfileRecord[] = [
  {
    id: "profile-a",
    brand: "City Cabs Chennai",
    cid: "15051048667743216335",
    mapUrl: "https://maps.google.com/?cid=15051048667743216335",
    role: "primary-service-area",
    locality: "Chennai (service area)",
    rating: 4.8,
    reviewCount: 76,
    isCanonicalWebsiteEntity: true,
    emitInStructuredData: true,
    note: "Primary business profile for cabschennai.in. Service-area listing — Anna Nagar is historical/fleet-origin context, not a public storefront.",
  },
  {
    id: "profile-b",
    brand: "City Taxi",
    cid: "12627201769963955742",
    mapUrl: "https://maps.google.com/?cid=12627201769963955742",
    role: "operating-location",
    locality: "Pazhavanthangal, Chennai",
    rating: 4.9,
    reviewCount: 27,
    isCanonicalWebsiteEntity: false,
    emitInStructuredData: false,
    note: "Active operating location under the City Taxi brand. Recorded for Phase 3; not emitted as City Cabs Chennai identity.",
  },
  {
    id: "profile-c",
    brand: "City Taxi",
    cid: "5986832973508693242",
    mapUrl: "https://maps.google.com/?cid=5986832973508693242",
    role: "operating-location",
    locality: "Kannambakkam / Gummidipoondi",
    rating: 5.0,
    reviewCount: 47,
    isCanonicalWebsiteEntity: false,
    emitInStructuredData: false,
    note: "Active operating location under the City Taxi brand. Recorded for Phase 3; not emitted as City Cabs Chennai identity.",
  },
];

/**
 * City Cabs Gummidipoondi branch Google Business Profile (owner-confirmed
 * 2026-11-18, verification pending at Google). Data only — add a Maps CID /
 * sameAs entry only after Google completes verification.
 */
export const gummidipoondiBranchProfile = {
  businessProfileId: "3463458400377692837",
  brand: "City Cabs",
  address: "KAT Complex, 221, GNT Rd, Gummidipoondi, Tamil Nadu 601201",
  category: "Transportation service",
} as const;

/**
 * Tada branch Google Business Profile. Owner-confirmed 2027-01-01: restored by
 * Google after appeal. businessProfileId is the GBP manager ID, not the Maps
 * CID. The Place ID decodes to the same CID (0xa026e3b423dfb39b).
 */
export const tadaBranchProfile = {
  businessProfileId: "18227082280845206455",
  brand: "Sri City Cabs Chennai",
  placeId: "ChIJP8-C6lV3TToRm7PfI7TjJqA",
  cid: "11540161458018956187",
  /** Permanent listing link — the only Tada profile URL published on the site. */
  url: "https://maps.google.com/?cid=11540161458018956187",
  reviewUrl: "https://search.google.com/local/writereview?placeid=ChIJP8-C6lV3TToRm7PfI7TjJqA",
  /** Map embed pinned to the verified listing (feature ID : CID). */
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3880.8!2d80.0410!3d13.5780!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4d7755ea82cf3f%3A0xa026e3b423dfb39b!2sSri%20City%20Cabs%20Chennai!5e0!3m2!1sen!2sin!4v1798761600000!5m2!1sen!2sin",
  verified: true,
  restoredOn: "2027-01-01",
} as const;

/**
 * Verified branch listings shown on /about/official-profiles. Kept OUT of
 * officialProfiles / sameAsUrls on purpose: a branch listing is a separate
 * Google entity and must never enter the sitewide Organization.sameAs.
 */
const tadaBranchFacts = businessFacts.branches.find((b) => b.locality === "Tada");
export const branchGoogleProfiles: OfficialProfile[] = tadaBranchProfile.verified && tadaBranchFacts
  ? [
      {
        category: "map",
        platform: `Google Business Profile — ${tadaBranchProfile.brand} (Tada branch)`,
        url: tadaBranchProfile.url,
        verified: true,
        note: `Branch listing — ${tadaBranchFacts.street}, ${tadaBranchFacts.city}, ${tadaBranchFacts.state} ${tadaBranchFacts.pincode}.`,
      },
    ]
  : [];

/** The single profile that represents the canonical cabschennai.in entity. */
export const canonicalGoogleProfile: GoogleBusinessProfileRecord =
  googleProfiles.find((p) => p.isCanonicalWebsiteEntity) ?? googleProfiles[0];

/** Import-time guard: the canonical map URL must match businessFacts.sameAs. */
export const canonicalCidMatchesBusinessFacts: boolean =
  businessFacts.sameAs.includes(canonicalGoogleProfile.mapUrl);

export const CATEGORY_LABEL: Record<ProfileCategory, string> = {
  map: "Maps & Local Search",
  social: "Social Media",
  video: "Video",
  professional: "Professional",
  directory: "Directories & Sister Brands",
  compliance: "Compliance & Registration",
  review: "Review Platforms",
};
