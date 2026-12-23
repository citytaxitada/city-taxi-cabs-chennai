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
import { Plane, Phone, Shield, Clock, MapPin, CheckCircle, Star, Car } from "lucide-react";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import { serializeGraph } from "@/lib/schemaSerializer";
import { MAA_DROP_ACCESS_CHARGE, MAA_FREE_ACCESS_RULE, MAA_RESERVATION_CHECKLIST, MAA_VEHICLE_FIT_RULE } from "@/data/airportFacts";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";

const Footer = lazy(() => import("@/components/Footer"));

const ChennaiAirportDropTaxi = () => {
  const currentDate = SITE_CONTENT_REVISED;
  const pageUrl = "https://cabschennai.in/chennai-airport-drop-taxi";
  const pageTitle = "Chennai Airport Drop Taxi ₹800 | MAA Terminal 1/2/4 · 24/7";
  const pageDescription =
    "Chennai Airport drop cab from ₹800 (sedan, up to 15 km) and ₹1,000 up to 20 km. MAA Terminal 1/2/4. Fixed distance-slab fare. WhatsApp 24/7.";

  const faqs = [
    { question: "How much does a Chennai Airport drop taxi cost?", answer: "Airport drop fares follow fixed distance slabs: sedan ₹800 up to 15 km and ₹1,000 up to 20 km, SUV from ₹1,500. Longer distances use the next published slab, shown in your quote before booking. No surge pricing." },
    { question: "When should I leave home for my flight?", answer: "Share your flight time when you book and we suggest a pickup time with a traffic buffer. As a guide, reach MAA about 2 hours before a domestic departure and 3 hours before an international departure." },
    { question: "How early should I book the airport drop taxi?", answer: "Book as early as you can — ideally the day before. For early-morning and midnight departures, reserve the previous evening. Same-day requests are accepted subject to availability." },
    { question: "Is there an airport parking charge on a drop?", answer: `${MAA_DROP_ACCESS_CHARGE} ${MAA_FREE_ACCESS_RULE}` },
    { question: "Which Chennai airport terminals do you serve?", answer: "We drop at MAA Terminal 1 and Terminal 4 (domestic) and Terminal 2, the Anna International Terminal (international). Inform terminal number while booking — drivers know all entry roads." },
    { question: "When are driver and vehicle details shared?", answer: "Driver and vehicle details are shared before pickup after the booking is confirmed." },
    { question: "Can I get a tax invoice for corporate airport drop?", answer: "Yes. GST invoices available on request." },
  ];

  const dropZones = [
    { area: "Anna Nagar", fare: "From ₹800", time: "~30 min" },
    { area: "T. Nagar", fare: "From ₹800", time: "~35 min" },
    { area: "Adyar", fare: "From ₹800", time: "~40 min" },
    { area: "Velachery", fare: "From ₹800", time: "10.5 km by road" },
    { area: "OMR / Sholinganallur", fare: "From ₹800", time: "~45 min" },
    { area: "Tambaram", fare: "From ₹800", time: "~30 min" },
    { area: "Porur", fare: "From ₹800", time: "~30 min" },
    { area: "Tiruvallur", fare: "From ₹800", time: "~60 min" },
  ];

  const schema = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, dateModified: currentDate, isPartOf: { "@id": "https://cabschennai.in/#website" }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` }, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-intro"] } },
        { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Airport Transfers", item: "https://cabschennai.in/airport-transfers" },
          { "@type": "ListItem", position: 3, name: "Airport Drop Taxi", item: pageUrl },
        ] },
        { "@type": "TaxiService", name: "Chennai Airport Drop Taxi (MAA) - City Cabs", provider: { "@id": "https://cabschennai.in/#organization" }, serviceType: "Airport Drop Transfer", areaServed: { "@type": "City", name: "Chennai" }, offers: { "@type": "Offer", priceCurrency: "INR", price: "800", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", price: "800", description: "Sedan airport minimum fare (up to 15 km)" }, availability: "https://schema.org/InStock" }, hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "05:00", closes: "22:00" } },
        { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
        buildGbpLocalBusiness({ id: `${pageUrl}#localbusiness` }),
      ],
    }),
    [currentDate]
  );

  return (
    <>
      <SEOHead path="/chennai-airport-drop-taxi" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="Chennai airport drop taxi, MAA airport drop cab, airport drop Chennai, airport transfer drop, Chennai airport drop fare, taxi to Chennai airport, MAA terminal drop, airport drop service, fixed price airport drop, 24 hour airport drop" />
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
        <PageStickyNav breadcrumbs={[{ label: "Airport Transfers", href: "/airport-transfers" }, { label: "Airport Drop" }]} shareUrl={pageUrl} shareTitle={pageTitle} shareDescription={pageDescription} />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><Plane className="w-4 h-4 mr-1" />From ₹800</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Chennai Airport Drop Taxi (MAA)</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Fixed-price airport drop cab from any Chennai locality to MAA Terminal 1, 2 or 4. Zone-based transparent fares from ₹800, with 24/7 service on advance booking for early-morning and red-eye flights.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><Car className="w-5 h-5 mr-2" />Book Airport Drop</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />84282 97982</a></Button>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our MAA Airport Drop</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { icon: Plane, title: "Fixed Pricing", desc: "Zone-based fares — no surge, no surprises" },
                  { icon: Shield, title: "Booking Details", desc: "Driver and vehicle details before pickup" },
                  { icon: Clock, title: "Advance Booking", desc: "Pre-dawn and red-eye flights" },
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
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Zone-Wise Airport Drop Fares from Chennai</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {dropZones.map((z, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /><div><p className="font-semibold">{z.area} → MAA</p><p className="text-xs text-muted-foreground">{z.time}</p></div></div>
                    <span className="font-bold text-primary">{z.fare}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">Fares shown are sedan starting fares. Exact fare uses the airport distance slab: sedan ₹800 up to 15 km, ₹1,000 up to 20 km; SUV from ₹1,500. Your quote shows the final fare before booking.</p>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Chennai's Most Reliable Airport Drop Cab Service</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Missing a flight because the cab arrived late is every traveller's nightmare. Our Chennai Airport drop taxi service is engineered to eliminate that risk. Each MAA drop booking is confirmed in advance and driver and vehicle details are shared before pickup. We coordinate departures with terminal-wise traffic patterns — drops to Terminal 2, the Anna International Terminal, leave a buffer for immigration and security queues, while Terminal 1 and Terminal 4 domestic drops account for forecourt congestion.</p>
                <p>Fixed zone-based pricing is the second pillar of our service. Whether you're flying from Anna Nagar, OMR, Tambaram or Tiruvallur, you see the exact distance-slab fare upfront — sedan from ₹800 up to 15 km and ₹1,000 up to 20 km. There is no surge multiplier, no peak-hour gouging, no per-minute waiting clock. There is no night surcharge — the quoted fare is final. GST invoices available on request.</p>
                <p>For a 3–6 AM pre-dawn airport drop, book and confirm the pickup in advance. 24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.</p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Planning an Early-Morning or Midnight Airport Drop</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>A family in Velachery with a 5:40 AM flight to Delhi books their airport drop the evening before. They share the flight time, and we suggest a pickup with a traffic buffer. The driver name, number and vehicle details arrive by 21:00 IST that night, so nobody has to wait up for a confirmation. That is how an early morning taxi service to Chennai Airport should work: booked online in advance, confirmed, and on time.</p>
                <p>Midnight taxi bookings for airport transfers follow the same process. At MAA the cab drops you at the departure ramp for Terminal 1, Terminal 4 or Terminal 2. {MAA_DROP_ACCESS_CHARGE}</p>
                <p className="font-medium text-foreground">When you book, tell us:</p>
                <ul className="list-disc pl-6 space-y-1">
                  {MAA_RESERVATION_CHECKLIST.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p>{MAA_VEHICLE_FIT_RULE}</p>
                <p>Arriving instead of departing? See <Link to="/airport-transfers" className="text-primary underline">Chennai Airport pickup and transfers</Link>. Travelling to another city one way? See <Link to="/drop-taxi-chennai" className="text-primary underline">outstation drop taxi</Link>.</p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Airport Drop Taxi — FAQs</h2>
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
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Book Your Airport Drop Cab Now</h2>
              <p className="text-muted-foreground mb-6">Pre-book up to 60 days ahead. Instant confirmation, fixed price, on-time guarantee.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><CheckCircle className="w-5 h-5 mr-2" />Book Online</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call 84282 97982</a></Button>
              </div>
              <p className="text-xs text-muted-foreground mt-6">Also see: <Link to="/airport-transfers" className="text-primary hover:underline">Airport Pickup Service</Link> · <Link to="/night-taxi-chennai" className="text-primary hover:underline">24-Hour Night Taxi</Link> · <Link to="/drop-taxi-chennai" className="text-primary hover:underline">Outstation Drop Taxi</Link></p>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
      </div>
    </>
  );
};

export default ChennaiAirportDropTaxi;
