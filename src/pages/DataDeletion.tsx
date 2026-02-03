import { Helmet } from "react-helmet";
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
import { Trash2, Clock, Mail, Shield, FileText, CheckCircle } from "lucide-react";

const DataDeletion = () => {
  const pageUrl = "https://cabschennai.in/data-deletion";
  const pageTitle = "Data Deletion Policy - City Cabs Chennai";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        "url": pageUrl,
        "name": pageTitle,
        "description": "Learn how to request deletion of your personal data from City Cabs Chennai. We respect your privacy and provide clear data deletion procedures.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "breadcrumb": { "@id": `${pageUrl}#breadcrumb` },
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18"
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in" },
          { "@type": "ListItem", "position": 2, "name": "Data Deletion Policy" }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": "https://cabschennai.in/og-image.jpg",
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-8428297982",
          "contactType": "customer service",
          "email": "booking@cabschennai.in"
        }
      },
      {
        "@type": "TaxiService",
        "@id": `${pageUrl}#taxiservice`,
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
            "name": "How do I request deletion of my personal data?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can request data deletion by emailing booking@cabschennai.in with the subject 'Data Deletion Request'. Include your registered phone number or email for verification."
            }
          },
          {
            "@type": "Question",
            "name": "What data will be deleted?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Upon request, we will delete your personal information including name, contact details, booking history, and any stored preferences. Some data may be retained for legal compliance."
            }
          },
          {
            "@type": "Question",
            "name": "How long does data deletion take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We process data deletion requests within 30 days. You will receive a confirmation email once the deletion is complete."
            }
          },
          {
            "@type": "Question",
            "name": "Can I recover my data after deletion?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, once your data is deleted, it cannot be recovered. Please ensure you have any necessary information before requesting deletion."
            }
          },
          {
            "@type": "Question",
            "name": "What data is retained after deletion?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For legal and accounting purposes, we may retain anonymized transaction records and invoices as required by Indian tax laws for up to 7 years."
            }
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/data-deletion" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content="Request deletion of your personal data from City Cabs Chennai. Clear procedures for data removal, privacy protection, and GDPR compliance." />
        <meta name="keywords" content="data deletion, privacy, personal data removal, GDPR, data protection, City Cabs Chennai" />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content="Learn how to request deletion of your personal data from City Cabs Chennai." />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content="Request deletion of your personal data from City Cabs Chennai." />
        <script type="application/ld+json">{JSON.stringify(structuredData)}</script>
      </Helmet>

      <Header />

      <main className="min-h-screen bg-background">
        <div className="container px-4 py-8 max-w-4xl mx-auto">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Data Deletion Policy</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <div className="flex justify-center mb-6">
            <TimestampBadge />
          </div>

          <article className="prose prose-sm max-w-none">
            <h1 className="text-3xl font-bold mb-6 flex items-center gap-3">
              <Trash2 className="h-8 w-8 text-primary" />
              Data Deletion Policy
            </h1>

            <p className="text-muted-foreground mb-8">
              At City Cabs Chennai, we respect your privacy and your right to control your personal data. 
              This page explains how you can request the deletion of your data from our systems.
            </p>

            <section id="how-to-request" className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <a href="#how-to-request" className="hover:text-primary">
                  <Mail className="h-5 w-5 text-primary" />
                </a>
                How to Request Data Deletion
              </h2>
              <div className="bg-card border rounded-lg p-6">
                <p className="mb-4">To request deletion of your personal data, please:</p>
                <ol className="list-decimal pl-6 space-y-2">
                  <li>Send an email to <a href="mailto:booking@cabschennai.in" className="text-primary hover:underline font-semibold">booking@cabschennai.in</a></li>
                  <li>Use the subject line: <strong>"Data Deletion Request"</strong></li>
                  <li>Include your registered phone number or email address for verification</li>
                  <li>Optionally specify if you want partial or complete data deletion</li>
                </ol>
              </div>
            </section>

            <section id="what-gets-deleted" className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <a href="#what-gets-deleted" className="hover:text-primary">
                  <FileText className="h-5 w-5 text-primary" />
                </a>
                What Data Will Be Deleted
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-card border rounded-lg p-4">
                  <h3 className="font-semibold text-green-600 mb-2 flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Data We Will Delete
                  </h3>
                  <ul className="text-sm space-y-1">
                    <li>• Personal name and contact details</li>
                    <li>• Phone number and email address</li>
                    <li>• Booking history and preferences</li>
                    <li>• Saved addresses and locations</li>
                    <li>• Communication history</li>
                    <li>• WhatsApp chat data (if applicable)</li>
                  </ul>
                </div>
                <div className="bg-card border rounded-lg p-4">
                  <h3 className="font-semibold text-amber-600 mb-2 flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Data Retained for Legal Compliance
                  </h3>
                  <ul className="text-sm space-y-1">
                    <li>• Anonymized transaction records</li>
                    <li>• Tax invoices (as per Indian law)</li>
                    <li>• Financial records (up to 7 years)</li>
                    <li>• Dispute resolution records</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="timeline" className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <a href="#timeline" className="hover:text-primary">
                  <Clock className="h-5 w-5 text-primary" />
                </a>
                Deletion Timeline
              </h2>
              <div className="bg-card border rounded-lg p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-primary">30</span>
                  </div>
                  <div>
                    <p className="font-semibold">Days to Process</p>
                    <p className="text-sm text-muted-foreground">We will process your request within 30 days</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm">
                  <li><strong>Day 1-3:</strong> Request verification and acknowledgment</li>
                  <li><strong>Day 4-20:</strong> Data identification and removal from systems</li>
                  <li><strong>Day 21-30:</strong> Final verification and confirmation email</li>
                </ul>
              </div>
            </section>

            <section id="important-notes" className="mb-8">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <a href="#important-notes" className="hover:text-primary">
                  <Shield className="h-5 w-5 text-primary" />
                </a>
                Important Notes
              </h2>
              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-6">
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600">⚠️</span>
                    <span><strong>Irreversible:</strong> Once deleted, your data cannot be recovered.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600">⚠️</span>
                    <span><strong>Active Bookings:</strong> Please complete or cancel any active bookings before requesting deletion.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-600">⚠️</span>
                    <span><strong>Account Access:</strong> After deletion, you will lose access to booking history and saved preferences.</span>
                  </li>
                </ul>
              </div>
            </section>

            <section id="contact" className="mb-8">
              <h2 className="text-xl font-semibold mb-4">Contact Us</h2>
              <div className="bg-card border rounded-lg p-6">
                <p className="mb-4">For any questions about data deletion or privacy:</p>
                <ul className="space-y-2">
                  <li><strong>Email:</strong> <a href="mailto:booking@cabschennai.in" className="text-primary hover:underline">booking@cabschennai.in</a></li>
                  <li><strong>Phone:</strong> <a href="tel:+918428297982" className="text-primary hover:underline">+91 8428297982</a></li>
                  <li><strong>WhatsApp:</strong> <a href="https://wa.me/918428297982" className="text-primary hover:underline">Chat with us</a></li>
                </ul>
              </div>
            </section>

            <p className="text-xs text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </article>

          <div className="mt-8 pt-6 border-t">
            <SocialShare url={pageUrl} title={pageTitle} description="Request deletion of your personal data from City Cabs Chennai." />
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default DataDeletion;
