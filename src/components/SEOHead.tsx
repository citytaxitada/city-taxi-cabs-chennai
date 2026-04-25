import { Helmet } from "react-helmet";
import { siteConfig } from "@/config/seoConfig";
import { HREFLANG_LOCALES, buildHreflangUrl } from "@/config/hreflangLocales";

interface SEOHeadProps {
  path: string; // e.g., "/" or "/about" or "/services"
  dateModified?: string; // ISO date string for freshness signals
  noIndex?: boolean; // when true, emit robots noindex,follow (for thin/draft pages)
}

const SEOHead = ({ path, dateModified, noIndex = false }: SEOHeadProps) => {
  const fullUrl = buildHreflangUrl(siteConfig.siteUrl, path);
  const currentDate = dateModified || new Date().toISOString().split('T')[0];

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
    </Helmet>
  );
};

export default SEOHead;
