import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PopularRoutes from "@/components/PopularRoutes";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "City Cabs Outstation",
    "url": "https://citycabsoutstation.com",
    "logo": "https://citycabsoutstation.com/logo.png",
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
      "https://www.facebook.com/citycabsoutstation",
      "https://twitter.com/citycabschennai"
    ]
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TaxiService",
    "name": "City Cabs Outstation",
    "image": "https://citycabsoutstation.com/logo.png",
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
    "url": "https://citycabsoutstation.com",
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
      "name": "City Cabs Outstation",
      "url": "https://citycabsoutstation.com"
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
    "url": "https://citycabsoutstation.com",
    "name": "City Cabs Outstation",
    "publisher": {
      "@type": "Organization",
      "name": "City Cabs Outstation"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://citycabsoutstation.com/search?q={search_term_string}",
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
          "@id": "https://citycabsoutstation.com",
          "name": "Home"
        }
      },
      {
        "@type": "ListItem",
        "position": 2,
        "item": {
          "@id": "https://citycabsoutstation.com/#services",
          "name": "Services"
        }
      }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "How do I book a cab with City Cabs Outstation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "You can book a cab by calling +91 84282 97982, through WhatsApp, or by filling out our online booking form. Our team will confirm your booking within minutes."
        }
      },
      {
        "@type": "Question",
        "name": "What are your operating hours?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We operate 24/7 throughout the year. You can book a cab at any time, day or night, including holidays and weekends."
        }
      }
    ]
  };

  const aggregateRatingSchema = {
    "@context": "https://schema.org",
    "@type": "AggregateRating",
    "itemReviewed": {
      "@type": "Organization",
      "name": "City Cabs Outstation"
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
      "name": "City Cabs Outstation"
    },
    "offers": {
      "@type": "AggregateOffer",
      "url": "https://citycabsoutstation.com",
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
        <title>City Cabs Outstation Chennai | Best Outstation Cab Service | Airport Cab Transfers | One Way Cabs</title>
        <meta name="description" content="Book reliable outstation cabs from Chennai. Airport cab transfers, one way cabs, full day cab rentals. Available 24/7. Competitive rates. Call +91 84282 97982 for instant booking." />
        <meta name="keywords" content="chennai outstation cabs, chennai to pondicherry cabs, chennai airport cab, one way cab chennai, chennai to tirupati cabs, chennai to bangalore cabs, chennai cab service, airport cab chennai, chennai outstation cab booking, chennai cabs, outstation cab service chennai" />
        <meta name="author" content="City Cabs Outstation" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="City Cabs Outstation - Chennai's Best Cab Service" />
        <meta property="og:description" content="Reliable outstation cab booking from Chennai. Airport cab transfers, one way cabs, tour packages. Available 24/7. Best cab service in Chennai." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://citycabsoutstation.com" />
        <meta property="og:image" content="https://citycabsoutstation.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="City Cabs Outstation - Chennai's Best Cab Service" />
        <meta name="twitter:description" content="Book reliable outstation cabs from Chennai. Available 24/7. Best cab service with professional drivers." />
        <link rel="canonical" href="https://citycabsoutstation.com" />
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
          {JSON.stringify(faqSchema)}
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
          <PopularRoutes />
          <FAQ />
        </main>
        <Footer />
        <FloatingButtons />
        <Chatbot />
      </div>
    </>
  );
};

export default Index;
