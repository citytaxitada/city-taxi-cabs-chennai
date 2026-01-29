import { Helmet } from "react-helmet";
import { siteConfig } from "@/config/seoConfig";

interface SEOHeadProps {
  path: string; // e.g., "/" or "/about" or "/services"
  dateModified?: string; // ISO date string for freshness signals
}

const SEOHead = ({ path, dateModified }: SEOHeadProps) => {
  const baseUrl = siteConfig.siteUrl;
  const fullUrl = `${baseUrl}${path === "/" ? "" : path}`;
  const currentDate = dateModified || new Date().toISOString().split('T')[0];

  return (
    <Helmet>
      {/* Self-referencing canonical URL for SEO */}
      <link rel="canonical" href={fullUrl} />
      
      {/* Freshness signals for search engines */}
      <meta name="date" content={currentDate} />
      <meta name="last-modified" content={currentDate} />
      <meta property="article:modified_time" content={`${currentDate}T00:00:00+05:30`} />
      
      {/* Geo-targeting meta tags for local SEO (GEO) */}
      <meta name="geo.region" content={siteConfig.geo.region} />
      <meta name="geo.placename" content={siteConfig.geo.placename} />
      <meta name="geo.position" content={siteConfig.geo.position} />
      <meta name="ICBM" content={siteConfig.geo.ICBM} />
      
      {/* Comprehensive hreflang tags for global airport travelers */}
      {/* Primary India audience */}
      <link rel="alternate" hrefLang="en-IN" href={fullUrl} />
      
      {/* Major English-speaking countries with significant NRI population */}
      <link rel="alternate" hrefLang="en-US" href={fullUrl} />
      <link rel="alternate" hrefLang="en-GB" href={fullUrl} />
      <link rel="alternate" hrefLang="en-AU" href={fullUrl} />
      <link rel="alternate" hrefLang="en-CA" href={fullUrl} />
      
      {/* Gulf countries - major NRI destinations */}
      <link rel="alternate" hrefLang="en-AE" href={fullUrl} />
      <link rel="alternate" hrefLang="en-SG" href={fullUrl} />
      <link rel="alternate" hrefLang="en-MY" href={fullUrl} />
      <link rel="alternate" hrefLang="en-QA" href={fullUrl} />
      <link rel="alternate" hrefLang="en-KW" href={fullUrl} />
      <link rel="alternate" hrefLang="en-BH" href={fullUrl} />
      <link rel="alternate" hrefLang="en-OM" href={fullUrl} />
      <link rel="alternate" hrefLang="en-SA" href={fullUrl} />
      
      {/* European countries with NRI travelers */}
      <link rel="alternate" hrefLang="en-DE" href={fullUrl} />
      <link rel="alternate" hrefLang="en-FR" href={fullUrl} />
      <link rel="alternate" hrefLang="en-NL" href={fullUrl} />
      
      {/* Tamil language for native speakers */}
      <link rel="alternate" hrefLang="ta" href={fullUrl} />
      <link rel="alternate" hrefLang="ta-IN" href={fullUrl} />
      <link rel="alternate" hrefLang="ta-SG" href={fullUrl} />
      <link rel="alternate" hrefLang="ta-MY" href={fullUrl} />
      <link rel="alternate" hrefLang="ta-LK" href={fullUrl} />
      
      {/* Generic English fallback */}
      <link rel="alternate" hrefLang="en" href={fullUrl} />
      
      {/* Default fallback for unmatched languages */}
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />
    </Helmet>
  );
};

export default SEOHead;
