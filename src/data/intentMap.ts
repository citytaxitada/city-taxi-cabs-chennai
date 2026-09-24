/**
 * Intent Map — Phase 1 SEO/AEO v3 (Section B).
 *
 * Declares the canonical search intent + Schema.org service type for every
 * money page. Consumed by:
 *   - vite-plugin-prerender.mjs (to enforce per-intent meta + Service JSON-LD)
 *   - scripts/audit-intent-matrix.mjs (to catch drift)
 *   - page components that want to render an intent-tagged H1 / opening line
 *
 * Adding a new money page = one entry here. Do NOT duplicate intent across
 * two pages — the audit will flag it as drift.
 */

export type SearchIntent =
  | "Transactional"
  | "Commercial"
  | "Commercial Investigation"
  | "Informational"
  | "Local-Informational"
  | "Transactional+Informational";

export interface IntentEntry {
  /** Route path, no trailing slash. */
  path: string;
  intent: SearchIntent;
  /** Schema.org Service.serviceType — must be unique across money pages. */
  serviceType: string;
  /** Short opening-line description (≤ 160 chars, used as fallback for meta). */
  uniqueOpening: string;
  /** Primary query the page must answer. */
  primaryQuery: string;
  /** Distinct H1 hint (audits enforce uniqueness). */
  h1Hint: string;
}

export const intentMap: IntentEntry[] = [
  {
    path: "/airport-transfers",
    intent: "Transactional",
    serviceType: "AirportTransportationService",
    uniqueOpening:
      "Flight-tracked Chennai Airport (MAA) pickup and drop with 30 minutes of complimentary waiting for domestic arrivals and 60 minutes for international arrivals and fixed slab fares from ₹800.",
    primaryQuery: "chennai airport taxi",
    h1Hint: "Chennai Airport Taxi — MAA Pickup & Drop",
  },
  {
    path: "/corporate-cab-chennai",
    intent: "Commercial",
    serviceType: "CorporateEmployeeTransport",
    uniqueOpening:
      "GST-invoiced monthly corporate cab service for Chennai employee transport, ETS contracts and IT park pickups.",
    primaryQuery: "corporate cab chennai",
    h1Hint: "Corporate Cab Service Chennai — Monthly ETS & GST Invoicing",
  },
  {
    path: "/one-way-cab-chennai",
    intent: "Transactional",
    serviceType: "IntercityOneWayTaxi",
    uniqueOpening:
      "No return-fare one-way drop taxi from Chennai to Tamil Nadu and South India — pay only for the kilometres you travel.",
    primaryQuery: "one way taxi chennai",
    h1Hint: "One Way Cab Service from Chennai — No Return Fare Drop",
  },
  {
    path: "/luxury-car-rental-chennai",
    intent: "Transactional",
    serviceType: "PremiumChauffeurService",
    uniqueOpening:
      "Chauffeur-driven luxury sedans and SUVs — Mercedes, BMW, Innova Crysta, Toyota Camry — for Chennai weddings, VIP transfers and corporate roadshows.",
    primaryQuery: "luxury car rental chennai",
    h1Hint: "Luxury Car Rental Chennai — Chauffeur-Driven Premium Fleet",
  },
  {
    path: "/wedding-car-hire-chennai",
    intent: "Transactional",
    serviceType: "WeddingTransportation",
    uniqueOpening:
      "Decorated wedding cars and bridal SUV/Sedan packages across Chennai with floral garlands, ribbons and uniformed chauffeurs.",
    primaryQuery: "wedding car hire chennai",
    h1Hint: "Wedding Car Hire Chennai — Bridal Cars & Baraat SUVs",
  },
  {
    path: "/tariff",
    intent: "Commercial Investigation",
    serviceType: "TaxiTariffSchedule",
    uniqueOpening:
      "Transparent slab pricing for outstation, airport and local rentals — no surge, no hidden charges, GST inclusive.",
    primaryQuery: "chennai taxi fare per km",
    h1Hint: "Chennai Taxi Tariff — Per-Km Rates, Slabs & Driver Bata",
  },
  {
    path: "/travel-guide",
    intent: "Informational",
    serviceType: "TravelGuide",
    uniqueOpening:
      "Route-by-route travel guides for South India — distances, drive times, fuel stops, temple timings and best departure windows.",
    primaryQuery: "chennai travel guide",
    h1Hint: "Chennai Travel Guides — Route Planning & Highway Information",
  },
  {
    path: "/faq",
    intent: "Informational",
    serviceType: "FAQPage",
    uniqueOpening:
      "Answers to common questions about Chennai outstation cabs, fare slabs, driver bata, night charges, cancellation and GST invoicing.",
    primaryQuery: "chennai cab faq",
    h1Hint: "Frequently Asked Questions — Chennai Cab Booking",
  },
  {
    path: "/blog",
    intent: "Informational",
    serviceType: "Blog",
    uniqueOpening:
      "Travel stories, route advisories and seasonal tips for Chennai-origin road trips across Tamil Nadu and Andhra Pradesh.",
    primaryQuery: "chennai travel blog",
    h1Hint: "City Cabs Chennai Blog — Travel Tips & Route Advisories",
  },
  {
    path: "/service-network",
    intent: "Informational",
    serviceType: "TaxiServiceNetworkHub",
    uniqueOpening:
      "Enterprise transportation knowledge hub covering 30+ Chennai localities, 23 Tamil Nadu districts, six regional airports, railway junctions and industrial, pilgrimage, medical & corporate corridors.",
    primaryQuery: "chennai cab service network",
    h1Hint: "Service Network — Cabs Chennai Transportation Coverage",
  },
];

const transactionalInformationalHybrid: SearchIntent = "Transactional+Informational";

/** Look up a money-page intent entry by path; returns undefined for dynamic routes. */
export function getIntent(path: string): IntentEntry | undefined {
  const clean = path.replace(/\/+$/, "") || "/";
  return intentMap.find((e) => e.path === clean);
}

/** Default intent for dynamic patterns (route, locality, district). */
export function inferIntent(path: string): SearchIntent {
  const known = getIntent(path);
  if (known) return known.intent;
  if (path.startsWith("/locality/") || path.startsWith("/tamil-nadu/") || path.startsWith("/tn/")) {
    return "Local-Informational";
  }
  if (path.startsWith("/chennai-to-") || path.startsWith("/routes/")) {
    return transactionalInformationalHybrid;
  }
  if (path.startsWith("/blog/") || path.startsWith("/travel-guide/")) {
    return "Informational";
  }
  return "Informational";
}
