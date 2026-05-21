import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
const Footer = lazy(() => import("@/components/Footer"));

const PrivacyPolicy = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/privacy-policy",
        "url": "https://cabschennai.in/privacy-policy",
        "name": "Privacy Policy - City Cabs Chennai",
        "description": "Privacy Policy for City Cabs Chennai. Learn how we collect, use, and protect your personal information.",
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
              "name": "Privacy Policy"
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
        "@id": "https://cabschennai.in/privacy-policy#localbusiness",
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
            "name": "What information do you collect?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We collect information you provide directly when booking a cab, including your name, email address, phone number, pickup and drop-off locations, and payment information."
            }
          },
          {
            "@type": "Question",
            "name": "How do you use my information?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We use your information to process bookings, communicate about trips, send confirmations and reminders, improve our services, and comply with legal obligations."
            }
          },
          {
            "@type": "Question",
            "name": "Do you share my information with third parties?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We do not sell your personal information. We may share your information with drivers assigned to your booking and third-party service providers who assist us in operating our business."
            }
          },
          {
            "@type": "Question",
            "name": "How can I access or delete my personal information?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You have the right to access, correct, or delete your personal information. Contact us at booking@cabschennai.in for any privacy-related requests."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/privacy-policy" />
      <Helmet>
        <title>Privacy Policy - City Cabs Chennai</title>
        <meta name="description" content="Privacy Policy for City Cabs Chennai. Learn how we collect, use, and protect your personal information." />
        <meta name="keywords" content="privacy policy, data protection, City Cabs Chennai, personal information, GDPR" />
        
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Privacy Policy - City Cabs Chennai" />
        <meta property="og:description" content="Privacy Policy for City Cabs Chennai. Learn how we collect, use, and protect your personal information." />
        <meta property="og:url" content="https://cabschennai.in/privacy-policy" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Privacy Policy - City Cabs Chennai" />
        <meta name="twitter:description" content="Privacy Policy for City Cabs Chennai. Learn how we collect, use, and protect your personal information." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        {/* Sticky Navigation Bar */}
        <PageStickyNav 
          breadcrumbs={[{ label: "Privacy Policy" }]}
          shareUrl="https://cabschennai.in/privacy-policy"
          shareTitle="Privacy Policy - City Cabs Chennai"
          shareDescription="Learn how City Cabs Chennai collects, uses, and protects your personal information."
        />
        
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-4xl font-bold text-foreground mb-6">Privacy Policy</h1>
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 id="information-we-collect" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#information-we-collect" className="no-underline hover:underline">Information We Collect</a>
                </h2>
                <p>We collect information you provide directly to us when booking a cab, including your name, email address, phone number, pickup and drop-off locations, and payment information.</p>
              </section>

              <section>
                <h2 id="how-we-use-your-information" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#how-we-use-your-information" className="no-underline hover:underline">How We Use Your Information</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>To process and manage your bookings</li>
                  <li>To communicate with you about your trips</li>
                  <li>To send booking confirmations and reminders</li>
                  <li>To improve our services</li>
                  <li>To comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 id="data-security" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#data-security" className="no-underline hover:underline">Data Security</a>
                </h2>
                <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
              </section>

              <section>
                <h2 id="sharing-your-information" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#sharing-your-information" className="no-underline hover:underline">Sharing Your Information</a>
                </h2>
                <p>We do not sell your personal information. We may share your information with drivers assigned to your booking and third-party service providers who assist us in operating our business.</p>
              </section>

              <section>
                <h2 id="your-rights" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#your-rights" className="no-underline hover:underline">Your Rights</a>
                </h2>
                <p>You have the right to access, correct, or delete your personal information. Contact us at booking@cabschennai.in for any privacy-related requests.</p>
              </section>

              <section>
                <h2 id="contact-us" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#contact-us" className="no-underline hover:underline">Contact Us</a>
                </h2>
                <p>If you have questions about this Privacy Policy, please contact us at:</p>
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

export default PrivacyPolicy;
