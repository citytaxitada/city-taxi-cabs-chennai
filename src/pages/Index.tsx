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
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://citycabsoutstation.com/#business",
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
        "servesCuisine": "Cab Services",
        "areaServed": {
          "@type": "City",
          "name": "Chennai"
        }
      },
      {
        "@type": "Service",
        "@id": "https://citycabsoutstation.com/#service",
        "serviceType": "Outstation Cab Booking",
        "provider": {
          "@id": "https://citycabsoutstation.com/#business"
        },
        "areaServed": {
          "@type": "State",
          "name": "Tamil Nadu"
        },
        "description": "Reliable outstation cab booking services from Chennai to various destinations including Pondicherry, Tirupati, Bangalore, and more."
      },
      {
        "@type": "WebSite",
        "@id": "https://citycabsoutstation.com/#website",
        "url": "https://citycabsoutstation.com",
        "name": "City Cabs Outstation",
        "publisher": {
          "@id": "https://citycabsoutstation.com/#business"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://citycabsoutstation.com/#organization",
        "name": "City Cabs Outstation",
        "url": "https://citycabsoutstation.com",
        "logo": {
          "@type": "ImageObject",
          "url": "https://citycabsoutstation.com/logo.png"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://citycabsoutstation.com/#breadcrumb",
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
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>City Cabs Outstation | Chennai's Best Outstation Cab Service | Airport Transfers | One Way Cabs</title>
        <meta name="description" content="Book reliable outstation cabs from Chennai. Airport transfers, one way cabs, full day rentals. Available 24/7. Competitive rates. Call +91 84282 97982 for instant booking." />
        <meta name="keywords" content="chennai outstation cabs, chennai to pondicherry cabs, chennai airport taxi, one way cab chennai, chennai to tirupati cabs, chennai to bangalore cabs" />
        <meta name="author" content="City Cabs Outstation" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="City Cabs Outstation - Chennai's Best Cab Service" />
        <meta property="og:description" content="Reliable outstation cab booking from Chennai. Airport transfers, one way cabs, tour packages. Available 24/7." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://citycabsoutstation.com" />
        <meta property="og:image" content="https://citycabsoutstation.com/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="City Cabs Outstation - Chennai's Best Cab Service" />
        <meta name="twitter:description" content="Book reliable outstation cabs from Chennai. Available 24/7." />
        <link rel="canonical" href="https://citycabsoutstation.com" />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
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
