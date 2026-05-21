import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
const Footer = lazy(() => import("@/components/Footer"));

const DeliveryPolicy = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/delivery-policy",
        "url": "https://cabschennai.in/delivery-policy",
        "name": "Service Delivery Policy - City Cabs Chennai",
        "description": "Service Delivery Policy for City Cabs Chennai. Learn about our commitment to timely and quality service.",
        "inLanguage": "en-IN",
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://cabschennai.in",
          "name": "City Cabs Chennai",
          "url": "https://cabschennai.in"
        },
        "breadcrumb": {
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
              "name": "Service Delivery Policy"
            }
          ]
        },
        "publisher": {
          "@type": "Organization",
          "@id": "https://cabschennai.in/#organization",
          "name": "City Cabs Chennai",
          "url": "https://cabschennai.in",
          "logo": {
            "@type": "ImageObject",
            "url": "https://cabschennai.in/city-cabs-logo.webp"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+91-8428297982",
            "contactType": "Customer Service",
            "email": "booking@cabschennai.in",
            "availableLanguage": ["en", "ta"]
          }
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/delivery-policy#localbusiness",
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
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/city-cabs-logo.webp"
        },
        "sameAs": [
          "https://www.facebook.com/citycabschennai",
          "https://www.instagram.com/citycabsoutstation/",
          "https://x.com/citycabschennai",
          "https://www.linkedin.com/company/citycabschennai",
          "https://www.youtube.com/@citycabschennai"
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "When will I receive driver details?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You will receive driver details (name, phone, vehicle details) 24 hours before pickup and a reminder notification 3 hours before pickup time."
            }
          },
          {
            "@type": "Question",
            "name": "How early will the driver arrive?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For airport transfers, the driver arrives 15 minutes before scheduled time. For outstation trips, at exact scheduled time. For local packages, within 10-15 minutes of scheduled time."
            }
          },
          {
            "@type": "Question",
            "name": "Are your vehicles well-maintained?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, all our vehicles are well-maintained, regularly serviced, clean and sanitized before each trip, equipped with air conditioning, and insured with compliance to transport regulations."
            }
          },
          {
            "@type": "Question",
            "name": "What if there are delays?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If there are any delays or changes from our side, we will notify you immediately via phone or SMS. In case of significant delays, you may cancel without penalty."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/delivery-policy" />
      <Helmet>
        <title>Service Delivery Policy - City Cabs Chennai</title>
        <meta name="description" content="Service Delivery Policy for City Cabs Chennai. Learn about our commitment to timely and quality service." />
        <meta name="keywords" content="delivery policy, service standards, City Cabs Chennai, pickup time, service quality" />
        
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Service Delivery Policy - City Cabs Chennai" />
        <meta property="og:description" content="Service Delivery Policy for City Cabs Chennai. Learn about our commitment to timely and quality service." />
        <meta property="og:url" content="https://cabschennai.in/delivery-policy" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Service Delivery Policy - City Cabs Chennai" />
        <meta name="twitter:description" content="Service Delivery Policy for City Cabs Chennai. Learn about our commitment to timely and quality service." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav 
          breadcrumbs={[{ label: "Service Delivery Policy" }]}
          shareUrl="https://cabschennai.in/delivery-policy"
          shareTitle="Service Delivery Policy - City Cabs Chennai"
          shareDescription="Learn about our commitment to timely and quality cab service."
        />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-4xl font-bold text-foreground mb-6">Service Delivery Policy</h1>
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 id="service-commitment" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#service-commitment" className="no-underline hover:underline">Service Commitment</a>
                </h2>
                <p>City Cabs Chennai is committed to providing timely and reliable cab services. Our drivers arrive at the designated pickup location at the scheduled time.</p>
              </section>

              <section>
                <h2 id="booking-confirmation" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#booking-confirmation" className="no-underline hover:underline">Booking Confirmation</a>
                </h2>
                <p>Once you complete your booking, you will receive:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Instant booking confirmation via email and SMS</li>
                  <li>Driver details 24 hours before pickup (name, phone, vehicle details)</li>
                  <li>Reminder notification 3 hours before pickup time</li>
                </ul>
              </section>

              <section>
                <h2 id="pickup-standards" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#pickup-standards" className="no-underline hover:underline">Pickup Standards</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Airport Transfers:</strong> Driver will arrive 15 minutes before scheduled time</li>
                  <li><strong>Outstation Trips:</strong> Driver will arrive at exact scheduled time</li>
                  <li><strong>Local Packages:</strong> Driver will arrive within 10-15 minutes of scheduled time</li>
                </ul>
              </section>

              <section>
                <h2 id="vehicle-quality" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#vehicle-quality" className="no-underline hover:underline">Vehicle Quality</a>
                </h2>
                <p>All our vehicles are:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Well-maintained and regularly serviced</li>
                  <li>Clean and sanitized before each trip</li>
                  <li>Equipped with air conditioning</li>
                  <li>Insured and compliant with transport regulations</li>
                </ul>
              </section>

              <section>
                <h2 id="delays-and-changes" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#delays-and-changes" className="no-underline hover:underline">Delays and Changes</a>
                </h2>
                <p>If there are any delays or changes from our side, we will notify you immediately via phone or SMS. In case of significant delays, you may choose to cancel without penalty.</p>
              </section>

              <section>
                <h2 id="customer-support" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#customer-support" className="no-underline hover:underline">Customer Support</a>
                </h2>
                <p>Our 24/7 customer support is available to assist you during your journey:</p>
                <p>Phone: +91 8428297982<br/>Email: booking@cabschennai.in</p>
              </section>
            </article>
          </div>
        </main>
        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default DeliveryPolicy;
