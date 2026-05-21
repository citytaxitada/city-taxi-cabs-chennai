import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
const Footer = lazy(() => import("@/components/Footer"));

const TermsConditions = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/terms-conditions",
        "url": "https://cabschennai.in/terms-conditions",
        "name": "Terms & Conditions - City Cabs Chennai",
        "description": "Terms and Conditions for using City Cabs Chennai services. Read our terms before booking.",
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
              "name": "Terms & Conditions"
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
        "@id": "https://cabschennai.in/terms-conditions#localbusiness",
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
            "name": "What payment methods do you accept?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We accept cash, card, and UPI payments. Card/UPI payments include a 3.5% gateway fee. Advance payment may be required for long-distance trips."
            }
          },
          {
            "@type": "Question",
            "name": "What are my responsibilities as a customer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Customers must provide accurate pickup details, be punctual, treat drivers respectfully, follow safety regulations, and report issues immediately. No smoking or alcohol consumption in vehicles."
            }
          },
          {
            "@type": "Question",
            "name": "What is your baggage policy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Standard baggage allowance is included in the fare. Excess baggage may incur additional charges. We are not responsible for damage unless proven to be due to our negligence."
            }
          },
          {
            "@type": "Question",
            "name": "Which law governs these terms?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "These terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of courts in Chennai, Tamil Nadu."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/terms-conditions" />
      <Helmet>
        <title>Terms & Conditions - City Cabs Chennai</title>
        <meta name="description" content="Terms and Conditions for using City Cabs Chennai services. Read our terms before booking." />
        <meta name="keywords" content="terms and conditions, terms of service, City Cabs Chennai, booking terms, legal terms" />
        
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Terms & Conditions - City Cabs Chennai" />
        <meta property="og:description" content="Terms and Conditions for using City Cabs Chennai services. Read our terms before booking." />
        <meta property="og:url" content="https://cabschennai.in/terms-conditions" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Terms & Conditions - City Cabs Chennai" />
        <meta name="twitter:description" content="Terms and Conditions for using City Cabs Chennai services. Read our terms before booking." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav 
          breadcrumbs={[{ label: "Terms & Conditions" }]}
          shareUrl="https://cabschennai.in/terms-conditions"
          shareTitle="Terms & Conditions - City Cabs Chennai"
          shareDescription="Read our terms and conditions for using City Cabs Chennai services."
        />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-4xl font-bold text-foreground mb-6">Terms & Conditions</h1>
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 id="acceptance-of-terms" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#acceptance-of-terms" className="no-underline hover:underline">Acceptance of Terms</a>
                </h2>
                <p>By booking a cab through City Cabs Chennai, you agree to be bound by these Terms and Conditions. Please read them carefully before making a reservation.</p>
              </section>

              <section>
                <h2 id="booking-and-payment" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#booking-and-payment" className="no-underline hover:underline">Booking and Payment</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All bookings are subject to availability</li>
                  <li>Payment can be made via cash, card, or UPI</li>
                  <li>Card/UPI payments include a 3.5% gateway fee</li>
                  <li>Advance payment may be required for long-distance trips</li>
                  <li>All prices are in Indian Rupees (INR)</li>
                </ul>
              </section>

              <section>
                <h2 id="customer-responsibilities" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#customer-responsibilities" className="no-underline hover:underline">Customer Responsibilities</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Provide accurate pickup and drop-off details</li>
                  <li>Be ready at the pickup location at scheduled time</li>
                  <li>Treat drivers and vehicles with respect</li>
                  <li>No smoking or consumption of alcohol in vehicles</li>
                  <li>Follow all traffic and safety regulations during the journey</li>
                  <li>Report any issues immediately to customer support</li>
                </ul>
              </section>

              <section>
                <h2 id="liability-and-insurance" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#liability-and-insurance" className="no-underline hover:underline">Liability and Insurance</a>
                </h2>
                <p>All vehicles are insured as per Indian motor vehicle laws. City Cabs Chennai is not liable for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Personal belongings left in vehicles</li>
                  <li>Delays due to traffic, weather, or road conditions</li>
                  <li>Indirect or consequential damages</li>
                </ul>
              </section>

              <section>
                <h2 id="baggage-policy" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#baggage-policy" className="no-underline hover:underline">Baggage Policy</a>
                </h2>
                <p>Standard baggage allowance is included in the fare. Excess baggage may incur additional charges. We are not responsible for damage to baggage during the trip unless proven to be due to our negligence.</p>
              </section>

              <section>
                <h2 id="modifications-and-amendments" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#modifications-and-amendments" className="no-underline hover:underline">Modifications and Amendments</a>
                </h2>
                <p>City Cabs Chennai reserves the right to modify these terms at any time. Changes will be effective immediately upon posting on our website.</p>
              </section>

              <section>
                <h2 id="governing-law" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#governing-law" className="no-underline hover:underline">Governing Law</a>
                </h2>
                <p>These terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of courts in Chennai, Tamil Nadu.</p>
              </section>

              <section>
                <h2 id="contact-information" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#contact-information" className="no-underline hover:underline">Contact Information</a>
                </h2>
                <p>For questions about these terms, contact us at:</p>
                <p>Email: booking@cabschennai.in<br/>Phone: +91 8428297982</p>
              </section>
            </article>
          </div>
        </main>
        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default TermsConditions;
