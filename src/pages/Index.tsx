import { Helmet } from "react-helmet";
import { lazy, Suspense, useMemo } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import SEOHead from "@/components/SEOHead";
import { siteConfig, pageSEO } from "@/config/seoConfig";
// Eagerly imported so the 15 TN district hub links exist in the homepage
// HTML on first byte (Googlebot link-graph signal). Was lazy before; that
// hid every hub from the in-admin link-graph scanner and Googlebot's first
// pass alike. ~2KB gzip, no perf impact.
import TamilNaduDistrictHubs from "@/components/TamilNaduDistrictHubs";

// Lazy load below-fold + non-critical components for better Speed Index / TBT
const PageStickyNav = lazy(() => import("@/components/PageStickyNav"));
const Services = lazy(() => import("@/components/Services"));
const ServiceCoverage = lazy(() => import("@/components/ServiceCoverage"));
const PopularRoutes = lazy(() => import("@/components/PopularRoutes"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Footer = lazy(() => import("@/components/Footer"));

// Null fallback — sections pop in on hydration without an extra shimmer
// paint pass. Lifts TBT/Speed Index.
const SectionLoader = () => null;




const Index = () => {
  // Memoize current date so useMemo below stays stable across renders
  const currentDate = useMemo(() => new Date().toISOString().split('T')[0], []);


  const schemaGraph = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      // WebSite schema — SearchAction removed; /routes has no ?search endpoint
      // and Google was generating junk /routes?search={search_term_string} crawl URLs
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "description": "Chennai's most trusted outstation taxi and cab booking service",
        "publisher": { "@id": "https://cabschennai.in/#organization" },
        "inLanguage": "en-IN",
        "dateModified": currentDate
      },
      // Organization schema
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://cabschennai.in/#logo",
          "url": "https://cabschennai.in/city-cabs-logo-new.webp",
          "width": "250",
          "height": "250",
          "caption": "City Cabs Chennai Logo"
        },
        "image": { "@id": "https://cabschennai.in/#logo" },
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "+91-8428297982",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": ["en", "ta", "te", "hi"]
          },
          {
            "@type": "ContactPoint",
            "telephone": "+91-8428297982",
            "contactType": "reservations",
            "areaServed": "IN"
          }
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends",
          "https://maps.google.com/?cid=15051048667743216335"
        ],
        "foundingDate": "2015",
        "slogan": "Chennai's Most Trusted Outstation Cab Service"
      },
      // LocalBusiness identity (with aggregateRating + reviews) lives in index.html
      // as a single sitewide source of truth. Page-level schemas reference it via
      // @id="https://cabschennai.in/#localbusiness".
      // TaxiService schema
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/#taxiservice",
        "name": "City Cabs Chennai - Outstation Taxi Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "serviceType": "Taxi Service",
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Bangalore" },
          { "@type": "City", "name": "Tirupati" },
          { "@type": "State", "name": "Tamil Nadu" },
          { "@type": "State", "name": "Karnataka" },
          { "@type": "State", "name": "Andhra Pradesh" }
        ],
        "hoursAvailable": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      },
      // OfferCatalog with detailed pricing
      {
        "@type": "OfferCatalog",
        "@id": "https://cabschennai.in/#offercatalog",
        "name": "Cab Service Packages",
        "numberOfItems": 4,
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "One-Way Outstation Cab",
              "description": "Affordable one-way taxi from Chennai to any destination"
            },
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": "14",
              "priceCurrency": "INR",
              "unitText": "per kilometer",
              "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KMT" }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Airport Transfer",
              "description": "Chennai International Airport pickup and drop service"
            },
            "price": "600",
            "priceCurrency": "INR",
            "availability": "https://schema.org/InStock"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Full Day Local Package",
              "description": "8 hours/80km local Chennai package"
            },
            "price": "2200",
            "priceCurrency": "INR"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Round Trip Outstation",
              "description": "Multi-day tours with same vehicle and driver"
            },
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": "13",
              "priceCurrency": "INR",
              "unitText": "per kilometer"
            }
          }
        ]
      },
      // Standalone Service nodes (AEO/GEO surface area for AI search engines —
      // Perplexity, ChatGPT Search, Gemini, Claude) — each marquee service gets
      // its own @id so it can be cited individually. Mirrors OfferCatalog above
      // but exposes Service.@type at the top level of the graph.
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/#service-oneway",
        "name": "Chennai Outstation One-Way Drop Taxi",
        "serviceType": "Drop Taxi",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Bangalore" },
          { "@type": "City", "name": "Tirupati" },
          { "@type": "City", "name": "Vellore" },
          { "@type": "City", "name": "Madurai" }
        ],
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "14",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "14",
            "priceCurrency": "INR",
            "unitText": "per kilometer"
          },
          "availability": "https://schema.org/InStock"
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/#service-roundtrip",
        "name": "Chennai Round Trip Outstation Cab",
        "serviceType": "Round Trip Taxi",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": [
          { "@type": "State", "name": "Tamil Nadu" },
          { "@type": "State", "name": "Karnataka" },
          { "@type": "State", "name": "Andhra Pradesh" },
          { "@type": "State", "name": "Kerala" }
        ],
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "13",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "13",
            "priceCurrency": "INR",
            "unitText": "per kilometer"
          },
          "availability": "https://schema.org/InStock"
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/#service-airport",
        "name": "Chennai International Airport Transfer",
        "serviceType": "Airport Transfer",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": { "@type": "City", "name": "Chennai" },
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "600",
          "availability": "https://schema.org/InStock"
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/#service-local",
        "name": "Chennai Local 8hr/80km Rental Package",
        "serviceType": "Local Hourly Rental",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": { "@type": "City", "name": "Chennai" },
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "2200",
          "availability": "https://schema.org/InStock"
        }
      },
      // Note: AggregateRating and Reviews are nested inside LocalBusiness above
      // WebPage schema with dynamic dateModified
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/#webpage",
        "url": "https://cabschennai.in/",
        "name": "City Cabs Chennai | Outstation Taxi Service | Transparent Pricing",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/#taxiservice" },
        "description": "Book Chennai outstation cabs with transparent pricing. Airport transfers from ₹800, one-way drops ₹15/km. 24/7 service, professional drivers.",
        "datePublished": "2023-01-01",
        "dateModified": currentDate,
        "inLanguage": "en-IN",
        // Speakable selectors — Google Assistant / voice surfaces and AI engines
        // (Perplexity, ChatGPT Search) read these as the canonical short-answer
        // chunks for the page. Targets the TLDR <aside class="speakable-answer">,
        // the H1, and each FAQ answer.
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": [".speakable-answer", "h1", ".faq-answer"]
        }
      },
      // BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" }
        ]
      },
      // GeoShape for service area — closed polygon (first coord = last coord)
      // bounding the Chennai → Nellore corridor that matches LocalBusiness.areaServed.
      {
        "@type": "GeoShape",
        "@id": "https://cabschennai.in/#servicearea",
        "name": "City Cabs Chennai service corridor",
        "description": "Chennai to Nellore service corridor covering Redhills, Ponneri, Gummidipoondi, Tada, Sri City, Sullurupeta and Gudur.",
        "polygon": "12.85,80.30 12.85,79.80 13.65,79.90 14.50,80.20 14.50,80.30 12.85,80.30"
      },
      // Note: FAQPage schema is defined in the FAQ component to avoid duplication
    ]
  }), [currentDate]);

  const seo = pageSEO.home;

  return (
    <>
      <SEOHead path="/" />
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords.join(", ")} />
        <meta name="revised" content={currentDate} />
        <meta name="author" content="City Cabs Chennai" />

        {/* Open Graph - matches unique title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteConfig.siteUrl}/`} />
        <meta property="og:image" content={`${siteConfig.siteUrl}${siteConfig.defaultImage}`} />
        <meta property="og:site_name" content={siteConfig.siteName} />

        {/* Twitter - matches unique title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content={`${siteConfig.siteUrl}${siteConfig.defaultImage}`} />
        {/* JSON-LD schema graph emitted synchronously so Googlebot sees it on first parse.
            (Previously deferred via requestIdleCallback for TBT — reverted because Google
            was missing structured data on low-priority crawls, hurting rich-results validation.) */}
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Sticky Navigation Bar — lazy-loaded (below LCP) */}
        <Suspense fallback={null}>
          <PageStickyNav
            breadcrumbs={[]}
            shareUrl={`${siteConfig.siteUrl}/`}
            shareTitle={seo.title}
            shareDescription={seo.description}
          />
        </Suspense>

        <main className="flex-1">
          <Hero />
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <Services />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <ServiceCoverage />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <AboutSection />
            </Suspense>
          </div>
          <div className="cv-auto-lg">
            <Suspense fallback={<SectionLoader />}>
              <PopularRoutes />
            </Suspense>
          </div>
          <div className="cv-auto-lg">
            <TamilNaduDistrictHubs />
          </div>
          <div className="cv-auto-lg">
            <Suspense fallback={<SectionLoader />}>
              <FAQ />
            </Suspense>
          </div>
        </main>
        <Suspense fallback={<div className="min-h-[600px] bg-muted" />}>
          <Footer />
        </Suspense>
      </div>

    </>
  );
};

export default Index;