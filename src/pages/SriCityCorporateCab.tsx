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
      question: "Do you offer monthly corporate cab contracts for Sri City companies?",
      answer:
        "Yes. We onboard Kimberly-Clark, Daikin, LG Electronics, Isuzu and other SEZ tenants on monthly billing with GST invoicing, fixed per-trip rates and a single point of contact. Minimum commitment is 30 trips/month.",
    },
    {
      question: "What is the fare from Chennai Airport (MAA) to Sri City SEZ?",
      answer:
        "Sedan ₹3,000, SUV ₹4,500, Tempo Traveller ₹10,500 — all inclusive of tolls and one-way drop charges. Flight tracking is included free for corporate accounts.",
    },
    {
      question: "Can you handle shift transport for SEZ employees?",
      answer:
        "Yes. We operate sedans, SUVs and 12-seater Tempo Travellers for general/night shifts across Tada, Sri City SEZ and Sullurupeta. Female-employee safe-drop protocol with GPS tracking is standard.",
    },
    {
      question: "Do you provide vehicles for KREA University parent and student transfers?",
      answer:
        "Yes. We are the preferred operator for KREA student MGR Chennai Central transfers — verified drivers, female-employee escort on request, and pre-paid invoicing accepted by parents abroad.",
    },
    {
      question: "Are GST invoices issued for corporate bookings?",
      answer:
        "Every corporate trip ships an automated tax invoice with full GST breakdown. Monthly consolidated invoices are available for accounts payable teams.",
    },
    {
      question: "Can we book a cab from Sri City to Chennai for late-night airport departures?",
      answer:
        "Yes. 24/7 dispatch from Sri City to Chennai Airport — book at least 90 minutes in advance for early-morning departures. SUV recommended for groups with luggage.",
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
            "Corporate cab service for Sri City SEZ — Kimberly-Clark, Daikin, LG, Isuzu, KREA. Monthly contracts, GST invoicing, employee shift transport & airport transfers.",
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
        <title>Sri City Corporate Cab ₹3,000 | SEZ Employee Transport</title>
        <meta
          name="description"
          content="Corporate cab service for Sri City SEZ — Kimberly-Clark, Daikin, LG, Isuzu, KREA. Monthly contracts, GST invoicing, employee shift transport & airport transfers from ₹3,000."
        />
        <meta property="og:title" content="Sri City Corporate Cab | SEZ Employee Transport" />
        <meta
          property="og:description"
          content="Monthly corporate contracts, GST invoicing, SEZ shift transport, airport runs. Trusted by Kimberly-Clark, Daikin, LG Electronics, Isuzu and KREA."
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
          shareDescription="Monthly contracts, GST invoicing, SEZ shift transport, airport runs."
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
                City Cabs Chennai is the preferred corporate cab operator for the Sri City SEZ — running
                shift transport, airport transfers and executive drops for Kimberly-Clark, Daikin, LG Electronics, Isuzu, Kellogg's, PepsiCo, Panasonic, Havells, Thermax,
                Mondelez and KREA University. Monthly contracts with GST invoicing, single point of contact,
                verified drivers and 24/7 dispatch from Chennai to Sri City, Tada and Sullurupeta.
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
                Airport → Sri City · 24/7 available · Trusted by corporate travellers since 2014.
              </p>
            </div>
          </section>

          {/* Trusted-by corporates */}
          <section className="container px-4 py-10 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
              <Building2 className="h-6 w-6 text-primary" /> Trusted by Sri City Corporates
            </h2>
            <p className="text-muted-foreground mb-6" style={{ textAlign: "justify" }}>
              The Sri City SEZ houses over 190 companies across electronics, automotive, FMCG and education.
              We service procurement teams across the zone with consistent pricing, fleet availability and
              audit-clean GST invoicing. The names below reflect the operating environment our drivers
              navigate daily; for any active commercial relationship please contact our corporate desk.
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
                    Female-employee safe-drop protocol with GPS tracking, verified drivers, and shift-anchor
                    pickups within 5 minutes of scheduled time.
                  </p>
                  <p>
                    Our <Link to="/corporate-cab-chennai" className="text-primary underline">Chennai corporate cab</Link> framework extends to Sri City with identical SLAs.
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
                    <Link to="/chennai-to-sri-city-taxi" className="text-primary underline">Chennai to Sri City taxi</Link> page.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Clock className="h-5 w-5 text-primary" /> 24/7 Dispatch &amp; SLA
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Round-the-clock control room, dedicated WhatsApp line for corporate bookings, and
                    guaranteed vehicle replacement within 30 minutes for SEZ shift operations. Monthly
                    consolidated GST invoices delivered to AP teams by the 3rd of every month.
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
                    Automated tax invoice on every completed trip with full GST breakdown, plus monthly
                    consolidated statements for accounts payable.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5">
                  <h3 className="font-semibold mb-2">Verified, Trained Drivers</h3>
                  <p className="text-muted-foreground">
                    Background-checked drivers familiar with SEZ gate protocols, visitor pass procedures and
                    KREA campus access. Female-employee safe-drop included.
                  </p>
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
              <Link to="/chennai-to-sri-city-taxi" className="text-primary underline">Chennai to Sri City Taxi</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/sullurupeta" className="text-primary underline">Sullurupeta Cabs</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/airport-transfers" className="text-primary underline">Airport Transfers</Link>
              <span className="text-muted-foreground">·</span>
              <Link to="/corporate-cab-chennai" className="text-primary underline">Corporate Cab Chennai</Link>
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
