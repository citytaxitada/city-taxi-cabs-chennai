import { Helmet } from "react-helmet";

interface SEOHeadProps {
  path: string; // e.g., "/" or "/about" or "/services"
}

const SEOHead = ({ path }: SEOHeadProps) => {
  const baseUrl = "https://cabschennai.in";
  const fullUrl = `${baseUrl}${path === "/" ? "" : path}`;

  return (
    <Helmet>
      {/* hreflang tags for international SEO */}
      <link rel="alternate" hrefLang="en-IN" href={fullUrl} />
      <link rel="alternate" hrefLang="en" href={fullUrl} />
      <link rel="alternate" hrefLang="x-default" href={fullUrl} />
    </Helmet>
  );
};

export default SEOHead;
