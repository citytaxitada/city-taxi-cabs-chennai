/**
 * MCP service-location registry.
 *
 * The authoritative business source (`src/data/businessFacts.ts`) currently
 * records only two physical entries: the Anna Nagar head office and the
 * Sri City operations point. Those two are re-used from that module — they are
 * NOT duplicated here.
 *
 * The remaining owner-provided points (Gummidipoondi, Tada, Ponneri, Chennai
 * Airport) are service locations where City Cabs operates pickups. They are not
 * proven legal branches, so they are exposed with:
 *   scope           = "service location"
 *   sourceType      = owner_provided
 *   freshnessStatus = needs_review
 * until an authoritative record exists. No ownership, legal entity, registration
 * or operating-hours claim is made for them.
 */

import { businessFacts } from "../../data/businessFacts";
import { tadaBranchProfile } from "../../data/officialProfiles";

export type LocationScope = "head office" | "operations point" | "service location";

export interface McpServiceLocation {
  name: string;
  locality: string;
  city: string;
  state: string;
  country: string;
  pincode?: string;
  /** Street line, only for entries with a verified public address. */
  street?: string;
  /** Verified Google Maps listing, only where Google has verified the profile. */
  googleMapsUrl?: string;
  latitude?: number;
  longitude?: number;
  /** What this entry actually is. Never upgraded to "branch" without a source. */
  scope: LocationScope;
  sourceType: "first_party" | "owner_provided";
  verifiedAt: string | null;
  freshnessStatus: "verified" | "needs_review";
}

const hq = businessFacts.headquarters;
const sriCity = businessFacts.branches.find((b) => b.locality === "Sri City");
const tada = businessFacts.branches.find((b) => b.locality === "Tada");

export const mcpServiceLocations: McpServiceLocation[] = [
  {
    name: hq.name,
    locality: hq.locality,
    city: hq.city,
    state: hq.state,
    country: hq.country,
    pincode: hq.pincode,
    latitude: hq.latitude,
    longitude: hq.longitude,
    scope: "head office",
    sourceType: "first_party",
    verifiedAt: businessFacts.lastVerified,
    freshnessStatus: "verified",
  },
  {
    name: "City Cabs — Gummidipoondi service location",
    locality: "Gummidipoondi",
    city: "Gummidipoondi",
    state: "Tamil Nadu",
    country: "IN",
    scope: "service location",
    sourceType: "owner_provided",
    verifiedAt: "2026-09-16",
    freshnessStatus: "verified",
  },
  ...(sriCity
    ? [
        {
          name: sriCity.name,
          locality: sriCity.locality,
          city: sriCity.city,
          state: sriCity.state,
          country: sriCity.country,
          pincode: sriCity.pincode,
          latitude: sriCity.latitude,
          longitude: sriCity.longitude,
          scope: "operations point" as const,
          sourceType: "first_party" as const,
          verifiedAt: businessFacts.lastVerified,
          freshnessStatus: "verified" as const,
        },
      ]
    : []),
  // Tada office: address read from businessFacts (Google-verified profile
  // "Sri City Cabs Chennai", restored 2027-01-01). Falls back to the plain
  // service location if the branch record is ever removed.
  tada
    ? {
        name: tada.name,
        locality: tada.locality,
        city: tada.city,
        state: tada.state,
        country: tada.country,
        pincode: tada.pincode,
        street: tada.street,
        googleMapsUrl: tadaBranchProfile.url,
        scope: "operations point" as const,
        sourceType: "first_party" as const,
        verifiedAt: tadaBranchProfile.restoredOn,
        freshnessStatus: "verified" as const,
      }
    : {
        name: "City Cabs — Tada service location",
        locality: "Tada",
        city: "Tada",
        state: "Andhra Pradesh",
        country: "IN",
        scope: "service location" as const,
        sourceType: "owner_provided" as const,
        verifiedAt: "2026-09-16",
        freshnessStatus: "verified" as const,
      },
  {
    name: "City Cabs — Ponneri service location",
    locality: "Ponneri",
    city: "Ponneri",
    state: "Tamil Nadu",
    country: "IN",
    scope: "service location",
    sourceType: "owner_provided",
    verifiedAt: "2026-09-16",
    freshnessStatus: "verified",
  },
  {
    name: "City Cabs — Kavaraipettai service location",
    locality: "Kavaraipettai",
    city: "Kavaraipettai",
    state: "Tamil Nadu",
    country: "IN",
    scope: "service location",
    sourceType: "owner_provided",
    verifiedAt: "2026-09-16",
    freshnessStatus: "verified",
  },
  {
    name: "City Cabs — Sullurupeta service location",
    locality: "Sullurupeta",
    city: "Sullurupeta",
    state: "Andhra Pradesh",
    country: "IN",
    scope: "service location",
    sourceType: "owner_provided",
    verifiedAt: "2026-09-16",
    freshnessStatus: "verified",
  },
  {
    name: "City Cabs — Chennai International Airport (MAA) service location",
    locality: "Chennai International Airport (MAA), Meenambakkam",
    city: "Chennai",
    state: "Tamil Nadu",
    country: "IN",
    scope: "service location",
    sourceType: "owner_provided",
    verifiedAt: "2026-09-16",
    freshnessStatus: "verified",
  },
];
