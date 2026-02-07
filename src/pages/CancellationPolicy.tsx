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

const CancellationPolicy = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/cancellation-policy",
        url: "https://cabschennai.in/cancellation-policy",
        name: "Cancellation Policy - City Cabs Chennai",
        description:
          "Cancellation Policy for City Cabs Chennai bookings. Learn about our cancellation terms and charges.",
        inLanguage: "en-IN",
        datePublished: "2024-01-15",
        dateModified: "2025-12-18",
        isPartOf: {
          "@type": "WebSite",
          "@id": "https://cabschennai.in",
          name: "City Cabs Chennai",
          url: "https://cabschennai.in",
        },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://cabschennai.in",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Cancellation Policy",
            },
          ],
        },
        publisher: {
          "@type": "Organization",
          "@id": "https://cabschennai.in/#organization",
          name: "City Cabs Chennai",
          url: "https://cabschennai.in",
          logo: {
            "@type": "ImageObject",
            url: "https://cabschennai.in/city-cabs-logo.webp",
          },
          contactPoint: {
            "@type": "ContactPoint",
            telephone: "+91-8428297982",
            contactType: "Customer Service",
            email: "booking@cabschennai.in",
            availableLanguage: ["en", "ta"],
          },
        },
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can I cancel my booking for free?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, bookings can be cancelled free of charge up to 24 hours before the scheduled pickup time. No charges apply for cancellations made 6-24 hours before pickup."
            }
          },
          {
            "@type": "Question",
            "name": "What are the cancellation charges?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Cancellation charges are: 0% for 6-24 hours before pickup, 10% for less than 6 hours before pickup, and 25% for no-show."
            }
          },
          {
            "@type": "Question",
            "name": "How do I cancel my booking?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To cancel your booking, contact us immediately at +91 8428297982 or email booking@cabschennai.in with your booking reference number."
            }
          },
          {
            "@type": "Question",
            "name": "What happens if the driver cancels?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "If we cancel your booking due to unavailability or any reason from our side, you will receive a full refund within 5-7 business days."
            }
          }
        ]
      }
    ],
  };

  return (
    <>
      <SEOHead path="/cancellation-policy" />
      <Helmet>
        <title>Cancellation Policy - City Cabs Chennai</title>
        <meta
          name="description"
          content="Cancellation Policy for City Cabs Chennai bookings. Learn about our cancellation terms and charges."
        />
        <meta name="keywords" content="cancellation policy, refund, City Cabs Chennai, booking cancellation" />
        <link rel="canonical" href="https://cabschennai.in/cancellation-policy" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Cancellation Policy - City Cabs Chennai" />
        <meta
          property="og:description"
          content="Cancellation Policy for City Cabs Chennai bookings. Learn about our cancellation terms and charges."
        />
        <meta property="og:url" content="https://cabschennai.in/cancellation-policy" />
        <meta property="og:site_name" content="City Cabs Chennai" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="Cancellation Policy - City Cabs Chennai" />
        <meta
          name="twitter:description"
          content="Cancellation Policy for City Cabs Chennai bookings. Learn about our cancellation terms and charges."
        />

        {/* Structured Data */}
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow bg-background">
          <div className="container mx-auto px-4 py-6">
            <Breadcrumb className="mb-4">
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/">Home</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Cancellation Policy</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>

            <div className="flex justify-center mb-4">
              <TimestampBadge />
            </div>

            <h1 className="text-4xl font-bold text-foreground mb-6">Cancellation Policy</h1>

            <SocialShare
              url="https://cabschennai.in/cancellation-policy"
              title="Cancellation Policy - City Cabs Chennai"
              description="Learn about City Cabs Chennai cancellation terms and charges."
            />

            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 id="free-cancellation" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#free-cancellation" className="no-underline hover:underline">Free Cancellation</a>
                </h2>
                <p>Bookings can be cancelled free of charge up to 24 hours before the scheduled pickup time.</p>
              </section>

              <section>
                <h2 id="cancellation-charges" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#cancellation-charges" className="no-underline hover:underline">Cancellation Charges</a>
                </h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>
                    <strong>12-24 hours before pickup:</strong> 0% of the total fare
                  </li>
                  <li>
                    <strong>6-12 hours before pickup:</strong> 0% of the total fare
                  </li>
                  <li>
                    <strong>Less than 6 hours before pickup:</strong> 10% of the total fare
                  </li>
                  <li>
                    <strong>No-show:</strong> 25% of the total fare
                  </li>
                </ul>
              </section>

              <section>
                <h2 id="how-to-cancel" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#how-to-cancel" className="no-underline hover:underline">How to Cancel</a>
                </h2>
                <p>To cancel your booking, please contact us immediately at:</p>
                <p>
                  Phone: +91 8428297982
                  <br />
                  Email: booking@cabschennai.in
                </p>
                <p>Please provide your booking reference number when cancelling.</p>
              </section>

              <section>
                <h2 id="driver-cancellation" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#driver-cancellation" className="no-underline hover:underline">Driver Cancellation</a>
                </h2>
                <p>
                  If we cancel your booking due to unavailability of vehicles or any other reason from our side, you
                  will receive a full refund within 5-7 business days.
                </p>
              </section>

              <section>
                <h2 id="force-majeure" className="text-2xl font-semibold text-foreground mb-4 group">
                  <a href="#force-majeure" className="no-underline hover:underline">Force Majeure</a>
                </h2>
                <p>
                  In case of circumstances beyond our control (natural disasters, strikes, etc.), both parties may
                  cancel without penalty.
                </p>
              </section>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default CancellationPolicy;
