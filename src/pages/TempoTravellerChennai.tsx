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

const Footer = lazy(() => import("@/components/Footer"));

const TempoTravellerChennai = () => {
  const currentDate = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/tempo-traveller-chennai";
  const pageTitle = "Tempo Traveller Chennai | 12-26 Seater | ₹25/km";
  const pageDescription = "Hire tempo traveller in Chennai for group travel, weddings, pilgrimages & corporate trips. 12, 14, 17, 20 & 26 seater. AC, push-back seats. Book now!";

  const faqs = [
    { question: "How much does a tempo traveller cost in Chennai?", answer: "Tempo traveller hire in Chennai starts at ₹25/km for a 12-seater. 14-seater costs ₹28/km, 17-seater ₹30/km, and 26-seater ₹35/km. Driver bata ₹500/day extra." },
    { question: "Can I book a tempo traveller for a one-way outstation trip?", answer: "Yes! We offer one-way drop taxi service for tempo travellers. Pay only for one-way distance — no return fare charged. Available for Pondicherry, Tirupati, Bangalore, and all outstation routes." },
    { question: "Is AC available in tempo travellers?", answer: "All our tempo travellers come with AC, push-back reclining seats, music system, charging points, and ample luggage space. We maintain a clean, sanitized fleet." },
    { question: "How to book a tempo traveller in Chennai?", answer: "Book online at cabschennai.in, call +91 84282 97982, or WhatsApp us. Instant confirmation with driver details. We accept UPI, cards, and cash." },
    { question: "Which tempo traveller is best for a group of 15?", answer: "For 15 passengers, we recommend our 17-seater tempo traveller at ₹30/km. It offers comfortable push-back seats with ample legroom and luggage space for everyone." },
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
          lowPrice: "25",
          highPrice: "35",
          priceCurrency: "INR",
          offerCount: "5",
          availability: "https://schema.org/InStock"
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Tempo Traveller Packages",
          numberOfItems: 3,
          itemListElement: [
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "12 Seater Tempo Traveller" }, priceSpecification: { "@type": "PriceSpecification", price: "25", priceCurrency: "INR", unitText: "per km" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "17 Seater Tempo Traveller" }, priceSpecification: { "@type": "PriceSpecification", price: "30", priceCurrency: "INR", unitText: "per km" } },
            { "@type": "Offer", itemOffered: { "@type": "Service", name: "26 Seater Mini Bus" }, priceSpecification: { "@type": "PriceSpecification", price: "35", priceCurrency: "INR", unitText: "per km" } }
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
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5", worstRating: "1", ratingCount: "2450", reviewCount: "1850" },
        review: [
          { "@type": "Review", author: { "@type": "Person", name: "Vijay Krishnan" }, datePublished: "2025-10-18", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Booked a 17-seater tempo traveller for our family pilgrimage to Tirupati. Spacious, clean AC vehicle with push-back seats. Driver was experienced with ghat roads." },
          { "@type": "Review", author: { "@type": "Person", name: "Sangeetha Mohan" }, datePublished: "2025-08-05", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "12-seater tempo traveller for office team outing to Pondicherry. Very comfortable journey, music system worked great. Best group travel cab service in Chennai." },
          { "@type": "Review", author: { "@type": "Person", name: "Balaji Sundaram" }, datePublished: "2025-06-22", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Used their 26-seater mini bus for a wedding guest pickup from Chennai Airport. Professional service, luggage space was ample. Highly recommend for large group transfers." }
        ]
      }
    ]
  }), [currentDate]);

  const vehicles = [
    { seats: "12 Seater", rate: "₹25/km", best: "Small groups, family trips", features: ["AC", "Push-back seats", "Music system"] },
    { seats: "14 Seater", rate: "₹28/km", best: "Medium groups, pilgrimages", features: ["AC", "Push-back seats", "Charging points"] },
    { seats: "17 Seater", rate: "₹30/km", best: "Large groups, corporate", features: ["AC", "Push-back seats", "LCD screen"] },
    { seats: "20 Seater", rate: "₹32/km", best: "Wedding guests, events", features: ["AC", "Reclining seats", "PA system"] },
    { seats: "26 Seater Mini Bus", rate: "₹35/km", best: "Large events, tours", features: ["AC", "Luggage hold", "PA system"] },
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
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
        <script type="application/ld+json">{JSON.stringify(buildFleetItemList(["tempo"], "City Cabs Chennai — Tempo Traveller Fleet"))}</script>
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
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">12 to 26 seater tempo traveller for outstation trips, pilgrimages, weddings & corporate travel. AC, push-back seats, professional drivers.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/?service=fullday#booking"><Car className="w-5 h-5 mr-2" />Book Tempo Traveller</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call: 84282 97982</a></Button>
              </div>
            </div>
          </section>

          {/* Vehicle Options */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Tempo Traveller Fleet & Rates</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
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
                <p>Our tempo travellers are equipped with AC, push-back reclining seats, ample luggage space, charging points, and music systems. Every vehicle is regularly serviced and sanitized for your safety. Our experienced drivers are trained for long-distance outstation routes and handle all highway driving with professionalism. Whether it's a 12-seater for a small group or a 26-seater mini bus for a large event, we have the right tempo traveller for your needs.</p>
                <p>Book your tempo traveller in Chennai for outstation one-way drops starting at ₹25/km, round trips at ₹22/km, and local packages starting at ₹4,500 for 8 hours. NRI and international travelers can pre-book online and pay via UPI, credit card, or cash. Our 24/7 customer support ensures hassle-free group travel from Chennai to any destination in Tamil Nadu, Karnataka, Andhra Pradesh, and Kerala.</p>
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
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Get the best tempo traveller rates in Chennai. Transparent pricing, experienced drivers, AC vehicles.</p>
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
