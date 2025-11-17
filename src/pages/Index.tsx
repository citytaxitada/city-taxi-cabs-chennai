import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PopularRoutes from "@/components/PopularRoutes";
import AboutSection from "@/components/AboutSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Chatbot from "@/components/Chatbot";
import CookieConsent from "@/components/CookieConsent";
import SocialShare from "@/components/SocialShare";

const Index = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "City Cabs Chennai",
    "url": "https://cabschennai.in",
    "logo": "https://cabschennai.in/logo.png",
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+918428297982",
      "contactType": "customer service",
      "availableLanguage": ["en", "ta"]
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "addressCountry": "IN"
    },
    "sameAs": [
      "https://www.facebook.com/citycabschennai",
      "https://twitter.com/citycabschennai"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "City Cabs Chennai",
    "image": "https://cabschennai.in/logo.png",
    "telephone": "+918428297982",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Chennai",
      "addressRegion": "Tamil Nadu",
      "postalCode": "600001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "13.0827",
      "longitude": "80.2707"
    },
    "url": "https://cabschennai.in",
    "priceRange": "$$",
    "openingHours": "Mo-Su 00:00-23:59",
    "areaServed": {
      "@type": "City",
      "name": "Chennai"
    }
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Outstation Cab Booking",
    "provider": {
      "@type": "Organization",
      "name": "City Cabs Chennai",
      "url": "https://cabschennai.in"
    },
    "areaServed": {
      "@type": "State",
      "name": "Tamil Nadu"
    },
    "description": "Reliable outstation cab booking services from Chennai to various destinations including Pondicherry, Tirupati, Bangalore, and more.",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Cab Service Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "One-Way Cab Transfer"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Airport Transfer Service"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Full Day Cab Rental"
          }
        }
      ]
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://cabschennai.in",
    "name": "City Cabs Chennai",
    "publisher": {
      "@type": "Organization",
      "name": "City Cabs Chennai"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://cabschennai.in/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "item": {
          "@id": "https://cabschennai.in",
          "name": "Home"
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@id": "https://cabschennai.in/#services",
          "name": "Services"
        }
      }
    ]
  };

  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    "itemReviewed": {
      "@type": "Organization",
      "name": "City Cabs Chennai"
    },
    "ratingValue": "4.8",
    "bestRating": "5",
    "worstRating": "1",
    "ratingCount": "250"
  };

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "Chennai Outstation Cab Service",
    "description": "Comfortable one-way and round-trip cab service from Chennai to various destinations.",
    "brand": {
      "@type": "Brand",
      "name": "City Cabs Chennai"
    },
    "offers": {
      "@type": "AggregateOffer",
      "url": "https://cabschennai.in",
      "priceCurrency": "INR",
      "lowPrice": "12",
      "highPrice": "18",
      "offerCount": "6",
      "availability": "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "bestRating": "5",
      "worstRating": "1",
      "ratingCount": "250"
    }
  };

  return (
    <>
      <Helmet>
        <title>City Cabs Chennai | Best Outstation Cab Service | Airport Cab Transfers | One Way Cabs</title>
        <meta name="description" content="Book reliable outstation cabs from Chennai. Airport cab transfers, one way cabs, full day cab rentals. Available 24/7. Competitive rates. Call +91 84282 97982 for instant booking." />
        <meta name="keywords" content="chennai outstation cabs, chennai to pondicherry cabs, chennai airport cab, one way cab chennai, chennai to tirupati cabs, chennai to bangalore cabs, chennai cab service, airport cab chennai, chennai outstation cab booking, chennai cabs, outstation cab service chennai" />
        <meta name="author" content="City Cabs Chennai" />
        <link rel="canonical" href="https://cabschennai.in/" />
        <script type="application/ld+json">
          {JSON.stringify(organizationSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(localBusinessSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(aggregateRatingSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Services />
          <AboutSection />
          <PopularRoutes />
          <FAQ />
        </main>
        <Footer />
        <FloatingButtons />
        <SocialShare />
        <Chatbot />
        <CookieConsent />
      </div>
    </>
  );
};

export default Index;
