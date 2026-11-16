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
import { serializeGraph } from "@/lib/schemaSerializer";

// Lazy load below-fold + non-critical components for better Speed Index / TBT
const PageStickyNav = lazy(() => import("@/components/PageStickyNav"));
const ProductTrustBar = lazy(() => import("@/components/home/ProductTrustBar"));
const ServicePromiseBlock = lazy(() => import("@/components/home/ServicePromiseBlock"));
const FixedFareAdvantage = lazy(() => import("@/components/home/FixedFareAdvantage"));
const BookingFlowStrip = lazy(() => import("@/components/home/BookingFlowStrip"));
const Services = lazy(() => import("@/components/Services"));
const ServiceCoverage = lazy(() => import("@/components/ServiceCoverage"));
const HomepageServiceOverview = lazy(() => import("@/components/home/HomepageServiceOverview"));
const GoogleReviewsBlock = lazy(() => import("@/components/home/GoogleReviewsBlock"));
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
        "description": "Outstation, airport and one-way taxi booking from Chennai",
        "publisher": { "@id": "https://cabschennai.in/#organization" },
        "inLanguage": "en-IN",
        "dateModified": currentDate
      },
      // --- JSON-LD de-duplication (Perf Recovery Plan v2, step 2) ---
      // Organization (#organization), LocalBusiness/TaxiService (#localbusiness),
      // Brand (#brand), and the nested OfferCatalog all live in the sitewide
      // JSON-LD block in index.html. Emitting them again here duplicated ~140
      // lines of JSON in the critical HTML payload of `/` and violated the
      // entity budget (Organization count must = 1). They are removed from
      // Index.tsx; the standalone #service-* nodes below still cite
      // {"@id":"https://cabschennai.in/#organization"} which resolves against
      // the sitewide graph.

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
          "price": "15",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "15",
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
          { "@type": "State", "name": "Puducherry" }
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
        "@id": "https://cabschennai.in/#service-airport",
        "name": "Chennai International Airport Transfer",
        "serviceType": "Airport Transfer",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": { "@type": "City", "name": "Chennai" },
        "offers": {
          "@type": "Offer",
          "priceCurrency": "INR",
          "price": "800",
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
          "price": "2300",
          "availability": "https://schema.org/InStock"
        }
      },
      // Note: AggregateRating and Reviews are nested inside LocalBusiness above
      // WebPage schema with dynamic dateModified
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/#webpage",
        "url": "https://cabschennai.in/",
        "name": pageSEO.home.title,
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/#localbusiness" },
        "description": pageSEO.home.description,
        "datePublished": "2023-01-01",
        "dateModified": currentDate,
        "inLanguage": "en-IN",
        // Speakable selector — only target the H1 which is statically
        // prerendered. The TLDR/FAQ blocks are lazy-loaded and fail
        // Google Rich Results' "No matches found" validator on first paint.
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": ["#home h1", "#ai-quick-facts"]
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
      // GeoShape (#servicearea) removed — declared in index.html sitewide graph.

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
        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Sticky Navigation Bar — lazy-loaded (below LCP). The fallback reserves
            its measured height (49px mobile / 51px >=768px); with a null fallback
            its late mount pushed the whole hero down and was the last remaining
            measured CLS source on the homepage. */}
        <Suspense fallback={<div className="h-[49px] md:h-[51px] border-b" aria-hidden="true" />}>
          <PageStickyNav
            breadcrumbs={[]}
            shareUrl={`${siteConfig.siteUrl}/`}
            shareTitle={seo.title}
            shareDescription={seo.description}
          />
        </Suspense>

        <main className="flex-1">
          <Hero />
          <Suspense fallback={<SectionLoader />}>
            <ProductTrustBar />
          </Suspense>
          <section id="ai-quick-facts" aria-labelledby="ai-quick-facts-title" className="container px-4 py-4">
            <div className="rounded-lg border border-border bg-muted/30 p-4">
              <h2 id="ai-quick-facts-title" className="text-lg font-semibold text-foreground mb-2">City Cabs Chennai — Key Booking &amp; Tariff Summary</h2>
              <ul className="grid gap-2 sm:grid-cols-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Services:</strong> Airport Transfers, Outstation One-Way &amp; Round Trips, Local Hourly Packages</li>
                <li><strong className="text-foreground">Base Tariffs:</strong> One-way outstation drops from ₹15/km | Round-trips from ₹14/km | MAA Airport drops from ₹800</li>
                <li><strong className="text-foreground">Popular Corridors:</strong> Chennai to Pondicherry (Sedan ₹3,200 / SUV ₹4,800), Tirupati, Bangalore, Sri City</li>
                <li><strong className="text-foreground">Operating Base:</strong> Anna Nagar West Extension, Chennai, Tamil Nadu</li>
              </ul>
            </div>
          </section>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <Services />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <ServicePromiseBlock />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <FixedFareAdvantage />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <BookingFlowStrip />
            </Suspense>
          </div>

          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <ServiceCoverage />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <HomepageServiceOverview />
            </Suspense>
          </div>
          <div className="cv-auto">
            <Suspense fallback={<SectionLoader />}>
              <GoogleReviewsBlock />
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