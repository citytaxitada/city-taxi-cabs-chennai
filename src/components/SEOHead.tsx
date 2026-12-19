import { Helmet } from "react-helmet";
import { siteConfig, companyNAP } from "@/config/seoConfig";
import { HREFLANG_LOCALES, buildHreflangUrl } from "@/config/hreflangLocales";
import { serializeGraph } from "@/lib/schemaSerializer";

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
  // Only emit freshness meta when a page supplies a genuine content date.
  // article:modified_time is emitted by editorial pages (BlogArticle) only.
  const currentDate = dateModified;

  // Per-route booking-intent schema (ReserveAction → TaxiReservation).
  // Schema.org-valid shape: TaxiReservation uses pickupLocation /
  // dropoffLocation directly. `Trip.departureLocation` is NOT a valid
  // property and triggers validator errors — do not reintroduce it.
  const taxiReservation: Record<string, unknown> = {
    "@type": "TaxiReservation",
    "reservationStatus": "https://schema.org/ReservationPending",
    "provider": { "@id": "https://cabschennai.in/#localbusiness" },
    "reservationFor": { "@id": "https://cabschennai.in/#localbusiness" },
    "pickupLocation": {
      "@type": "Place",
      "name": originCity || "Chennai",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": originCity || "Chennai",
        "addressRegion": "Tamil Nadu",
        "addressCountry": "IN",
      },
    },
  };
  if (destination) {
    taxiReservation.dropoffLocation = {
      "@type": "Place",
      "name": destination,
      "address": {
        "@type": "PostalAddress",
        "addressLocality": destination,
        "addressCountry": "IN",
      },
    };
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
    "result": taxiReservation,
  };

  // Route pages only: a WhatsApp enquiry pre-filled with this page's trip.
  // The homepage action lives in index.html; no fare is stated here.
  const whatsappAction = destination
    ? {
        "@context": "https://schema.org",
        "@type": "CommunicateAction",
        "name": `Ask about a ${originCity || "Chennai"} to ${destination} cab on WhatsApp`,
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": `https://wa.me/${companyNAP.telephone.replace(/\D/g, "")}?text=${encodeURIComponent(
            `Hi City Cabs, I need a cab from ${originCity || "Chennai"} to ${destination}.`,
          )}`,
          "actionPlatform": [
            "https://schema.org/DesktopWebPlatform",
            "https://schema.org/MobileWebPlatform",
          ],
        },
      }
    : null;


  return (
    <Helmet>
      {/* Self-referencing canonical URL for SEO */}
      <link rel="canonical" href={fullUrl} />

      {/* Robots directive - noindex thin/draft pages so they don't dilute crawl budget */}
      {noIndex && <meta name="robots" content="noindex,follow" />}
      
      {/* Freshness signals for search engines */}
      {currentDate && <meta name="date" content={currentDate} />}
      {currentDate && <meta name="last-modified" content={currentDate} />}
      
      {/* Geo-targeting meta tags for local SEO (GEO) */}
      <meta name="geo.region" content={siteConfig.geo.region} />
      <meta name="geo.placename" content={siteConfig.geo.placename} />
      <meta name="geo.position" content={siteConfig.geo.position} />
      <meta name="ICBM" content={siteConfig.geo.ICBM} />
      
      {/* Hreflang — the site ships a single English version, so only a
          self-referencing en-IN plus x-default are emitted. Advertising the
          same URL under 8 locales makes every alternate a duplicate href
          (flagged by validators) without adding targeting value. Locale
          breadth is still expressed via og:locale:alternate below. */}
      <link rel="alternate" hrefLang="en-IN" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />
      
      {/* Open Graph locale — primary + alternates for international audiences */}
      <meta property="og:locale" content="en_IN" />
      {HREFLANG_LOCALES
        .filter((l) => l.hrefLang !== "x-default" && l.ogLocale !== "en_IN")
        .map((l) => (
          <meta key={l.ogLocale} property="og:locale:alternate" content={l.ogLocale} />
        ))}



      {/* Per-route booking-intent schema. Unique per URL when destination is set. */}
      <script type="application/ld+json">{serializeGraph(reserveAction)}</script>
      {whatsappAction && <script type="application/ld+json">{serializeGraph(whatsappAction)}</script>}
    </Helmet>
  );
};

export default SEOHead;
