/**
 * GBP-aligned LocalBusiness schema builder.
 *
 * Emits a LocalBusiness (TaxiService) node whose NAP, geo, hours,
 * category, hasMap CID and sameAs exactly match the Google Business
 * Profile so Google's Knowledge Graph, AI Overviews and Search Console
 * can reconcile the same entity across every airport-transfer page.
 *
 * Source of truth: businessFacts. Ratings are intentionally excluded —
 * see src/config/ratingConfig.ts. Do NOT inline literals in pages —
 * always call buildGbpLocalBusiness().
 */

import { businessFacts } from "@/data/businessFacts";


/** GBP CID → maps.google.com deep link used as `hasMap` + `sameAs`. */
export const GBP_CID_URL = "https://maps.google.com/?cid=15051048667743216335";

/** Owner-supplied 2027-01-01: direct "write a review" link for the main City Cabs Chennai listing (same CID). */
export const GBP_REVIEW_URL = "https://g.page/r/Cc9i8_kEEeDQEAE/review";

export interface GbpBusinessOptions {
  /** Schema @id (page-scoped). Defaults to the sitewide LocalBusiness id. */
  id?: string;
  /** Extra areaServed nodes (e.g. Airport, City) to merge with defaults. */
  areaServed?: object[];
  /** Additional @type entries (defaults include LocalBusiness + TaxiService). */
  additionalTypes?: string[];
}

/**
 * Build a GBP-synced LocalBusiness / TaxiService node.
 * Includes: NAP, geo, openingHoursSpecification, priceRange, image,
 * hasMap (GBP CID), sameAs (with CID), areaServed.
 */
export function buildGbpLocalBusiness(opts: GbpBusinessOptions = {}) {
  const hq = businessFacts.headquarters;
  const sameAs = Array.from(new Set([...businessFacts.sameAs, GBP_CID_URL]));

  return {
    "@type": ["LocalBusiness", "TaxiService", ...(opts.additionalTypes ?? [])],
    "@id": opts.id ?? "https://cabschennai.in/#localbusiness",
    name: businessFacts.legalName,
    image: "https://cabschennai.in/city-cabs-logo-new.webp",
    logo: "https://cabschennai.in/city-cabs-logo-new.webp",
    url: businessFacts.website,
    telephone: businessFacts.phoneE164,
    email: businessFacts.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: hq.street,
      addressLocality: hq.city,
      addressRegion: hq.state,
      postalCode: hq.pincode,
      addressCountry: hq.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hq.latitude,
      longitude: hq.longitude,
    },
    hasMap: GBP_CID_URL,
    openingHoursSpecification: businessFacts.openingHoursSpec.map((s) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: s.dayOfWeek,
      opens: s.opens,
      closes: s.closes,
    })),
    areaServed: [
      { "@type": "City", name: "Chennai" },
      {
        "@type": "Airport",
        name: "Chennai International Airport",
        iataCode: "MAA",
      },
      { "@type": "State", name: "Tamil Nadu" },
      ...(opts.areaServed ?? []),
    ],
    knowsLanguage: businessFacts.languages,
    paymentAccepted: businessFacts.paymentMethods.join(", "),
    currenciesAccepted: "INR",
    sameAs,
    // No aggregateRating: the 4.8 / 76 rating lives on the Google Business
    // Profile (third-party), so it is shown as visible copy only and must
    // not be emitted as self-serving review markup.
  };
}
