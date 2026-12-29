import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { serializeGraph } from "@/lib/schemaSerializer";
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
          {serializeGraph(structuredData)}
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
                <p>When you accept analytics cookies and request the rate card from our website, we record the request time, download button, referring website or campaign source, device type, browser, operating system, language, timezone and screen size. Optional network location hints may supply an approximate city, region or country; these are unverified and may be unavailable. We do not collect your name, contact number, business name or IP address for this feature. Requests are visible only to our administrators; the first 20 tracked requests generate an email to our business inbox through our existing email service. A request is not proof that a file was saved, and direct PDF links, blockers, declined consent and preview activity are not counted. We honour Do Not Track and Global Privacy Control for this tracking.</p>
                <p>Google Analytics measures usage and campaign activity, subject to your cookie choice. Our website also uses Google Maps for place search and maps, and stores booking and enquiry information in Lovable Cloud to provide our services. Our assistants process the questions you submit to help with cab enquiries.</p>
                <p>Lovable collects visitor analytics for us without cookies or storing anything on your device, keeping IP addresses or identifying visitors. It records pages visited, referring sources, country, browser, operating system, device type, time on page, page speed, errors and clicks. Detailed data is kept for 90 days and daily summaries for a year. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy</a> explains how it handles this data. We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor, whatever you choose on our cookie banner: pages visited, time on page, page speed and errors. This uses no cookies and does not identify you.</p>
                <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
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
