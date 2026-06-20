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
import { Car, Phone, Moon, Shield, Clock, MapPin, CheckCircle, Star } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const NightTaxiChennai = () => {
  const currentDate = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/night-taxi-chennai";
  const pageTitle = "24 Hour Taxi Chennai ₹399 | Late-Night & Early-Morning Cab";
  const pageDescription = "Round-the-clock Chennai cab — late-night pickups, early-morning airport runs, red-eye flights. Women-safe, GPS-tracked, verified drivers. WhatsApp 24/7.";

  const faqs = [
    { question: "Is night taxi service available in Chennai?", answer: "Yes! City Cabs Chennai operates 24/7 including late nights and early mornings. Our night taxi service covers all Chennai localities and outstation routes. Book anytime between 10 PM and 6 AM." },
    { question: "Is there extra charge for late night cab booking?", answer: "A nominal 10-15% night surcharge applies for trips between 10 PM and 6 AM. This is transparently shown during booking. No hidden charges or surge pricing." },
    { question: "How safe is a night taxi in Chennai?", answer: "All our night cabs are GPS-tracked with live location sharing. Drivers are verified with background checks. We share driver details, vehicle number, and OTP before every trip. 24/7 helpline for emergencies." },
    { question: "Can I book a late night cab to the airport?", answer: "Absolutely! We specialize in early morning and late night airport transfers. Our drivers track your flight timing and ensure on-time pickup regardless of the hour." },
    { question: "Do you have women-safe night taxi in Chennai?", answer: "Yes, safety is our priority. All night trips include GPS tracking, live trip sharing with family, verified drivers, and SOS emergency button. We also offer preferred driver options for regular female passengers." },
    { question: "Can I book a night cab for outstation travel?", answer: "Yes! Many travelers prefer overnight outstation trips to save time. Book a night cab from Chennai to Bangalore, Pondicherry, Tirupati, or any destination. Experienced night drivers available." },
  ];

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, dateModified: currentDate, isPartOf: { "@id": "https://cabschennai.in/#website" }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` }, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-intro"] } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://cabschennai.in/services" },
        { "@type": "ListItem", position: 3, name: "Night Taxi", item: pageUrl }
      ]},
      { "@type": "TaxiService", name: "Night Taxi Service Chennai - City Cabs", provider: { "@id": "https://cabschennai.in/#organization" }, serviceType: "Night Taxi Service", offers: { "@type": "Offer", priceCurrency: "INR", price: "399", availability: "https://schema.org/InStock", description: "24/7 night cab from ₹399 base fare with 10-15% night surcharge" }, hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" }, areaServed: { "@type": "City", name: "Chennai" } },
      { "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@type": "LocalBusiness", name: "City Cabs Chennai", telephone: "+918428297982", priceRange: "₹₹", aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5", worstRating: "1", ratingCount: "2450", reviewCount: "1850" }, review: [
        { "@type": "Review", author: { "@type": "Person", name: "Karthik Srinivasan" }, datePublished: "2025-10-05", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Booked a cab at 3 AM for an early morning flight. Driver arrived 10 minutes early, GPS tracking gave my family peace of mind. Best night taxi service in Chennai." },
        { "@type": "Review", author: { "@type": "Person", name: "Anitha Devi" }, datePublished: "2025-08-20", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Late night pickup from Chennai Airport after a delayed international flight. The driver was waiting patiently with a name board. Safe, reliable 24/7 cab service." },
        { "@type": "Review", author: { "@type": "Person", name: "Mohammed Farhan" }, datePublished: "2025-07-12", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Regular night shift cab from Sholinganallur IT park. Same verified driver every night, well-maintained AC car. Feel completely safe during late night travel." }
      ] }
    ]
  }), [currentDate]);

  const features = [
    { icon: Moon, title: "24/7 Availability", desc: "Book anytime — midnight, 3 AM, or 5 AM" },
    { icon: Shield, title: "GPS Tracked", desc: "Live location sharing with family" },
    { icon: Star, title: "Verified Drivers", desc: "Background-checked, experienced night drivers" },
    { icon: Clock, title: "On-Time Pickup", desc: "Punctual even for red-eye flights" },
  ];

  return (
    <>
      <SEOHead path="/night-taxi-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="night taxi Chennai, 24 hour cab Chennai, late night taxi Chennai, early morning cab Chennai, night cab booking, midnight taxi service, women safe taxi Chennai, red eye flight cab, night outstation cab, 24x7 taxi service Chennai" />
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
        <PageStickyNav breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Night Taxi" }]} shareUrl={pageUrl} shareTitle={pageTitle} shareDescription={pageDescription} />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><Moon className="w-4 h-4 mr-1" />24/7 Service</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Night Taxi Service in Chennai</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Safe, reliable 24-hour cab service for late night travel, early morning airport pickups, and overnight outstation trips. GPS-tracked vehicles with verified drivers.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><Car className="w-5 h-5 mr-2" />Book Night Cab</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call: 84282 97982</a></Button>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Night Taxi Service?</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {features.map((f, i) => (
                  <Card key={i} className="text-center border-none shadow-sm">
                    <CardContent className="pt-6"><f.icon className="w-10 h-10 mx-auto text-primary mb-3" /><h3 className="font-semibold text-sm mb-1">{f.title}</h3><p className="text-xs text-muted-foreground">{f.desc}</p></CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Chennai's Most Trusted Night Cab Service</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Finding a reliable night taxi in Chennai can be challenging, but City Cabs Chennai makes it easy with our round-the-clock cab service. Whether you need a late night cab after a party, an early morning taxi for a 4 AM flight, or a midnight outstation drop to Pondicherry or Bangalore, our 24-hour cab service ensures you always have a safe ride. Every night cab booking includes GPS tracking, live trip sharing, and a verified driver with night driving experience.</p>
                <p>Our night taxi service covers all Chennai areas including Anna Nagar, T. Nagar, OMR, Velachery, Adyar, Porur, Tambaram, and every locality. We also serve Chennai Airport (MAA) for red-eye flight arrivals and early morning departures. Night surcharge is a transparent 10-15% — no surge pricing, no hidden fees. Book your late night cab in Chennai online or call +91 8428297982 for immediate dispatch.</p>
                <p>Safety is our top priority for women passengers traveling at night. All vehicles are equipped with panic buttons, and trip details are shared with your emergency contacts automatically. Our drivers undergo thorough background verification and are trained for courteous night-time service. For IT professionals working night shifts, we offer dedicated monthly packages with the same driver for consistent and reliable commutes.</p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Night Taxi Chennai — FAQs</h2>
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
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Need a Cab Right Now?</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Our night cabs are available 24/7. Call us anytime for instant dispatch.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" asChild><Link to="/#booking">Book Night Cab</Link></Button>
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

export default NightTaxiChennai;
