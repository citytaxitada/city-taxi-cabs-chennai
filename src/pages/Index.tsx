import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PopularRoutes from "@/components/PopularRoutes";
import AboutSection from "@/components/AboutSection";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";


const Index = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/logo.png",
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
          "latitude": "13.0827",
          "longitude": "80.2707"
        },
        "telephone": "+918428297982",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹₹"
      },
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/#taxiservice",
        "name": "City Cabs Chennai - Taxi Service",
        "provider": {
          "@id": "https://cabschennai.in/#localbusiness"
        },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Bangalore" },
          { "@type": "City", "name": "Tirupati" },
          { "@type": "State", "name": "Tamil Nadu" },
          { "@type": "State", "name": "Andhra Pradesh" }
        ]
      },
      {
        "@type": "OfferCatalog",
        "@id": "https://cabschennai.in/#offercatalog",
        "name": "Cab Service Packages",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "One-Way Cab Transfer",
              "description": "Affordable one-way taxi from Chennai"
            },
            "price": "14",
            "priceCurrency": "INR",
            "priceSpecification": {
              "@type": "UnitPriceSpecification",
              "price": "14",
              "priceCurrency": "INR",
              "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KMT" }
            }
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Airport Transfer",
              "description": "Chennai Airport pickup and drop"
            },
            "price": "800",
            "priceCurrency": "INR"
          },
          {
            "@type": "Offer",
            "itemOffered": {
              "@type": "Service",
              "name": "Full Day Rental",
              "description": "8 hours/80km local Chennai package"
            },
            "price": "2200",
            "priceCurrency": "INR"
          }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/#faqpage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the cost for Chennai outstation cab?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "One-way outstation cabs start from ₹14/km for sedan and ₹20/km for SUV. Round trip rates are ₹13/km for sedan and ₹17/km for SUV with 250km minimum per day."
            }
          },
          {
            "@type": "Question",
            "name": "Is airport transfer available 24/7?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, City Cabs Chennai provides 24/7 airport transfer service from Chennai International Airport with flight tracking and meet & greet service."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book a cab with City Cabs Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book a cab by calling +91 8428297982, sending a WhatsApp message to the same number, or emailing booking@cabschennai.in. We provide instant booking confirmation."
            }
          },
          {
            "@type": "Question",
            "name": "What types of vehicles are available?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer sedans (4+1 passengers, Hyundai Aura), SUVs (6+1 passengers, Toyota Innova Crysta), and maxi cabs (12+1 passengers, Tempo Traveller) for different group sizes."
            }
          },
          {
            "@type": "Question",
            "name": "What is included in the cab fare?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The fare includes driver charges, fuel costs, and taxes. Toll charges and parking fees are extra. No hidden charges—transparent pricing for all services."
            }
          }
        ]
      },
      {
        "@type": "GeoCoordinates",
        "@id": "https://cabschennai.in/#geocoordinates",
        "latitude": "13.0827",
        "longitude": "80.2707"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/#logo",
        "url": "https://cabschennai.in/logo.png",
        "width": "250",
        "height": "60",
        "caption": "City Cabs Chennai Logo"
      },
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/#review",
        "itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" },
        "author": { "@type": "Person", "name": "Verified Customer" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Excellent service, professional drivers, and transparent pricing. Highly recommend City Cabs for outstation travel."
      },
      {
        "@type": "AggregateRating",
        "@id": "https://cabschennai.in/#aggregaterating",
        "itemReviewed": { "@id": "https://cabschennai.in/#localbusiness" },
        "ratingValue": "4.8",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "250"
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://cabschennai.in/#services" }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/#organization" },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://cabschennai.in/search?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/#webpage",
        "url": "https://cabschennai.in/",
        "name": "City Cabs Chennai | Outstation Taxi Service",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/#taxiservice" },
        "description": "Best outstation cab service from Chennai. One-way drop & round trip cabs. Airport transfers. 24/7 booking."
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/logo.png",
          "width": "250",
          "height": "60"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+918428297982",
          "contactType": "customer service",
          "availableLanguage": ["en", "ta"]
        },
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
          "https://twitter.com/citycabschennai"
        ]
      },
      {
        "@type": "Product",
        "@id": "https://cabschennai.in/#product",
        "name": "Chennai Outstation Cab Service",
        "description": "Comfortable one-way and round-trip cab service from Chennai to various destinations.",
        "brand": { "@type": "Brand", "name": "City Cabs Chennai" },
        "offers": {
          "@type": "AggregateOffer",
          "url": "https://cabschennai.in",
          "priceCurrency": "INR",
          "lowPrice": "12",
          "highPrice": "21",
          "offerCount": "6",
          "availability": "https://schema.org/InStock"
        },
        "aggregateRating": { "@id": "https://cabschennai.in/#aggregaterating" }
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
          <Services />
          <AboutSection />
          <PopularRoutes />
          <FAQ />
        </main>
        <Footer />
        <CookieConsent />
      </div>
    </>
  );
};

export default Index;