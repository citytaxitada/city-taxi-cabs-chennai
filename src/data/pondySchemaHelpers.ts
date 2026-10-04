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

// Reviews/AggregateRating live ONLY on the sitewide LocalBusiness graph in
// index.html (Google's review-snippet allow-list does not include TaxiService
// / Trip parents, which previously caused "invalid parent_node" + "multiple
// aggregate ratings" errors in GSC). Helper kept as a no-op so any straggling
// import still type-checks.
export const buildReviewArray = (_variantLabel: string): undefined => undefined;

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
