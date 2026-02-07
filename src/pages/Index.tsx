import { Helmet } from "react-helmet";
import { lazy, Suspense, useMemo } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TimestampBadge from "@/components/TimestampBadge";
import SEOHead from "@/components/SEOHead";
import { siteConfig, pageSEO } from "@/config/seoConfig";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb";
import { Home } from "lucide-react";

// Lazy load below-fold components for better performance
const Services = lazy(() => import("@/components/Services"));
const ServiceCoverage = lazy(() => import("@/components/ServiceCoverage"));
const PopularRoutes = lazy(() => import("@/components/PopularRoutes"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Footer = lazy(() => import("@/components/Footer"));

// Minimal loading fallback - less DOM nodes = faster paint
const SectionLoader = () => (
  <div className="py-16 flex items-center justify-center" aria-hidden="true">
    <div className="w-full max-w-4xl mx-auto h-48 bg-muted/30 rounded-lg skeleton" />
  </div>
);


const Index = () => {
  // Get current date for freshness signals
  const currentDate = new Date().toISOString().split('T')[0];
  
  // Memoize schema to prevent re-computation on each render
  const schemaGraph = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      // WebSite schema with SearchAction for sitelinks searchbox
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "description": "Chennai's most trusted outstation taxi and cab booking service",
        "publisher": { "@id": "https://cabschennai.in/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://cabschennai.in/routes?search={search_term_string}"
          },
          "query-input": "required name=search_term_string"
        },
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
          "https://www.facebook.com/citycabschennai",
          "https://twitter.com/citycabschennai",
          "https://www.instagram.com/citycabschennai"
        ],
        "foundingDate": "2015",
        "slogan": "Chennai's Most Trusted Outstation Cab Service"
      },
      // LocalBusiness schema
      {
        "@type": ["LocalBusiness", "TaxiService"],
        "@id": "https://cabschennai.in/#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "url": "https://cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.0950",
          "longitude": "80.1995"
        },
        "telephone": "+91-8428297982",
        "email": "booking@cabschennai.in",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹₹",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, Credit Card, Debit Card, UPI",
        "areaServed": {
          "@type": "GeoCircle",
          "geoMidpoint": {
            "@type": "GeoCoordinates",
            "latitude": "13.0827",
            "longitude": "80.2707"
          },
          "geoRadius": "500000"
        },
        "aggregateRating": { "@id": "https://cabschennai.in/#aggregaterating" }
      },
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
      // AggregateRating
      {
        "@type": "AggregateRating",
        "@id": "https://cabschennai.in/#aggregaterating",
        "itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" },
        "ratingValue": "4.8",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "2450",
        "reviewCount": "1850"
      },
      // Multiple Reviews for rich snippets
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/#review1",
        "itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" },
        "author": { "@type": "Person", "name": "Rajesh Kumar" },
        "datePublished": "2024-11-15",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Excellent service! Booked a cab to Tirupati, driver was punctual and professional. Transparent pricing with no hidden charges. Highly recommend City Cabs for outstation travel."
      },
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/#review2",
        "itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" },
        "author": { "@type": "Person", "name": "Priya Sharma" },
        "datePublished": "2024-10-28",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Used City Cabs for airport pickup. The driver tracked my flight and was waiting when I arrived. Clean vehicle and smooth ride. Best taxi service in Chennai!"
      },
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/#review3",
        "itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" },
        "author": { "@type": "Person", "name": "Mohammed Irfan" },
        "datePublished": "2024-09-20",
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Family trip to Pondicherry was comfortable. SUV was spacious and well-maintained. Driver knew the best routes and stopped at good restaurants. Will book again."
      },
      // WebPage schema with dynamic dateModified
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/#webpage",
        "url": "https://cabschennai.in/",
        "name": "City Cabs Chennai | Outstation Taxi Service | Transparent Pricing",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/#taxiservice" },
        "description": "Book Chennai outstation cabs with transparent pricing. Airport transfers from ₹600, one-way drops ₹14/km. 24/7 service, professional drivers.",
        "datePublished": "2023-01-01",
        "dateModified": currentDate,
        "inLanguage": "en-IN",
        "speakable": {
          "@type": "SpeakableSpecification",
          "cssSelector": [".hero-title", ".hero-description", ".booking-title"]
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
      // Product schema for booking
      {
        "@type": "Product",
        "@id": "https://cabschennai.in/#product",
        "name": "Chennai Outstation Cab Booking",
        "description": "Book comfortable one-way and round-trip cab service from Chennai. Sedan, SUV, and Maxi Cab options available.",
        "brand": { "@type": "Brand", "name": "City Cabs Chennai" },
        "offers": {
          "@type": "AggregateOffer",
          "url": "https://cabschennai.in",
          "priceCurrency": "INR",
          "lowPrice": "13",
          "highPrice": "28",
          "offerCount": "6",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": { "@id": "https://cabschennai.in/#aggregaterating" }
      },
      // GeoShape for service area
      {
        "@type": "GeoShape",
        "@id": "https://cabschennai.in/#servicearea",
        "polygon": "13.0827,80.2707 12.9716,79.1588 12.2958,76.6394 17.3850,78.4867 13.6288,79.4192 11.0168,76.9558"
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
        <link rel="canonical" href={`${siteConfig.siteUrl}/`} />
        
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
        
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          {/* Breadcrumb for SEO */}
          <nav aria-label="Breadcrumb" className="container mx-auto px-4 pt-18 pb-1">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbPage className="flex items-center gap-1 text-primary font-medium">
                    <Home className="h-4 w-4" aria-hidden="true" />
                    Home
                  </BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </nav>
          {/* Timestamp Badge */}
          <div className="flex justify-center pb-1">
            <TimestampBadge />
          </div>
          <Hero />
          <Suspense fallback={<SectionLoader />}>
            <Services />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <ServiceCoverage />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <AboutSection />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <PopularRoutes />
          </Suspense>
          <Suspense fallback={<SectionLoader />}>
            <FAQ />
          </Suspense>
        </main>
        <Suspense fallback={<div className="h-64 bg-muted" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Index;