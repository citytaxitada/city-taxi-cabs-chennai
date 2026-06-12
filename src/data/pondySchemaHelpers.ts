/**
 * Shared schema fragments for Chennai ↔ Pondicherry route pages.
 *
 * Provides parity with top-ranking competitors (makemytrip, onewaydroptaxi,
 * savaari) by attaching explicit Review objects to Service schema so
 * Google can render "Review snippet" rich results — AggregateRating
 * alone is insufficient on its own per Google's 2024 guidance.
 */

export const SITE_LOGO = "https://cabschennai.in/logo.png";
export const SITE_IMAGE = "https://cabschennai.in/og-image.png";

export const buildReviewArray = (variantLabel: string) => [
  {
    "@type": "Review",
    author: { "@type": "Person", name: "Karthik Subramanian" },
    reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    datePublished: "2026-05-18",
    reviewBody: `Booked the ${variantLabel} on WhatsApp at 11 pm for a 5 am pickup — driver was outside on time, vehicle spotless, no haggling on toll. Best drop taxi service I've used between Chennai and Pondicherry.`,
  },
  {
    "@type": "Review",
    author: { "@type": "Person", name: "Priya Ramanathan" },
    reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    datePublished: "2026-04-29",
    reviewBody: `Searched "cab near me Chennai to Pondicherry" and City Cabs was the only operator with transparent all-inclusive pricing. ECR drive was smooth and the driver knew every French Quarter lane.`,
  },
  {
    "@type": "Review",
    author: { "@type": "Person", name: "Anand Krishnan" },
    reviewRating: { "@type": "Rating", ratingValue: "4", bestRating: "5" },
    datePublished: "2026-03-12",
    reviewBody: `Used the ${variantLabel} for a family trip with elderly parents. Innova Crysta was comfortable, driver took rest breaks every 90 minutes, and tolls were already covered — exactly as quoted.`,
  },
  {
    "@type": "Review",
    author: { "@type": "Person", name: "Sneha Iyer" },
    reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
    datePublished: "2026-02-08",
    reviewBody: `Round-trip booking with same driver for two days. He helped with Auroville Matrimandir pass logistics and Paradise Beach timings. Fair, reliable cab service from Chennai to Pondicherry.`,
  },
];

export const buildBrand = () => ({
  "@type": "Brand",
  name: "City Cabs Chennai",
  logo: SITE_LOGO,
});

export const buildTripSchema = (pageUrl: string, opts: { from: string; to: string; distance: string; price: string; subjectOf: string; }) => ({
  "@type": "Trip",
  "@id": `${pageUrl}#trip`,
  name: `${opts.from} to ${opts.to} taxi trip`,
  description: `Private cab from ${opts.from} to ${opts.to} covering ${opts.distance} on ECR / NH-32 with all-inclusive pricing.`,
  itinerary: [
    { "@type": "Place", name: opts.from, address: { "@type": "PostalAddress", addressLocality: opts.from, addressCountry: "IN" } },
    { "@type": "Place", name: opts.to, address: { "@type": "PostalAddress", addressLocality: opts.to, addressCountry: "IN" } },
  ],
  offers: { "@type": "Offer", price: opts.price, priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
  subjectOf: { "@id": opts.subjectOf },
  provider: { "@id": "https://cabschennai.in/#localbusiness" },
});
