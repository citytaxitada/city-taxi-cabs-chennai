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

const Footer = lazy(() => import("@/components/Footer"));

const ChennaiAirportDropTaxi = () => {
  const currentDate = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/chennai-airport-drop-taxi";
  const pageTitle = "Chennai Airport Drop Taxi ₹599 | MAA Drop Cab · 4.8★";
  const pageDescription =
    "Chennai Airport drop taxi from ₹599. Drop to MAA Terminal 1, 2, 4 from any Chennai locality. Flight-time alerts, meet & greet, fixed pricing. 24/7 booking.";

  const faqs = [
    { question: "How much does a Chennai Airport drop taxi cost?", answer: "Airport drop fares depend on pickup zone: ₹599 from Anna Nagar/T.Nagar, ₹699 from Adyar/Velachery, ₹799 from OMR/Sholinganallur, ₹899 from Tambaram, ₹999 from outer Chennai. Fixed pricing — no surge, no surprises." },
    { question: "Will the driver track my flight for airport drop?", answer: "For drops, we monitor traffic and ETAs in real time, advise the optimal departure window, and send live driver-tracking links so you always know your ride is on the way before you leave home." },
    { question: "How early should I book the airport drop taxi?", answer: "Book at least 4 hours in advance for guaranteed allocation. Same-day bookings are usually confirmed within 15 minutes during off-peak hours. For 3-7 AM drops, reserve the previous night." },
    { question: "Which Chennai airport terminals do you serve?", answer: "We drop at MAA Terminal 1 (international), Terminal 4 (domestic Indigo/Air India/Vistara) and the new Terminal 2 (domestic). Inform terminal number while booking — drivers know all entry roads." },
    { question: "Is the airport drop cab safe for solo women travellers?", answer: "Yes — every airport drop is GPS-tracked with live family share, driver photo and badge shared on WhatsApp, SOS button in vehicle, and our 24/7 control room monitors every trip. Verified, background-checked drivers only." },
    { question: "Can I get a tax invoice for corporate airport drop?", answer: "Yes. GST tax invoices are issued automatically post-trip, with company billing for monthly corporate accounts. Useful for travel reimbursement and expense reporting." },
  ];

  const dropZones = [
    { area: "Anna Nagar", fare: "₹599", time: "30 min" },
    { area: "T. Nagar", fare: "₹599", time: "35 min" },
    { area: "Adyar", fare: "₹699", time: "40 min" },
    { area: "Velachery", fare: "₹699", time: "35 min" },
    { area: "OMR / Sholinganallur", fare: "₹799", time: "45 min" },
    { area: "Tambaram", fare: "₹899", time: "30 min" },
    { area: "Porur", fare: "₹699", time: "30 min" },
    { area: "Tiruvallur", fare: "₹999", time: "60 min" },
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
        { "@type": "TaxiService", name: "Chennai Airport Drop Taxi (MAA) - City Cabs", provider: { "@id": "https://cabschennai.in/#organization" }, serviceType: "Airport Drop Transfer", areaServed: { "@type": "City", name: "Chennai" }, offers: { "@type": "Offer", priceCurrency: "INR", price: "599", priceSpecification: { "@type": "PriceSpecification", priceCurrency: "INR", price: "599", description: "Starting fare from central Chennai to MAA" }, availability: "https://schema.org/InStock" }, hoursAvailable: { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"], opens: "00:00", closes: "23:59" } },
        { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
        { "@type": "LocalBusiness", name: "City Cabs Chennai", telephone: "+918428297982", priceRange: "₹₹", aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5", worstRating: "1", ratingCount: "2450", reviewCount: "1850" } },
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
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav breadcrumbs={[{ label: "Airport Transfers", href: "/airport-transfers" }, { label: "Airport Drop" }]} shareUrl={pageUrl} shareTitle={pageTitle} shareDescription={pageDescription} />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><Plane className="w-4 h-4 mr-1" />From ₹599</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Chennai Airport Drop Taxi (MAA)</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Fixed-price airport drop cab from any Chennai locality to MAA Terminal 1, 2 or 4. Zone-based transparent fares from ₹599, 24/7 dispatch, GPS-tracked rides, verified drivers — perfect for early-morning and red-eye flights.</p>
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
                  { icon: Shield, title: "GPS Tracked", desc: "Live trip share with family/SOS button" },
                  { icon: Clock, title: "24/7 Dispatch", desc: "Pre-dawn & red-eye flights covered" },
                  { icon: Star, title: "4.8★ Rated", desc: "2,450+ verified customer reviews" },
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
                    <div className="flex items-center gap-3"><MapPin className="w-5 h-5 text-primary" /><div><p className="font-semibold">{z.area} → MAA</p><p className="text-xs text-muted-foreground">~{z.time}</p></div></div>
                    <span className="font-bold text-primary">{z.fare}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-4">Fares shown are for sedan. SUV +₹250. Night surcharge (10 PM – 6 AM): +10%. Toll extra where applicable.</p>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Chennai's Most Reliable Airport Drop Cab Service</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Missing a flight because the cab arrived late is every traveller's nightmare. Our Chennai Airport drop taxi service is engineered to eliminate that risk. Each MAA drop booking is confirmed by our 24/7 dispatch team, the driver is allocated 60-90 minutes before pickup, and you receive a live tracking link 30 minutes ahead so you know your ride is en route before stepping out. We coordinate departures with terminal-wise traffic patterns — drops to Terminal 1 (international) leave a buffer for security queues, Terminal 4 (domestic Indigo/AI) accounts for forecourt congestion, and Terminal 2 drops use the newer entrance.</p>
                <p>Fixed zone-based pricing is the second pillar of our service. Whether you're flying from Anna Nagar (₹599), OMR (₹799), Tambaram (₹899) or Tiruvallur (₹999), you see the exact fare upfront. There is no surge multiplier, no peak-hour gouging, no per-minute waiting clock. Night surcharge of 10% applies between 10 PM and 6 AM — that's it. Corporate clients get monthly billing, GST invoices and dedicated drivers for executive-grade airport drops.</p>
                <p>Safety is non-negotiable for airport drop trips, especially the 3-6 AM pre-dawn slot when most international flights depart. Every cab is GPS-tracked with live trip sharing to your family, drivers are police-verified with 5+ years experience, vehicles are sanitised daily, and passengers are covered by ₹5 lakh accidental insurance. The cabin has an SOS button connected to our 24/7 control room. For women travellers and senior citizens, we assign senior drivers with verified safety ratings — request preferred driver on every booking.</p>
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
