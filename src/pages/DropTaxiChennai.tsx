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
import { Car, Phone, Route, Shield, Clock, MapPin, CheckCircle, Star, IndianRupee } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

const DropTaxiChennai = () => {
  const currentDate = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/drop-taxi-chennai";
  const pageTitle = "Drop Taxi Chennai ₹15/km | One Way Cab · No Return Fare";
  const pageDescription =
    "Chennai drop taxi ₹15/km sedan, ₹22/km SUV — one-way to Bangalore ₹6,500, Pondicherry ₹3,200, Tirupati ₹3,500, Vellore from ₹2,500. No return charge. WhatsApp 24/7.";

  const faqs = [
    { question: "What is drop taxi in Chennai?", answer: "A drop taxi (also called one-way drop cab) charges you only for the outward journey — not the return leg. You pay ₹14–₹16 per km from Chennai to your destination with no return fare, making it 40-50% cheaper than a round-trip outstation taxi." },
    { question: "How much does a Chennai to Bangalore drop taxi cost?", answer: "Chennai to Bangalore drop taxi is Sedan ₹6,500, SUV ₹9,500, Innova Crysta ₹11,640, Tempo Traveller ₹21,500 one-way, inclusive of all standard charges on the standard route via Vellore and Hosur. Distance is 330 km (about 6 hours). The alternate Andhra Pradesh route may add AP permit and toll." },
    { question: "Do drop taxis from Chennai cover Tamil Nadu, AP and Karnataka?", answer: "Yes. Our drop taxi network covers every district in Tamil Nadu, plus inter-state routes to Bangalore, Mysore, Tirupati, Nellore, Hyderabad, Kochi and Trivandrum with valid commercial permits." },
    { question: "Is there a minimum km charge for one-way drop?", answer: "Yes — most drop taxi routes have a 130 km minimum billing. For destinations under 130 km (e.g. Mahabalipuram, Kanchipuram), you pay the minimum slab. Longer routes are billed strictly per actual km." },
    { question: "Can I book a drop taxi from Chennai Airport (MAA)?", answer: "Absolutely. We do airport drop taxi pickups with flight monitoring on applicable pre-booked bookings — the driver meets you with a name board at the current airport pickup point. Common airport drop routes: MAA → Pondicherry ₹3,200 and MAA → Tirupati ₹3,500 (both all-inclusive)." },
    { question: "How safe and secure is your drop taxi service?", answer: "Every drop cab is GPS-tracked with live trip sharing. Drivers are police-verified, trained in defensive highway driving, and carry valid commercial badges. SOS button, 24/7 control room, and ₹5 lakh passenger insurance on every trip." },
  ];

  const popularDrops = [
    { to: "Bangalore", km: "330 km", fare: "₹6,500", slug: "/chennai-to-bangalore-taxi" },
    { to: "Pondicherry", km: "150 km", fare: "₹3,200", slug: "/chennai-to-pondicherry-one-way-taxi" },
    { to: "Tirupati", km: "160 km", fare: "₹3,500", slug: "/chennai-to-tirupati-taxi" },
    { to: "Vellore", km: "140 km", fare: "from ₹2,500", slug: "/chennai-to-vellore-taxi" },
    { to: "Madurai", km: "460 km", fare: "from ₹8,500", slug: "/chennai-to-madurai-taxi" },
    { to: "Coimbatore", km: "500 km", fare: "₹7,400", slug: "/chennai-to-coimbatore-taxi" },
    { to: "Trichy", km: "330 km", fare: "₹4,800", slug: "/chennai-to-trichy-taxi" },
    { to: "Nellore", km: "175 km", fare: "₹3,400", slug: "/chennai-to-nellore-taxi" },
  ];

  const schema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, dateModified: currentDate, isPartOf: { "@id": "https://cabschennai.in/#website" }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` }, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-intro"] } },
        { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://cabschennai.in/services" },
          { "@type": "ListItem", position: 3, name: "Drop Taxi", item: pageUrl },
        ] },
        { "@type": "TaxiService", name: "Chennai Drop Taxi Service - City Cabs", provider: { "@id": "https://cabschennai.in/#organization" }, serviceType: "One-Way Drop Taxi", areaServed: [
          { "@type": "State", name: "Tamil Nadu" }, { "@type": "State", name: "Andhra Pradesh" }, { "@type": "State", name: "Karnataka" }, { "@type": "State", name: "Puducherry" }
        ], offers: { "@type": "Offer", priceCurrency: "INR", price: "14", priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "INR", price: "14", unitText: "per kilometre" }, availability: "https://schema.org/InStock" }, hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" } },
        { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
        { "@type": "LocalBusiness", name: "City Cabs Chennai", telephone: "+918428297982", priceRange: "₹₹",  },
      ],
    }),
    [currentDate]
  );

  return (
    <>
      <SEOHead path="/drop-taxi-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="drop taxi Chennai, one way drop taxi, Chennai drop cab, outstation drop taxi, one way cab Chennai, drop taxi to Bangalore, drop taxi to Pondicherry, drop taxi to Tirupati, Chennai airport drop taxi, oneway taxi Chennai" />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Drop Taxi" }]} shareUrl={pageUrl} shareTitle={pageTitle} shareDescription={pageDescription} />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><IndianRupee className="w-4 h-4 mr-1" />From ₹15/km</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Drop Taxi in Chennai — One-Way Drop Cab Service</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Pay only for the outward journey. Chennai drop taxi to Bangalore, Pondicherry, Tirupati, Vellore and every Tamil Nadu district from ₹15/km — no return fare, no hidden charges, GPS-tracked safe rides.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><Car className="w-5 h-5 mr-2" />Book Drop Taxi</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />84282 97982</a></Button>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Chennai Drop Taxi</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Route, title: "One-Way Billing", desc: "No return-leg fare. Pay only outbound." },
                  { icon: Shield, title: "Safe & Secure", desc: "Police-verified drivers, ₹5L insurance" },
                  { icon: Clock, title: "24/7 Dispatch", desc: "Round-the-clock drop taxi booking" },
                  { icon: Star, title: "4.8★ on Google", desc: "76 Google reviews" },
                ].map((f, i) => (
                  <Card key={i} className="text-center border-none shadow-sm">
                    <CardContent className="pt-6"><f.icon className="w-10 h-10 mx-auto text-primary mb-3" /><h3 className="font-semibold text-sm mb-1">{f.title}</h3><p className="text-xs text-muted-foreground">{f.desc}</p></CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Popular Chennai Drop Taxi Routes & Fares</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {popularDrops.map((d, i) => (
                  <Link key={i} to={d.slug} className="flex items-center justify-between p-4 rounded-lg border hover:border-primary hover:bg-primary/5 transition-colors">
                    <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /><div><p className="font-semibold">Chennai → {d.to}</p><p className="text-xs text-muted-foreground">{d.km}</p></div></div>
                    <span className="font-bold text-primary">{d.fare}</span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Tamil Nadu's Trusted One-Way Drop Taxi Network</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>A drop taxi from Chennai is the smart way to travel one-way. Instead of paying for a round-trip outstation cab where you cover empty-return kilometres, you pay only for the actual distance to your destination. Our Chennai drop taxi service operates on transparent per-km pricing (sedan ₹15/km, SUV ₹19/km, Innova ₹22/km) inclusive of toll, driver bata and one-way fuel — making it 40-50% cheaper than traditional round-trip outstation rentals.</p>
                <p>We run drop taxi services on every major corridor radiating from Chennai: the NH48 to Bangalore and Vellore, NH16 to Nellore and Tirupati, ECR to Pondicherry and Cuddalore, NH45 to Trichy and Madurai, and NH48 South to Coimbatore and Salem. Whether you need a Chennai to Bangalore drop taxi for a job interview, a one-way drop cab to Tirupati for early-morning darshan, or an urgent drop to Pondicherry from Chennai Airport, our 24/7 dispatch team confirms your booking in under 5 minutes.</p>
                <p>Safety and reliability separate City Cabs Chennai from informal drop taxi operators. Every vehicle is GPS-tracked with live location shared on WhatsApp, drivers carry valid All-India Tourist Permits and are background-verified, and every passenger is covered by ₹5 lakh accidental insurance. We also offer drop taxi services from Chennai Airport (MAA) with flight monitoring on applicable pre-booked bookings and name-board meet-and-greet at the current airport pickup point — ideal for NRI families, business travellers and tourists heading directly outstation after landing.</p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Drop Taxi Chennai — FAQs</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((f, i) => (
                  <AccordionItem key={i} value={`item-${i}`} className="border rounded-lg px-4">
                    <AccordionTrigger className="text-left text-base font-semibold">{f.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{f.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <section className="py-12 bg-gradient-to-br from-primary/10 to-secondary/10">
            <div className="container mx-auto px-4 text-center max-w-3xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Book Your Drop Taxi from Chennai Now</h2>
              <p className="text-muted-foreground mb-6">Get an instant quote in 30 seconds — call, WhatsApp or book online.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><CheckCircle className="w-5 h-5 mr-2" />Get Instant Quote</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call 84282 97982</a></Button>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
      </div>
    </>
  );
};

export default DropTaxiChennai;
