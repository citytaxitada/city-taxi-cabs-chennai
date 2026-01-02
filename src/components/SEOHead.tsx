import { Helmet } from "react-helmet";

interface SEOHeadProps {
  path: string; // e.g., "/" or "/about" or "/services"
}

const SEOHead = ({ path }: SEOHeadProps) => {
  const baseUrl = "https://cabschennai.in";
  const fullUrl = `${baseUrl}${path === "/" ? "" : path}`;

  return (
    <Helmet>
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
