import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { buildFleetItemList } from "@/data/fleetSchemas";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Car, Phone, Users, Briefcase, Shield, Clock, MapPin, CheckCircle } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";

const Footer = lazy(() => import("@/components/Footer"));

const TempoTravellerChennai = () => {
  const currentDate = SITE_CONTENT_REVISED;
  const pageUrl = "https://cabschennai.in/tempo-traveller-chennai";
  const pageTitle = "Tempo Traveller Chennai ₹25/km | 12+1 Seater AC 24/7";
  const pageDescription = "Tempo Traveller hire in Chennai — 12+1 AC, ₹25/km round trip, ₹1,000/day driver bata. 18+1, 21+1 and 24+1 on demand, subject to availability.";

  const faqs = [
    { question: "How much does a tempo traveller cost in Chennai?", answer: "A 12+1 Tempo Traveller is ₹25/km on a round trip, with driver bata ₹1,000/day. One-way Tempo trips are calculated automatically as a round trip. On outstation trips, toll, parking and permit are extra at actuals. The Chennai local 8 hr / 80 km package is ₹7,000 and the 12 hr / 120 km package is ₹10,500. 18+1, 21+1 and 24+1 Tempo Travellers are available on demand, subject to availability, and are quoted on request." },
    { question: "Can I book a tempo traveller for a one-way outstation trip?", answer: "Yes. One-way Tempo Traveller trips are priced automatically as a round trip at ₹25/km plus ₹1,000/day driver bata. Owner-published fixed fares (for example Chennai to Bangalore ₹21,500, all-inclusive) apply where a route has one." },
    { question: "Is AC available in tempo travellers?", answer: "All our tempo travellers come with AC, push-back reclining seats, music system, charging points, and ample luggage space. We maintain a clean, sanitized fleet." },
    { question: "How to book a tempo traveller in Chennai?", answer: "Book online at cabschennai.in, call +91 84282 97982, or WhatsApp us. Instant confirmation with driver details. We accept UPI, cards, and cash." },
    { question: "Which tempo traveller is best for a group of 15?", answer: "For 15 passengers, request an 18+1 Tempo Traveller. Larger configurations (18+1, 21+1 and 24+1) are available on demand, subject to availability, and are quoted on request." },
    { question: "Do you provide tempo travellers for wedding transport?", answer: "Yes! We offer decorated and non-decorated tempo travellers for wedding guest transport, reception pickups, and wedding processions across Chennai and outstation." },
  ];

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        dateModified: currentDate,
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".speakable-intro"]
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://cabschennai.in/services" },
          { "@type": "ListItem", position: 3, name: "Tempo Traveller", item: pageUrl }
        ]
      },
      {
        "@type": ["TaxiService", "Service"],
        name: "Tempo Traveller Hire Chennai - City Cabs",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Tempo Traveller Rental",
        areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "State", name: "Tamil Nadu" }],
        offers: {
          "@type": "AggregateOffer",
          lowPrice: "24",
          highPrice: "24",
          priceCurrency: "INR",
          offerCount: "1",
          availability: "https://schema.org/InStock"
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tempo Traveller Packages",
          numberOfItems: 2,
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "12+1 Tempo Traveller — round trip" }, priceSpecification: { "@type": "PriceSpecification", price: "24", priceCurrency: "INR", unitText: "per km" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "12+1 Tempo Traveller — Chennai local 8 hr / 80 km" }, price: "7000", priceCurrency: "INR" }
          ]
        }
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } }))
      },
      {
        "@type": "LocalBusiness",
        name: "City Cabs Chennai",
        telephone: "+918428297982",
        priceRange: "₹₹",
      }
    ]
  }), [currentDate]);

  const vehicles = [
    { seats: "12+1 (standard)", rate: "₹25/km round trip", best: "Groups up to 12, outstation & pilgrimages", features: ["Driver bata ₹1,000/day", "One-way calculated as round trip", "Local 8 hr / 80 km ₹7,000", "Toll, parking, permit at actuals (outstation)"] },
    { seats: "18+1 (on demand)", rate: "On request", best: "Larger groups, weddings", features: ["Subject to availability", "Quoted before confirmation"] },
    { seats: "21+1 (on demand)", rate: "On request", best: "Mid-size groups, pilgrimages", features: ["Subject to availability", "Quoted before confirmation"] },
    { seats: "24+1 (on demand)", rate: "On request", best: "Large events, tours", features: ["Subject to availability", "Quoted before confirmation"] },
  ];

  return (
    <>
      <SEOHead path="/tempo-traveller-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="tempo traveller Chennai, tempo traveller hire Chennai, 12 seater tempo traveller, minibus rental Chennai, group travel cab Chennai, tempo traveller booking, mini bus hire Chennai, 17 seater tempo traveller Chennai, tempo traveller for outstation, tempo traveller near me" />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
        <script type="application/ld+json">{serializeGraph(buildFleetItemList(["tempo"], "City Cabs Chennai — Tempo Traveller Fleet"))}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Tempo Traveller" }]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><Users className="w-4 h-4 mr-1" />Group Travel Specialist</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Tempo Traveller Hire in Chennai</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">12+1 Tempo Traveller (18+1, 21+1 and 24+1 on demand) for outstation trips, pilgrimages, weddings & corporate travel. AC, push-back seats, driver and vehicle details shared before pickup.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/?service=fullday#booking" rel="nofollow"><Car className="w-5 h-5 mr-2" />Book Tempo Traveller</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call: 84282 97982</a></Button>
              </div>
            </div>
          </section>

          {/* Vehicle Options */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Tempo Traveller Fleet & Rates</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {vehicles.map((v, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-bold text-lg">{v.seats}</h3>
                        <Badge className="bg-primary text-primary-foreground">{v.rate}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">Best for: {v.best}</p>
                      <div className="space-y-1">
                        {v.features.map((f, j) => (
                          <div key={j} className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-primary" />{f}</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Why Choose */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Hire a Tempo Traveller from City Cabs Chennai?</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Hiring a tempo traveller in Chennai is the smartest choice for group travel. Whether you're planning a family pilgrimage to Tirupati, a corporate team outing to Pondicherry, or a wedding guest transfer, our tempo traveller fleet offers spacious, comfortable, and affordable group travel across Tamil Nadu and South India. With City Cabs Chennai, you get transparent per-km pricing with no hidden charges — what we quote is what you pay.</p>
                <p>Our tempo travellers are equipped with AC, push-back reclining seats, ample luggage space, charging points, and music systems. Every vehicle is regularly serviced and sanitized for your safety. Our drivers are trained for long-distance outstation routes and handle all highway driving with professionalism. Whether it's a 12-seater for a small group or a 24-seater for a large event, we have the right tempo traveller for your needs.</p>
                <p>Book your tempo traveller in Chennai for outstation round trips at ₹25/km (one-way calculated automatically as a round trip), and the 8 hr / 80 km local package at ₹7,000. NRI and international travelers can pre-book online and pay via UPI, credit card, or cash. 24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support. Service covers Tamil Nadu, Karnataka, Andhra Pradesh and Puducherry, plus one-way drops into Kerala.</p>
              </div>
            </div>
          </section>

          {/* Popular Routes */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Popular Tempo Traveller Routes from Chennai</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {["Pondicherry", "Tirupati", "Bangalore", "Madurai", "Ooty", "Rameswaram", "Kodaikanal", "Mahabalipuram", "Vellore"].map(dest => (
                  <div key={dest} className="flex items-center gap-2 p-3 bg-background rounded-lg border">
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm font-medium">Chennai to {dest}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Tempo Traveller Chennai — FAQs</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border rounded-lg px-6 bg-card">
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* CTA */}
          <section className="py-12 bg-gradient-to-r from-primary/10 to-secondary/10 text-center">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Book Your Tempo Traveller?</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Get the best tempo traveller rates in Chennai. Transparent pricing, drivers, AC vehicles.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" asChild><Link to="/#booking">Book Now</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-4 h-4 mr-2" />+91 8428297982</a></Button>
              </div>
            </div>
          </section>
        </main>
        <Suspense fallback={<div className="h-64 bg-card" />}><Footer /></Suspense>
      </div>
    </>
  );
};

export default TempoTravellerChennai;
