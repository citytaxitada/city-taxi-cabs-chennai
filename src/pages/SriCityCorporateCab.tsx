import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Building2, Briefcase, Plane, Clock, Phone, MapPin, CheckCircle, Users } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

// Dedicated commercial cluster page for Sri City corporate/employee transport.
// Distinct content from /sri-city (consumer-focused) — this page targets B2B
// procurement, SEZ employee shuttles, and airport-corporate routing.
const SriCityCorporateCab = () => {
  const today = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/sri-city-corporate-cab";

  const corporates = [
    { name: "Kimberly-Clark", note: "Personal-care manufacturing — shift transport & vendor drops" },
    { name: "Daikin India", note: "AC manufacturing — engineer & vendor pickups" },
    { name: "Isuzu Motors India", note: "Automotive plant — corporate guest transfers" },
    { name: "Kellogg's", note: "FMCG plant — audit & client visits" },
    { name: "Mondelez (Cadbury)", note: "Confectionery — head-office & airport runs" },
    { name: "Colgate-Palmolive", note: "Personal care — supplier & executive transport" },
    { name: "KREA University", note: "Student & faculty MGR Central transfers, parent visits" },
    { name: "Pepsico", note: "Beverages — vendor & corporate hospitality drops" },
  ];

  const faqs = [
    {
      question: "What is the fare from Chennai Airport (MAA) to Sri City SEZ?",
      answer:
        "Sedan ₹3,000, SUV ₹4,500, Tempo Traveller ₹10,500 — all inclusive of tolls and one-way drop charges. Flight tracking is included free for corporate accounts.",
    },
    {
      question: "Can you handle shift transport for SEZ employees?",
      answer:
        "Yes. Sedans, SUVs and 12+1 Tempo Travellers can be arranged for general and night shifts across Tada, Sri City SEZ and Sullurupeta, subject to advance booking and vehicle confirmation.",
    },
    {
      question: "Do you provide vehicles for KREA University parent and student transfers?",
      answer:
        "Yes. Krea University student and parent transfers between MGR Chennai Central and Sri City can be arranged at the published fixed fare.",
    },
    {
      question: "Are GST invoices issued for corporate bookings?",
      answer:
        "GST invoices available on request.",
    },
    {
      question: "Can we book a cab from Sri City to Chennai for late-night airport departures?",
      answer:
        "Yes. 24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support. SUV/MPV or Tempo Traveller options may suit groups with luggage.",
    },
  ];

  const schemaGraph = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: "Sri City Corporate Cab",
          description:
            "Arrange Sri City corporate cabs for employee shifts, factory visits, executive travel and airport drops. GST invoices available on request.",
          isPartOf: { "@id": "https://cabschennai.in/#website" },
          datePublished: "2024-06-01",
          dateModified: today,
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
            { "@type": "ListItem", position: 2, name: "Services", item: "https://cabschennai.in/services" },
            { "@type": "ListItem", position: 3, name: "Sri City Corporate Cab", item: pageUrl },
          ],
        },
        {
          "@type": "Service",
          "@id": `${pageUrl}#service`,
          name: "Sri City Corporate Cab Service",
          serviceType: "Corporate Transport",
          provider: { "@id": "https://cabschennai.in/#localbusiness" },
          areaServed: [
            { "@type": "Place", name: "Sri City SEZ" },
            { "@type": "Place", name: "Tada" },
            { "@type": "Place", name: "Sullurupeta" },
            { "@type": "Place", name: "Chennai" },
          ],
          audience: {
            "@type": "BusinessAudience",
            audienceType: "SEZ tenants, manufacturing units, universities",
          },
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
      ],
    }),
    [today],
  );

  return (
    <>
      <SEOHead path="/sri-city-corporate-cab" dateModified={today} />
      <Helmet>
        <title>Sri City Corporate Cab | SEZ & Employee Transport</title>
        <meta
          name="description"
          content="Arrange Sri City corporate cabs for employee shifts, factory visits, executive travel and airport drops. GST invoices available on request."
        />
        <meta property="og:title" content="Sri City Corporate Cab | SEZ & Employee Transport" />
        <meta
          property="og:description"
          content="Corporate cab service for Sri City SEZ — GST invoices on request, employee shift transport and airport transfers from ₹3,000."
        />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Services", href: "/services" },
            { label: "Sri City Corporate Cab" },
          ]}
          shareUrl={pageUrl}
          shareTitle="Sri City Corporate Cab | SEZ Employee Transport"
          shareDescription="GST invoices on request, SEZ shift transport, airport runs."
        />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
            <div className="container px-4 max-w-5xl">
              <Badge className="mb-3 bg-primary text-primary-foreground">
                <Briefcase className="h-3 w-3 mr-1" /> Corporate Transport · B2B
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">
                Sri City <span className="text-primary">Corporate Cab</span> &amp; SEZ Employee Transport
              </h1>
              <p className="text-lg text-muted-foreground" style={{ textAlign: "justify" }}>
                City Cabs Chennai arranges shift transport, airport transfers and executive drops to Sri City SEZ addresses and the Krea University campus. Named Sri City businesses are destination context only and do not imply a client relationship. GST invoices available on request.
              </p>
              <div className="flex flex-wrap gap-3 mt-6">
                <Button size="lg" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="h-4 w-4 mr-2" /> Call 84282 97982
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/contact?intent=corporate-sricity">Request Corporate Quote</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                Starting from <strong className="text-primary">₹3,000</strong> · Sedan one-way Chennai
                Airport → Sri City · 24/7 service on advance booking.
              </p>
            </div>
          </section>

          {/* Trusted-by corporates */}
          <section className="container px-4 py-10 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
              <Building2 className="h-6 w-6 text-primary" /> Sri City Corporate Destinations
            </h2>
            <p className="text-muted-foreground mb-6" style={{ textAlign: "justify" }}>
              The Sri City SEZ houses over 190 companies across electronics, automotive, FMCG and education.
              We service procurement teams across the zone with consistent pricing, fleet availability and
              audit-clean GST invoicing. The names below describe destination context only and do not imply a client or contractual relationship.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {corporates.map((c) => (
                <Card key={c.name}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold">{c.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">{c.note}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* What we operate */}
          <section className="container px-4 py-10 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Corporate Services We Operate</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Plane className="h-5 w-5 text-primary" /> Airport ↔ Sri City Transfers
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Fixed one-way fares between Chennai International Airport (MAA) and the Sri City SEZ
                    gates — Sedan ₹3,000, SUV ₹4,500, Tempo Traveller ₹10,500. Flight tracking included,
                    meet-and-greet at arrivals, and pre-paid for corporate accounts and overseas visitors.
                  </p>
                  <p>
                    See also our <Link to="/airport-transfers" className="text-primary underline">airport transfer service</Link> for full fleet and timing windows.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Users className="h-5 w-5 text-primary" /> SEZ Employee Shift Transport
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    General and night-shift routing across Tada, Sri City SEZ, Gummidipoondi and Sullurupeta.
                    Pickup rosters, passenger contacts and vehicle requirements are confirmed before travel.
                  </p>
                  <p>
                    See our <Link to="/corporate-cab-chennai" className="text-primary underline">Chennai corporate cab</Link> service for additional booking options.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MapPin className="h-5 w-5 text-primary" /> Chennai ↔ Sri City One-Way &amp; Round Trip
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Vendor visits, audit trips and executive drops between Chennai and Sri City. NH16
                    expressway routing keeps the trip at ~2 hours door to door. See live fares on the{" "}
                    <Link to="/chennai-to-sricity-taxi" className="text-primary underline">Chennai to Sri City taxi</Link> page.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Clock className="h-5 w-5 text-primary" /> Service &amp; Support Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support. GST invoices available on request.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Why we win this corridor */}
          <section className="container px-4 py-10 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Sri City Procurement Teams Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">GST-Ready Invoicing</h3>
                  <p className="text-muted-foreground">
                    GST invoices available on request.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">Booking Coordination</h3>
                  <p className="text-muted-foreground">Pickup rosters, passenger contacts and vehicle requirements are confirmed before travel.</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">Predictable Fleet Mix</h3>
                  <p className="text-muted-foreground">
                    Dedicated sedans, SUVs and 12-seater Tempo Travellers on the Chennai–Sri City corridor —
                    no surge pricing, no last-minute cancellations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* FAQ */}
          <section className="container px-4 py-10 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Corporate Cab FAQs — Sri City</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">{f.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          {/* Related */}
          <section className="container px-4 py-10 max-w-5xl">
            <h2 className="text-xl md:text-2xl font-bold mb-4">Related Pages</h2>
            <div className="flex flex-wrap gap-3 text-sm">
              <Link to="/sri-city" className="text-primary underline">Sri City Cabs &amp; Tada Taxi</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/chennai-to-sricity-taxi" className="text-primary underline">Chennai to Sri City Taxi</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sullurupeta" className="text-primary underline">Sullurupeta Cabs</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/airport-transfers" className="text-primary underline">Airport Transfers</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/corporate-cab-chennai" className="text-primary underline">Corporate Cab Chennai</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sricity-to-chennai-taxi" className="text-primary underline">Sri City to Chennai Taxi</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sri-city-employee-transport" className="text-primary underline">Employee Transport</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/chennai-airport-to-sri-city" className="text-primary underline">Chennai Airport to Sri City</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sri-city-airport-transfer" className="text-primary underline">Sri City Airport Transfer</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sri-city-vendor-transport" className="text-primary underline">Vendor Transport</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sri-city-factory-visit-taxi" className="text-primary underline">Factory Visit Taxi</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sri-city-executive-cab" className="text-primary underline">Executive Cab</Link>
            </div>
          </section>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default SriCityCorporateCab;
