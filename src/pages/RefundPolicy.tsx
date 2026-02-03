import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import SocialShare from "@/components/SocialShare";
import TimestampBadge from "@/components/TimestampBadge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const RefundPolicy = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/refund-policy",
        "url": "https://cabschennai.in/refund-policy",
        "name": "Refund Policy - City Cabs Chennai",
        "description": "Refund Policy for City Cabs Chennai. Learn about our refund process and timelines.",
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
              "name": "Refund Policy"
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
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/refund-policy#taxiservice",
        "name": "City Cabs Chennai",
        "description": "Reliable taxi and cab service in Chennai for airport transfers, outstation trips, and local travel.",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": { "@type": "City", "name": "Chennai" },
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
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long does it take to receive my refund?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Online payments (Card/UPI) are refunded in 5-7 business days, cash advances via bank transfer in 7-10 business days, and wallet credits are instant."
            }
          },
          {
            "@type": "Question",
            "name": "Will I get a full refund if I cancel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Refund amounts depend on our cancellation policy terms and when the cancellation is made relative to the scheduled pickup time."
            }
          },
          {
            "@type": "Question",
            "name": "Are there any non-refundable charges?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, payment gateway processing fees of 3.5% for card/UPI payments are non-refundable and will be deducted from the refund amount."
            }
          },
          {
            "@type": "Question",
            "name": "How are refunds processed?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Refunds are processed through the same payment method used for the original booking. For cash payments, refunds are made via bank transfer to provided account details."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/refund-policy" />
      <Helmet>
        <title>Refund Policy - City Cabs Chennai</title>
        <meta name="description" content="Refund Policy for City Cabs Chennai. Learn about our refund process and timelines." />
        <meta name="keywords" content="refund policy, refund timeline, City Cabs Chennai, payment refund" />
        <link rel="canonical" href="https://cabschennai.in/refund-policy" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Refund Policy - City Cabs Chennai" />
        <meta property="og:description" content="Refund Policy for City Cabs Chennai. Learn about our refund process and timelines." />
        <meta property="og:url" content="https://cabschennai.in/refund-policy" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Refund Policy - City Cabs Chennai" />
        <meta name="twitter:description" content="Refund Policy for City Cabs Chennai. Learn about our refund process and timelines." />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-8">
            <Breadcrumb className="mb-6">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Refund Policy</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <div className="flex justify-center mb-6">
              <TimestampBadge />
            </div>

            <h1 className="text-4xl font-bold text-foreground mb-8">Refund Policy</h1>
            
            <SocialShare
              url="https://cabschennai.in/refund-policy"
              title="Refund Policy - City Cabs Chennai"
              description="Learn about City Cabs Chennai refund process and timelines."
            />
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 id="refund-eligibility" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#refund-eligibility" className="no-underline hover:underline">Refund Eligibility</a>
                </h2>
                <p>Refunds are processed based on our cancellation policy terms. The refund amount depends on when the cancellation is made relative to the scheduled pickup time.</p>
              </section>

              <section>
                <h2 id="refund-timeline" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#refund-timeline" className="no-underline hover:underline">Refund Timeline</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Online Payment (Card/UPI):</strong> 5-7 business days</li>
                  <li><strong>Cash Advance:</strong> Bank transfer within 7-10 business days</li>
                  <li><strong>Wallet Credits:</strong> Instant credit to your account</li>
                </ul>
              </section>

              <section>
                <h2 id="refund-method" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#refund-method" className="no-underline hover:underline">Refund Method</a>
                </h2>
                <p>Refunds will be processed through the same payment method used for the original booking. For cash payments, refunds will be made via bank transfer to the account details provided.</p>
              </section>

              <section>
                <h2 id="service-issues" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#service-issues" className="no-underline hover:underline">Service Issues</a>
                </h2>
                <p>If you experience service issues such as:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Driver not arriving at pickup location</li>
                  <li>Vehicle condition not meeting standards</li>
                  <li>Significant delays from our end</li>
                </ul>
                <p>Please contact us immediately. We will investigate and may offer a partial or full refund based on the situation.</p>
              </section>

              <section>
                <h2 id="processing-fee" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#processing-fee" className="no-underline hover:underline">Processing Fee</a>
                </h2>
                <p>A payment gateway processing fee of 3.5% (for card/UPI payments) is non-refundable and will be deducted from the refund amount.</p>
              </section>

              <section>
                <h2 id="contact-for-refunds" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#contact-for-refunds" className="no-underline hover:underline">Contact for Refunds</a>
                </h2>
                <p>For refund-related queries, contact us at:</p>
                <p>Email: booking@cabschennai.in<br/>Phone: +91 8428297982</p>
              </section>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default RefundPolicy;
