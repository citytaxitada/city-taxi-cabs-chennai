import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import { Car, Phone } from "lucide-react";
import PageStickyNav from "@/components/PageStickyNav";
import SEOHead from "@/components/SEOHead";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { serializeGraph } from "@/lib/schemaSerializer";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";

const Services = lazy(() => import("@/components/Services"));
const Footer = lazy(() => import("@/components/Footer"));

const ServicesPage = () => {
  const pageUrl = "https://cabschennai.in/services";
  const pageTitle = "Cab Services in Chennai | Outstation, Airport & Local Taxi | City Cabs";

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": "https://cabschennai.in/city-cabs-logo.webp",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-8428297982",
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["English", "Tamil", "Hindi"]
        },
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ]
      },
      {
        "@type": "WebPage",
        "@id": pageUrl,
        "url": pageUrl,
        "name": pageTitle,
        "description": "Professional cab services in Chennai including outstation trips, airport transfers, local rentals, and tour packages. 24/7 availability with transparent pricing.",
        "datePublished": "2024-01-15",
        "dateModified": SITE_CONTENT_REVISED,
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "primaryImageOfPage": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/og-image.jpg"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://cabschennai.in"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "Services",
            "item": pageUrl
          }
        ]
      },
      {
        "@type": "Service",
        "serviceType": "Outstation Cab Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": {
          "@type": "State",
          "name": "Tamil Nadu"
        },
        "description": "Premium inter-city cab services connecting Chennai to major destinations across South India"
      },
      {
        "@type": "Service",
        "serviceType": "Airport Transfer Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": {
          "@type": "City",
          "name": "Chennai"
        },
        "description": "24/7 Chennai Airport pickup and drop services with flight tracking"
      },
      {
        "@type": "Service",
        "serviceType": "One Way Cab Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "description": "Affordable one-way taxi service from Chennai without return charges"
      },
      {
        "@type": "Service",
        "serviceType": "Full Day Cab Rental",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "description": "8-12 hour cab rental packages for local sightseeing and business travel"
      },
      {
        "@type": "Service",
        "serviceType": "Hourly Cab Rental",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "description": "Flexible hourly cab rental starting from 4 hours"
      },
      {
        "@type": "Service",
        "serviceType": "Tour Packages",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "description": "Multi-day tour packages to hill stations, pilgrimage sites, and tourist destinations"
      },
      {
        "@type": "Service",
        "serviceType": "Drop Taxi Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "description": "Affordable one-way drop taxi from Chennai. Pay only for distance traveled, no return charges."
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/services#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": "+918428297982",
        "url": "https://cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "priceRange": "₹₹",
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What types of cab services do you offer in Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer outstation cabs, airport transfers, one-way drops, full-day and hourly rentals, and customized tour packages. All services are available 24/7 with sedan, SUV, and maxi cab options."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book a cab with City Cabs Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book instantly by calling +91 84282 97982, messaging on WhatsApp, or using our online booking form. We confirm bookings within minutes with driver details."
            }
          },
          {
            "@type": "Question",
            "name": "Are your cab fares fixed or metered?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer transparent fixed pricing based on distance and vehicle type. No hidden charges - what we quote is what you pay. Toll and parking charges are additional."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide cabs for outstation trips from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we specialize in outstation trips to destinations like Pondicherry, Bangalore, Tirupati, Coimbatore, Madurai, and all major cities in Tamil Nadu, Karnataka, Andhra Pradesh and Puducherry, plus one-way drops into Kerala."
            }
          },
          {
            "@type": "Question",
            "name": "What vehicles are available for booking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer Sedans (Swift Dzire, Honda Amaze), SUVs (Innova Crysta, Ertiga), and Maxi Cabs (Tempo Traveller) for groups. All vehicles are well-maintained and air-conditioned."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/services" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content="Professional cab services in Chennai including outstation trips, airport transfers, local rentals, and tour packages. 24/7 availability with transparent pricing." />
        <meta name="keywords" content="cab services Chennai, outstation cabs, airport taxi Chennai, car rental Chennai, taxi service, one way cab, full day rental, drop taxi Chennai" />
        
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content="Professional cab services in Chennai including outstation trips, airport transfers, local rentals, and tour packages." />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content="Professional cab services in Chennai. 24/7 outstation, airport transfers, local rentals." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        <script type="application/ld+json">
          {serializeGraph(schemaData)}
        </script>
      </Helmet>

      <Header />
      
      {/* Sticky Navigation Bar */}
      <PageStickyNav 
        breadcrumbs={[{ label: "Services" }]}
        shareUrl={pageUrl}
        shareTitle="Cab Services in Chennai | City Cabs"
        shareDescription="Professional cab services including outstation trips, airport transfers, local rentals, and tour packages."
      />
      
      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-10 md:py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                <Car className="w-4 h-4 mr-1" />
                City Cabs Chennai
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                Cab Services in Chennai
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Professional outstation, airport transfers, local rentals, and tour packages.
                24/7 availability with transparent pricing.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="/#booking">
                    <Car className="w-5 h-5 mr-2" />
                    Book Cab Now
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="w-5 h-5 mr-2" />
                    Call: 84282 97982
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Component */}
        <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center"><div className="animate-pulse bg-muted h-8 w-32 rounded"></div></div>}>
          <Services />
        </Suspense>

        <section className="container mx-auto px-4 py-8" aria-labelledby="service-pages-heading">
          <h2 id="service-pages-heading" className="text-2xl font-bold mb-4">Explore Our Service Pages</h2>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-x-6">
              <li><Link to="/outstation-taxi-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Outstation Taxi</Link></li>
              <li><Link to="/one-way-cab-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">One Way Cab</Link></li>
              <li><Link to="/round-trip-taxi-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Round Trip Taxi</Link></li>
              <li><Link to="/drop-taxi-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Drop Taxi</Link></li>
              <li><Link to="/luxury-car-rental-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Luxury Car Rental</Link></li>
              <li><Link to="/tempo-traveller-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Tempo Traveller</Link></li>
              <li><Link to="/corporate-cab-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Corporate Cab</Link></li>
              <li><Link to="/night-taxi-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Late-Night Taxi</Link></li>
              <li><Link to="/wedding-car-hire-chennai" className="flex min-h-12 items-center text-primary underline underline-offset-4">Wedding Car Hire</Link></li>
              <li><Link to="/tariff" className="flex min-h-12 items-center text-primary underline underline-offset-4">Tariff</Link></li>
              <li><Link to="/routes" className="flex min-h-12 items-center text-primary underline underline-offset-4">All Routes</Link></li>
          </ul>
        </section>
      </main>

      <Suspense fallback={<div className="h-64 bg-card"></div>}>
        <Footer />
      </Suspense>
    </>
  );
};

export default ServicesPage;
