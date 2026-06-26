import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Car, Phone, Briefcase, Shield, Clock, CheckCircle, Building2, Users } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const CorporateCabChennai = () => {
  const currentDate = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/corporate-cab-chennai";
  const pageTitle = "Corporate Cab Chennai | Monthly Pass · GST · 4.8★";
  const pageDescription = "Corporate cab service in Chennai for employee transport, client meetings & business travel. Monthly packages, dedicated drivers. GST invoice. Book now!";

  const faqs = [
    { question: "Do you offer monthly corporate cab packages in Chennai?", answer: "Yes! We offer monthly cab packages starting at ₹18,000/month for sedans. Includes dedicated driver, fixed routes, and GST-compliant invoicing for your company." },
    { question: "Can you provide cabs for employee transport from IT parks?", answer: "Absolutely. We serve all major IT corridors — OMR, Sholinganallur, Porur, Guindy, and Ambattur. Dedicated pick-up/drop service for shift timings including night shifts." },
    { question: "Do you issue GST invoices for corporate bookings?", answer: "Yes, all corporate bookings include GST-compliant invoices. We provide monthly consolidated invoices for easy accounting and expense claims." },
    { question: "What vehicles are available for corporate travel?", answer: "Sedan (Swift Dzire, Honda Amaze), SUV (Innova Crysta), and Tempo Traveller for group transfers. All vehicles are clean, AC, and GPS-tracked." },
    { question: "How do I set up a corporate account with City Cabs?", answer: "Call +91 84282 97982 or email booking@cabschennai.in. We'll assign a dedicated account manager, set up billing terms, and onboard your company within 24 hours." },
  ];

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, dateModified: currentDate, isPartOf: { "@id": "https://cabschennai.in/#website" }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` }, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-intro"] } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://cabschennai.in/services" },
        { "@type": "ListItem", position: 3, name: "Corporate Cab", item: pageUrl }
      ]},
      { "@type": ["TaxiService", "Service"], name: "Corporate Cab Service Chennai", provider: { "@id": "https://cabschennai.in/#organization" }, serviceType: "Corporate Transportation", areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "State", name: "Tamil Nadu" }], description: "Dedicated corporate cab service for employee transport, client meetings, and business travel in Chennai.", offers: { "@type": "AggregateOffer", lowPrice: "1200", highPrice: "18000", priceCurrency: "INR", offerCount: "4", availability: "https://schema.org/InStock" } },
      { "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@type": "LocalBusiness", name: "City Cabs Chennai", telephone: "+918428297982", priceRange: "₹₹", aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5", worstRating: "1", ratingCount: "2450", reviewCount: "1850" }, review: [
        { "@type": "Review", author: { "@type": "Person", name: "Suresh Raman" }, datePublished: "2025-11-10", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Our IT company uses City Cabs for daily employee transport from OMR. Dedicated driver, same car every day, GST invoices on time. Excellent corporate cab service in Chennai." },
        { "@type": "Review", author: { "@type": "Person", name: "Priya Venkatesh" }, datePublished: "2025-09-22", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Monthly corporate package for our Guindy office works perfectly. Drivers are punctual for night shift pickups. The account manager handles everything professionally." },
        { "@type": "Review", author: { "@type": "Person", name: "Rajesh Kumar M" }, datePublished: "2025-08-15", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "We booked Innova Crysta for client airport transfers. Premium service, well-maintained vehicle, and the driver was very professional. Highly recommend for corporate travel in Chennai." }
      ] }
    ]
  }), [currentDate]);

  const packages = [
    { name: "Daily Commute", price: "₹1,200/day", desc: "8 hrs / 80 km for daily office commute", icon: Clock },
    { name: "Monthly Package", price: "₹18,000/mo", desc: "Dedicated sedan, fixed route, same driver", icon: Briefcase },
    { name: "Client Transfer", price: "₹15/km", desc: "One-time or recurring, premium vehicles", icon: Users },
    { name: "Airport CXO", price: "₹2,500", desc: "Premium Innova Crysta airport transfer", icon: Shield },
  ];

  return (
    <>
      <SEOHead path="/corporate-cab-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="corporate cab Chennai, employee transport Chennai, monthly cab package Chennai, corporate taxi service, office cab booking, IT park cab Chennai, business travel Chennai, company cab service, corporate car rental Chennai, employee shuttle Chennai" />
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
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Corporate Cab" }]} shareUrl={pageUrl} shareTitle={pageTitle} shareDescription={pageDescription} />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><Building2 className="w-4 h-4 mr-1" />Enterprise Solutions</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Corporate Cab Service in Chennai</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Reliable employee transport, client transfers & business travel. Monthly packages with dedicated drivers, GST invoicing, and 24/7 availability.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><Briefcase className="w-5 h-5 mr-2" />Get Corporate Quote</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call: 84282 97982</a></Button>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Corporate Cab Packages</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {packages.map((p, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow text-center">
                    <CardContent className="p-5">
                      <p.icon className="w-10 h-10 mx-auto text-primary mb-3" />
                      <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                      <Badge className="bg-primary text-primary-foreground mb-2">{p.price}</Badge>
                      <p className="text-sm text-muted-foreground">{p.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Choose City Cabs for Corporate Transport?</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>City Cabs Chennai is the preferred corporate cab service provider for IT companies, manufacturing firms, and startups across Chennai. Our corporate taxi packages cover all major IT corridors including OMR (Rajiv Gandhi Salai), Sholinganallur, SIPCOT, Ambattur Industrial Estate, Guindy, and Porur IT Park. We provide dedicated drivers who learn your employees' routes and maintain punctual schedules for every shift, including night shifts and early morning pickups.</p>
                <p>Our monthly cab package for corporate clients starts at ₹18,000/month with a dedicated sedan and driver. For larger teams, we offer tempo travellers and mini buses at competitive group rates. Every corporate booking includes GPS tracking, trip reports, GST-compliant invoicing, and a dedicated account manager. We handle all compliance requirements including driver verification, vehicle fitness, and insurance documentation.</p>
                <p>Whether you need employee shuttle services, client airport transfers in premium Innova Crysta, or ad-hoc business travel cabs, City Cabs Chennai delivers reliable corporate transportation with transparent pricing and zero surge charges. Set up your corporate account today and experience hassle-free business travel across Chennai and outstation destinations.</p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Corporate Cab Chennai — FAQs</h2>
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

          <section className="py-12 bg-gradient-to-r from-primary/10 to-secondary/10 text-center">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Set Up Your Corporate Account Today</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Dedicated account manager, GST invoicing, monthly billing. Trusted by 50+ companies in Chennai.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" asChild><a href="mailto:booking@cabschennai.in">Email Us</a></Button>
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

export default CorporateCabChennai;
