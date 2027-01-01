/**
 * Business Facts Registry — Phase 3 Authority Engineering.
 *
 * SINGLE source of truth for business identity, contact, verification,
 * coverage, fleet, payment, and social profile facts. All UI components,
 * schema emitters, MCP tools and audits MUST import from this module
 * instead of duplicating string literals inline.
 *
 * Guardrails
 * ----------
 * - Every value here must be verifiable against a public record, an
 *   official document, or the founder's own written confirmation.
 * - Empty / absent > invented. Do NOT fabricate awards, memberships,
 *   media mentions, corporate-client logos or ratings.
 * - When you update a value, also bump `lastVerified` and add a matching
 *   entry in `src/data/contentFreshness.ts` under id "data:businessFacts".
 */

export interface BranchLocation {
  name: string;
  street: string;
  locality: string;
  city: string;
  state: string;
  pincode: string;
  country: string; // ISO-3166-1 alpha-2
  latitude?: number;
  longitude?: number;
  role: "hq" | "branch" | "desk";
}

export interface BusinessFacts {
  legalName: string;
  brandName: string;
  founded: number;
  founderName: string;
  founderRole: string;
  headquarters: BranchLocation;
  branches: BranchLocation[];
  phone: string;          // E.164 with spaces for display
  phoneE164: string;      // strict E.164 for tel: + schema
  whatsapp: string;       // display
  whatsappE164: string;
  email: string;
  website: string;        // canonical https, non-www
  /** Registration numbers — only include when a real, verifiable value exists. */
  gstin?: string;
  aitpNumber?: string;
  rtoRegistration?: string;
  msmeUdyam?: string;
  /** Coverage — high-level tags; page-level coverage lives in localityKnowledge/districtKnowledge. */
  serviceAreas: string[];
  primaryStates: string[];
  fleetTypes: string[];
  paymentMethods: string[];
  languages: string[];
  /** Human-readable service and support hours. */
  hoursOfOperation: string;
  /** Structured hours for schema. */
  openingHoursSpec: Array<{ dayOfWeek: string[]; opens: string; closes: string }>;
  /** Official / verified external profiles. Also drives Organization.sameAs. */
  sameAs: string[];
  /** ISO date (YYYY-MM-DD) of the last time these facts were verified end-to-end. */
  lastVerified: string;
}

const FOUNDED = 2015;

const HQ: BranchLocation = {
  name: "City Cabs Chennai — Anna Nagar HQ",
  street: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
  locality: "Anna Nagar West",
  city: "Chennai",
  state: "Tamil Nadu",
  pincode: "600101",
  country: "IN",
  latitude: 13.0850,
  longitude: 80.2101,
  role: "hq",
};

export const businessFacts: BusinessFacts = {
  legalName: "City Cabs Chennai",
  brandName: "City Cabs Chennai",
  founded: FOUNDED,
  founderName: "Reddyvaari Suresh Ganapathy Reddy",
  founderRole: "Founder & CEO",
  headquarters: HQ,
  branches: [
    HQ,
    {
      name: "City Cabs — Sri City operations",
      street: "Sri City Business Park",
      locality: "Sri City",
      city: "Tada",
      state: "Andhra Pradesh",
      pincode: "517646",
      country: "IN",
      latitude: 13.5527,
      longitude: 80.0254,
      role: "branch",
    },
    {
      // Owner-confirmed 2026-11-18. Google Business Profile ID 3463458400377692837.
      name: "City Cabs — Gummidipoondi Branch",
      street: "KAT Complex, 221, GNT Rd",
      locality: "Gummidipoondi",
      city: "Gummidipoondi",
      state: "Tamil Nadu",
      pincode: "601201",
      country: "IN",
      role: "branch",
    },
    {
      // Owner-confirmed 2027-01-01: Google restored the profile after appeal.
      // Google Business Profile ID 18227082280845206455; Maps CID 11540161458018956187.
      // Street/city together reproduce the live GBP address exactly.
      name: "Sri City Cabs Chennai",
      street: "Shop No 1, NH16, near ILARA Hotels & Spa, Tada",
      locality: "Tada",
      city: "Sri City",
      state: "Andhra Pradesh",
      pincode: "524401",
      country: "IN",
      role: "branch",
    },
  ],
  phone: "+91 84282 97982",
  phoneE164: "+918428297982",
  whatsapp: "+91 84282 97982",
  whatsappE164: "+918428297982",
  email: "booking@cabschennai.in",
  website: "https://cabschennai.in",
  // gstin / aitpNumber / rtoRegistration / msmeUdyam intentionally omitted
  // until we can publish a real, verifiable number. eeatFacts.commercialPermits
  // describes the categories in prose without exposing a partial GSTIN.
  serviceAreas: [
    "Chennai (all zones)",
    "Chennai Airport (MAA)",
    "Sri City",
    "Sullurupeta",
    "Tirupati",
    "Nellore",
    "Pondicherry",
    "Vellore",
    "Bangalore",
    "Coimbatore",
    "Madurai",
    "Trichy",
    "Kanyakumari",
  ],
  // Operating regions only. Kerala is deliberately absent: City Cabs provides
  // drop-off service INTO Kerala from Tamil Nadu / Andhra Pradesh / Karnataka,
  // but no Kerala-origin and no Kerala-local service. That relationship lives in
  // src/data/regionalAuthority.ts#destinationScopes (DROP_OFF_ONLY), which is the
  // authoritative coverage layer. Owner decision, 2026-08-23.
  primaryStates: ["Tamil Nadu", "Andhra Pradesh", "Karnataka", "Puducherry"],
  fleetTypes: [
    "Sedan / passenger car (Swift Dzire, Aura, Amaze, Sunny, Zest, Tigor, Urban Cruiser Taisor, Fronx, Ciaz, Glanza, Baleno, Etios)",
    "SUV / MPV (Innova, Xylo, Lodgy, Carens, Ertiga, Rumion, Marazzo)",
    "Toyota Innova Crysta (6+1 standard; 7+1 subject to availability)",
    "Tempo Traveller 12+1 (18+1, 21+1 and 24+1 on demand)",
    "Premium / Luxury (Toyota Innova Crysta, Kia Carnival, Toyota Urban Cruiser Hyryder, Toyota Innova Hycross, Toyota Fortuner, Toyota Vellfire)",
  ],
  paymentMethods: ["UPI", "Card", "Net Banking", "Cash", "Corporate Invoice", "Advance Bank Transfer"],
  languages: ["English", "Tamil", "Telugu", "Hindi"],
  hoursOfOperation: "24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.",
  openingHoursSpec: [
    {
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "05:00",
      closes: "22:00",
    },
  ],
  sameAs: [
    "https://www.facebook.com/www.citytaxi.co.in/",
    "https://x.com/AirportTaxi_Cab",
    "https://www.instagram.com/citycabsoutstation/",
    "https://www.linkedin.com/in/city-taxi-461053227/",
    "https://www.youtube.com/@taxitrends",
    "https://maps.google.com/?cid=15051048667743216335",
    "https://www.citytaxi.co.in",
  ],
  lastVerified: "2026-10-04",
};

/** Convenience: years in business as of today. Recomputed on each import. */
export const yearsInBusiness = (): number =>
  new Date().getFullYear() - businessFacts.founded;
