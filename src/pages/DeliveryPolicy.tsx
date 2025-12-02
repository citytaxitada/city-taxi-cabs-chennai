import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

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
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Service Delivery Policy - City Cabs Chennai</title>
        <meta name="description" content="Service Delivery Policy for City Cabs Chennai. Learn about our commitment to timely and quality service." />
        <meta name="keywords" content="delivery policy, service standards, City Cabs Chennai, pickup time, service quality" />
        <link rel="canonical" href="https://cabschennai.in/delivery-policy" />
        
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
                  <BreadcrumbPage>Service Delivery Policy</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <h1 className="text-4xl font-bold text-foreground mb-8">Service Delivery Policy</h1>
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Service Commitment</h2>
                <p>City Cabs Chennai is committed to providing timely and reliable cab services. Our drivers arrive at the designated pickup location at the scheduled time.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Booking Confirmation</h2>
                <p>Once you complete your booking, you will receive:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Instant booking confirmation via email and SMS</li>
                  <li>Driver details 24 hours before pickup (name, phone, vehicle details)</li>
                  <li>Reminder notification 3 hours before pickup time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Pickup Standards</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Airport Transfers:</strong> Driver will arrive 15 minutes before scheduled time</li>
                  <li><strong>Outstation Trips:</strong> Driver will arrive at exact scheduled time</li>
                  <li><strong>Local Packages:</strong> Driver will arrive within 10-15 minutes of scheduled time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Vehicle Quality</h2>
                <p>All our vehicles are:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Well-maintained and regularly serviced</li>
                  <li>Clean and sanitized before each trip</li>
                  <li>Equipped with air conditioning</li>
                  <li>Insured and compliant with transport regulations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Delays and Changes</h2>
                <p>If there are any delays or changes from our side, we will notify you immediately via phone or SMS. In case of significant delays, you may choose to cancel without penalty.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Customer Support</h2>
                <p>Our 24/7 customer support is available to assist you during your journey:</p>
                <p>Phone: +91 8428297982<br/>Email: booking@cabschennai.in</p>
              </section>
            </article>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default DeliveryPolicy;
