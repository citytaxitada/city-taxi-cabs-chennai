import { Helmet } from "react-helmet";
import { siteConfig } from "@/config/seoConfig";
import { HREFLANG_LOCALES, buildHreflangUrl } from "@/config/hreflangLocales";

interface SEOHeadProps {
  path: string; // e.g., "/" or "/about" or "/services"
  dateModified?: string; // ISO date string for freshness signals
  noIndex?: boolean; // when true, emit robots noindex,follow (for thin/draft pages)
  /** Optional booking-intent origin (defaults to "Chennai"). */
  originCity?: string;
  /** Optional booking-intent destination — when set, enriches TaxiReservation.Trip with arrivalLocation. */
  destination?: string;
}

const SEOHead = ({ path, dateModified, noIndex = false, originCity, destination }: SEOHeadProps) => {
  const fullUrl = buildHreflangUrl(siteConfig.siteUrl, path);
  const currentDate = dateModified || new Date().toISOString().split('T')[0];

  // Per-route booking-intent schema (ReserveAction → TaxiReservation).
  // When destination is supplied (Route / TN Location pages), the Trip
  // gets a unique arrivalLocation so every URL emits a distinct booking
  // payload for Google / AI search reservation surfaces.
  const tripBlock: Record<string, unknown> = {
    "@type": "Trip",
    "departureLocation": {
      "@type": "Place",
      "name": originCity || "Chennai",
    },
  };
  if (destination) {
    tripBlock.arrivalLocation = { "@type": "Place", "name": destination };
    tripBlock.name = `${originCity || "Chennai"} to ${destination} Taxi Trip`;
  }

  const reserveAction = {
    "@context": "https://schema.org",
    "@type": "ReserveAction",
    "name": destination ? `Book ${originCity || "Chennai"} to ${destination} Cab` : "Book a Cab",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${fullUrl}#booking`,
      "actionPlatform": [
        "https://schema.org/DesktopWebPlatform",
        "https://schema.org/MobileWebPlatform",
        "https://schema.org/IOSPlatform",
        "https://schema.org/AndroidPlatform",
      ],
      "inLanguage": "en-IN",
    },
    "result": {
      "@type": "TaxiReservation",
      "reservationStatus": "https://schema.org/ReservationPending",
      "provider": { "@id": "https://cabschennai.in/#localbusiness" },
      "reservationFor": tripBlock,
    },
  };

  return (
    <Helmet>
      {/* Self-referencing canonical URL for SEO */}
      <link rel="canonical" href={fullUrl} />

      {/* Robots directive - noindex thin/draft pages so they don't dilute crawl budget */}
      {noIndex && <meta name="robots" content="noindex,follow" />}
      
      {/* Freshness signals for search engines */}
      <meta name="date" content={currentDate} />
      <meta name="last-modified" content={currentDate} />
      <meta property="article:modified_time" content={`${currentDate}T00:00:00+05:30`} />
      
      {/* Geo-targeting meta tags for local SEO (GEO) */}
      <meta name="geo.region" content={siteConfig.geo.region} />
      <meta name="geo.placename" content={siteConfig.geo.placename} />
      <meta name="geo.position" content={siteConfig.geo.position} />
      <meta name="ICBM" content={siteConfig.geo.ICBM} />
      
      {/* Comprehensive hreflang tags — sourced from shared registry */}
      {HREFLANG_LOCALES.map((locale) => (
        <link
          key={locale.hrefLang}
          rel="alternate"
          hrefLang={locale.hrefLang}
          href={fullUrl}
        />
      ))}
      
      {/* Open Graph locale */}
      <meta property="og:locale" content="en_IN" />

      {/* Per-route booking-intent schema. Unique per URL when destination is set. */}
      <script type="application/ld+json">{JSON.stringify(reserveAction)}</script>
    </Helmet>
  );
};

export default SEOHead;
