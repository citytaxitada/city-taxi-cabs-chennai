import { Helmet } from "react-helmet";
import { lazy, Suspense } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";

// Lazy load below-fold components for better performance
const Services = lazy(() => import("@/components/Services"));
const PopularRoutes = lazy(() => import("@/components/PopularRoutes"));
const AboutSection = lazy(() => import("@/components/AboutSection"));
const FAQ = lazy(() => import("@/components/FAQ"));
const Footer = lazy(() => import("@/components/Footer"));

// Loading fallback
const SectionLoader = () => (
  <div className="py-16 flex items-center justify-center">
    <div className="animate-pulse w-full max-w-4xl mx-auto h-64 bg-muted/50 rounded-lg" />
  </div>
);


const Index = () => {
  // Enhanced schema with 15+ rich result types for maximum SEO
  const schemaGraph = {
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
        "inLanguage": "en-IN"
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
      // WebPage schema
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/#webpage",
        "url": "https://cabschennai.in/",
        "name": "City Cabs Chennai | Outstation Taxi Service | Transparent Pricing",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/#taxiservice" },
        "description": "Book Chennai outstation cabs with transparent pricing. Airport transfers, one-way drops, round trips. 24/7 service, professional drivers.",
        "datePublished": "2023-01-01",
        "dateModified": "2024-12-07",
        "inLanguage": "en-IN"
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
      // FAQPage schema
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/#faqpage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the one-way cab fare from Chennai to Bangalore?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "One-way cab fare from Chennai to Bangalore starts from ₹6,500 for Sedan and ₹8,600 for SUV. The fare includes a 350km distance. Additional charges apply for tolls (₹500-600), parking, and night surcharges. Contact us for exact quotes."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book an outstation cab from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book a cab with City Cabs Chennai by calling +91 84282 97982, messaging on WhatsApp, or using our online booking form. We confirm bookings within minutes and send driver details before your trip."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide Chennai airport pickup service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we provide 24/7 Chennai Airport (MAA) pickup and drop services. Our drivers track flights in real-time and offer meet & greet at the terminal. Fares range from ₹600-₹2,500 depending on destination."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>City Cabs Chennai | Outstation Taxi Service | One Way & Round Trip</title>
        <meta name="description" content="Best outstation cab service from Chennai to Bangalore, Pondicherry, Tirupati, Vellore & more. Affordable one-way drop taxi, round trip cabs. 24/7 booking. Starting ₹13/km." />
        <meta name="keywords" content="Chennai outstation cab, one way taxi Chennai, Chennai to Bangalore cab, Chennai airport taxi, drop taxi service Chennai, round trip cab Chennai, Chennai to Pondicherry taxi, Chennai to Tirupati cab, outstation taxi rates Chennai, cab booking Chennai, taxi service Chennai, Chennai cab service areas 600001 600002 600003 600004 600005 600006 600007 600008 600009 600010 600011 600012 600013 600014 600015 600016 600017 600018 600019 600020 600021 600022 600023 600024 600025 600026 600027 600028 600029 600030 600031 600032 600033 600034 600035 600036 600037 600040 600041 600042 600079 600082 600083 600084 600085 600086 600087 600088 600089 600090 600091 600092 600093 600094 600095 600096 600097 600098 600099 600100 600101 600102 600103 600104 600105 600106 600107 600108 600113 600114 600115 600116 600117 600118 600119 600120, Sri City cab booking, Tada taxi service, Gummidipoondi cab, Sullurupeta taxi, Nellore cab booking, Vellore taxi service" />
        <meta name="author" content="City Cabs Chennai" />
        <link rel="canonical" href="https://cabschennai.in/" />
        <meta property="og:title" content="City Cabs Chennai - Reliable Outstation Taxi Service" />
        <meta property="og:description" content="Best outstation cab service from Chennai. One-way drop & round trip cabs to all destinations. 24/7 booking available." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cabschennai.in/" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="City Cabs Chennai - Outstation Taxi Service" />
        <meta name="twitter:description" content="Affordable outstation cab booking from Chennai. 24/7 service, verified drivers, transparent pricing." />
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Chennai" />
        <meta name="geo.position" content="13.0827;80.2707" />
        <meta name="ICBM" content="13.0827, 80.2707" />
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1">
          <Hero />
          <Suspense fallback={<SectionLoader />}>
            <Services />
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