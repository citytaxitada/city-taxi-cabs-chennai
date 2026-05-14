import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
const Footer = lazy(() => import("@/components/Footer"));

const BestPractices = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/best-practices",
        "url": "https://cabschennai.in/best-practices",
        "name": "Best Practices - Cab Booking | City Cabs Chennai",
        "description": "Best practices for booking and using cab services with City Cabs Chennai. Tips for a smooth and safe journey.",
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
              "name": "Best Practices"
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
        "@id": "https://cabschennai.in/best-practices#localbusiness",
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
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/best-practices#booking-faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How should I plan ahead when booking a cab?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Book at least 24 hours in advance for outstation trips and provide accurate pickup and drop-off locations to ensure availability and a smoother experience."
            }
          },
          {
            "@type": "Question",
            "name": "How do I verify my cab driver before boarding?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Check the driver name and vehicle number against the booking confirmation before boarding. Decline the ride if either does not match."
            }
          },
          {
            "@type": "Question",
            "name": "What safety steps should I follow during the ride?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Share trip details with family, wear seat belts at all times, and report any issues to City Cabs Chennai support immediately on +91 84282 97982."
            }
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How far in advance should I book a cab?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Book at least 24 hours in advance for outstation trips to ensure availability and better planning."
            }
          },
          {
            "@type": "Question",
            "name": "What safety measures should I take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Always verify driver identity, wear seat belts, share trip details with family, sit in the back seat, and report any suspicious behavior immediately."
            }
          },
          {
            "@type": "Question",
            "name": "Should I keep belongings in the trunk?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Keep valuables with you, not in the trunk. Always check for belongings before exiting the vehicle."
            }
          },
          {
            "@type": "Question",
            "name": "What should I bring for long distance trips?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Carry snacks and water, plan for meal and restroom breaks, inform the driver about special requirements, and keep entertainment handy."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/best-practices" noIndex />
      <Helmet>
        <title>Best Practices - Cab Booking | City Cabs Chennai</title>
        <meta name="description" content="Best practices for booking and using cab services with City Cabs Chennai. Tips for a smooth and safe journey." />
        <meta name="keywords" content="cab booking tips, best practices, safety tips, City Cabs Chennai, travel guide, booking guide" />
        
        
        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:title" content="Best Practices - Cab Booking | City Cabs Chennai" />
        <meta property="og:description" content="Best practices for booking and using cab services with City Cabs Chennai. Tips for a smooth and safe journey." />
        <meta property="og:url" content="https://cabschennai.in/best-practices" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Practices - Cab Booking | City Cabs Chennai" />
        <meta name="twitter:description" content="Best practices for booking and using cab services with City Cabs Chennai. Tips for a smooth and safe journey." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav 
          breadcrumbs={[{ label: "Best Practices" }]}
          shareUrl="https://cabschennai.in/best-practices"
          shareTitle="Best Practices - Cab Booking | City Cabs Chennai"
          shareDescription="Tips and best practices for booking and using cab services safely with City Cabs Chennai."
        />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-4xl font-bold text-foreground mb-6">Best Practices - Cab Booking</h1>
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 id="before-booking" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#before-booking" className="no-underline hover:underline">Before Booking</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Plan Ahead:</strong> Book at least 24 hours in advance for outstation trips</li>
                  <li><strong>Accurate Details:</strong> Provide correct pickup and drop-off locations</li>
                  <li><strong>Choose Right Vehicle:</strong> Select based on passenger count and baggage</li>
                  <li><strong>Check Pricing:</strong> Review fare details and any additional charges</li>
                  <li><strong>Save Confirmation:</strong> Keep booking reference number handy</li>
                </ul>
              </section>

              <section>
                <h2 id="on-booking-day" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#on-booking-day" className="no-underline hover:underline">On Booking Day</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Be Punctual:</strong> Be ready 10-15 minutes before pickup time</li>
                  <li><strong>Verify Driver:</strong> Check driver name and vehicle number before boarding</li>
                  <li><strong>Communication:</strong> Keep your phone charged and accessible</li>
                  <li><strong>Emergency Numbers:</strong> Save our customer support number: +91 8428297982</li>
                </ul>
              </section>

              <section>
                <h2 id="during-the-journey" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#during-the-journey" className="no-underline hover:underline">During the Journey</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Seat Belt:</strong> Always wear seat belts</li>
                  <li><strong>Respect Driver:</strong> Treat driver with courtesy and respect</li>
                  <li><strong>Follow Rules:</strong> No smoking or alcohol consumption</li>
                  <li><strong>Route Guidance:</strong> Share preferred routes if you have any</li>
                  <li><strong>Belongings:</strong> Keep valuables with you, not in trunk</li>
                  <li><strong>Stops:</strong> Inform driver in advance if you need breaks</li>
                </ul>
              </section>

              <section>
                <h2 id="safety-tips" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#safety-tips" className="no-underline hover:underline">Safety Tips</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Share trip details with family or friends</li>
                  <li>Verify driver identity before entering the vehicle</li>
                  <li>Sit in the back seat for added safety</li>
                  <li>Report any suspicious behavior immediately</li>
                  <li>Use GPS tracking if available</li>
                  <li>Trust your instincts - if something feels wrong, speak up</li>
                </ul>
              </section>

              <section>
                <h2 id="payment-best-practices" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#payment-best-practices" className="no-underline hover:underline">Payment Best Practices</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Get Invoice:</strong> Always request a receipt/invoice</li>
                  <li><strong>Verify Amount:</strong> Check fare matches the booking quote</li>
                  <li><strong>Digital Payment:</strong> Use card/UPI for transaction records</li>
                  <li><strong>Extra Charges:</strong> Clarify any additional charges before payment</li>
                </ul>
              </section>

              <section>
                <h2 id="after-the-trip" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#after-the-trip" className="no-underline hover:underline">After the Trip</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Check for belongings before exiting the vehicle</li>
                  <li>Provide feedback about your experience</li>
                  <li>Report any issues within 24 hours</li>
                  <li>Rate your driver to help us improve service</li>
                </ul>
              </section>

              <section>
                <h2 id="for-long-distance-trips" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#for-long-distance-trips" className="no-underline hover:underline">For Long Distance Trips</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Carry snacks and water</li>
                  <li>Plan for meal and restroom breaks</li>
                  <li>Inform driver about any special requirements</li>
                  <li>Keep entertainment (books, music) handy</li>
                  <li>Monitor weather and road conditions</li>
                </ul>
              </section>

              <section>
                <h2 id="customer-support" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#customer-support" className="no-underline hover:underline">Customer Support</a>
                </h2>
                <p>For any assistance during your journey, contact us:</p>
                <p>24/7 Helpline: +91 8428297982<br/>Email: booking@cabschennai.in</p>
              </section>
            </article>
          </div>
        </main>
        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default BestPractices;
