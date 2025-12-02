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
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Terms & Conditions - City Cabs Chennai</title>
        <meta name="description" content="Terms and Conditions for using City Cabs Chennai services. Read our terms before booking." />
        <meta name="keywords" content="terms and conditions, terms of service, City Cabs Chennai, booking terms, legal terms" />
        <link rel="canonical" href="https://cabschennai.in/terms-conditions" />
        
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
                  <BreadcrumbPage>Terms & Conditions</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            
            <h1 className="text-4xl font-bold text-foreground mb-8">Terms & Conditions</h1>
            
            <article className="prose prose-lg max-w-none text-foreground/90 space-y-6">
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Acceptance of Terms</h2>
                <p>By booking a cab through City Cabs Chennai, you agree to be bound by these Terms and Conditions. Please read them carefully before making a reservation.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Booking and Payment</h2>
                <ul className="list-disc pl-6 space-y-2">
                  <li>All bookings are subject to availability</li>
                  <li>Payment can be made via cash, card, or UPI</li>
                  <li>Card/UPI payments include a 3.5% gateway fee</li>
                  <li>Advance payment may be required for long-distance trips</li>
                  <li>All prices are in Indian Rupees (INR)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Customer Responsibilities</h2>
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
                <h2 className="text-2xl font-semibold text-foreground mb-4">Liability and Insurance</h2>
                <p>All vehicles are insured as per Indian motor vehicle laws. City Cabs Chennai is not liable for:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Personal belongings left in vehicles</li>
                  <li>Delays due to traffic, weather, or road conditions</li>
                  <li>Indirect or consequential damages</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Baggage Policy</h2>
                <p>Standard baggage allowance is included in the fare. Excess baggage may incur additional charges. We are not responsible for damage to baggage during the trip unless proven to be due to our negligence.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Modifications and Amendments</h2>
                <p>City Cabs Chennai reserves the right to modify these terms at any time. Changes will be effective immediately upon posting on our website.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Governing Law</h2>
                <p>These terms are governed by the laws of India. Any disputes will be subject to the exclusive jurisdiction of courts in Chennai, Tamil Nadu.</p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Contact Information</h2>
                <p>For questions about these terms, contact us at:</p>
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

export default TermsConditions;
