import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  Phone,
  MessageCircle,
  Car,
  Clock,
  MapPin,
  IndianRupee,
  ShieldCheck,
  CheckCircle2,
  Landmark,
} from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import TrustStrip from "@/components/routes/TrustStrip";
import QuickEnquiryForm from "@/components/routes/QuickEnquiryForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { serializeGraph } from "@/lib/schemaSerializer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Footer = lazy(() => import("@/components/Footer"));

/**
 * Dedicated MONEY / LANDING page for Chennai → Tiruchirappalli (Trichy).
 *
 * Mounted at /tamil-nadu/tiruchirappalli BEFORE the shared TNLocationPage
 * dynamic route so it overrides ONLY for Trichy. Zero impact on the other
 * 441 TN district/taluk URLs that still render via the dynamic template.
 */

const WHATSAPP = "https://wa.me/918428297982?text=Hi%2C%20I%20need%20a%20Chennai%20to%20Trichy%20cab%20quote.";
const TEL = "tel:+918428297982";
const CANONICAL = "https://cabschennai.in/tamil-nadu/tiruchirappalli";

const fares = [
  { type: "Sedan (Etios / Dzire)", seats: "4 + 1", oneway: "₹4,620", round: "₹9,240", perKm: "₹15/km" },
  { type: "SUV (Ertiga / Xylo)", seats: "6 + 1", oneway: "₹5,940", round: "₹11,880", perKm: "₹18/km" },
  { type: "Premium SUV (Innova)", seats: "6 + 1", oneway: "₹6,600", round: "₹13,200", perKm: "₹22/km" },
  { type: "Tempo Traveller", seats: "12 + 1", oneway: "₹7,260", round: "₹14,520", perKm: "₹22/km" },
];

const inclusions = [
  "Door-to-door pickup from any Chennai locality",
  "Driver bata, fuel & basic permit included in slab",
  "GST invoice on every booking",
  "24/7 dispatch · WhatsApp & call support",
  "Live GPS tracking shared with family",
  "No hidden charges · transparent toll pass-through",
];

const attractions = [
  { name: "Rockfort Temple & Ucchi Pillayar", note: "Iconic 7th-century hilltop shrine" },
  { name: "Sri Ranganathaswamy Temple, Srirangam", note: "World's largest functioning Hindu temple" },
  { name: "Jambukeswarar Temple, Thiruvanaikaval", note: "Pancha Bhoota Sthalam — water element" },
  { name: "St. Joseph's Church & Our Lady of Lourdes", note: "19th-century neo-Gothic architecture" },
  { name: "Kallanai Dam (Grand Anicut)", note: "2,000-year-old Chola engineering marvel" },
  { name: "Tiruchirappalli Government Museum", note: "Bronze, archaeology & numismatic galleries" },
];

const faqs = [
  {
    q: "What is the Chennai to Trichy taxi fare?",
    a: "Sedan one-way starts at ₹4,620 (₹15/km × 330 km). SUV starts at ₹5,940 and Tempo Traveller at ₹7,260. Round trip is roughly 2× one-way plus minimum 250 km/day. Tolls and inter-state permits (if any) are billed on actuals with receipts.",
  },
  {
    q: "How long does the Chennai to Tiruchirappalli drive take?",
    a: "About 5 hours 30 minutes via NH-38 (Chennai → Villupuram → Ulundurpet → Trichy), 331 km. With one 20-minute meal break the door-to-door time is usually 6 hours.",
  },
  {
    q: "Is one-way drop taxi cheaper than round trip?",
    a: "Yes. On the Chennai → Trichy route a one-way drop is ~50% cheaper than a 2-day round trip because you pay only for the outbound distance. Round trip is better if you need the same cab for your return on the same day or next day.",
  },
  {
    q: "Do you pick up from Chennai Airport (MAA) for the Trichy drop?",
    a: "Yes. Flight monitoring is available for applicable pre-booked airport bookings, with name-board meet-and-greet at the current MAA pickup point, billed at the same per-km fare. UPI, card and cash all accepted on arrival.",
  },
  {
    q: "Can the cab stop at Srirangam temple or Kallanai dam on the way?",
    a: "Yes. Local sightseeing inside Trichy is included in round-trip packages at the standard per-km rate (minimum 250 km/day). For one-way drops, sightseeing stops add ₹5/km extra over the direct route distance.",
  },
];

const internalLinks = [
  { to: "/chennai-to-bangalore-taxi", label: "Chennai → Bangalore Taxi" },
  { to: "/chennai-to-pondicherry-taxi", label: "Chennai → Pondicherry Taxi" },
  { to: "/chennai-to-tirupati-cab", label: "Chennai → Tirupati Cab" },
  { to: "/outstation-taxi-chennai", label: "All Outstation Routes" },
  { to: "/tariff", label: "Full Tariff & Fare Chart" },
  { to: "/tamil-nadu", label: "Tamil Nadu Locations Hub" },
];

const ChennaiToTrichyLanding = () => {
  const pageTitle = "Chennai to Trichy Taxi ₹4620 | One Way Drop Cab 24/7";
  const pageDescription =
    "Chennai to Tiruchirappalli (Trichy) drop taxi from ₹15/km · Sedan ₹4,620 · SUV ₹5,940 · Tempo ₹7,260. 24/7 booking, GST invoice, GPS tracked. Call 84282 97982.";

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${CANONICAL}#webpage`,
        url: CANONICAL,
        name: pageTitle,
        description: pageDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        breadcrumb: { "@id": `${CANONICAL}#breadcrumb` },
        dateModified: new Date().toISOString().split("T")[0],
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${CANONICAL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Tamil Nadu", item: "https://cabschennai.in/tamil-nadu" },
          { "@type": "ListItem", position: 3, name: "Tiruchirappalli", item: CANONICAL },
        ],
      },
      {
        "@type": "Service",
        "@id": `${CANONICAL}#service`,
        serviceType: "Outstation Drop Taxi",
        name: "Chennai to Tiruchirappalli Drop Taxi",
        areaServed: { "@type": "City", name: "Tiruchirappalli" },
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        offers: fares.map((f) => ({
          "@type": "Offer",
          name: f.type,
          price: f.oneway.replace(/[^0-9]/g, ""),
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: CANONICAL,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${CANONICAL}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={CANONICAL} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={CANONICAL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
      </Helmet>
      <SEOHead path="/tamil-nadu/tiruchirappalli" originCity="Chennai" destination="Tiruchirappalli" />

      <Header />

      <main className="flex-1">
        {/* HERO */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 border-b">
          <div className="container px-4 py-10 md:py-14">
            <div className="grid lg:grid-cols-2 gap-8 items-start">
              <div>
                <Badge variant="secondary" className="mb-3">Money-Saving One Way Drop · Verified 2026</Badge>
                <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                  Chennai to Trichy Taxi from <span className="text-primary">₹4,620</span>
                </h1>
                <p className="mt-3 text-lg text-muted-foreground">
                  Book a one-way drop or round-trip cab from Chennai to Tiruchirappalli (331 km · ~5h 30m).
                  Sedan, SUV and Tempo Traveller — driven by verified chauffeurs, billed with GST, no return-fare gimmicks.
                </p>

                <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm">
                  {[
                    "Pay only one-way · no return charge",
                    "Fare locked at booking · zero surge",
                    "24/7 dispatch on WhatsApp & call",
                    "Free cancellation up to 1h before pickup",
                  ].map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild size="lg" className="min-h-12">
                    <a href={TEL} aria-label="Call to book Chennai to Trichy taxi">
                      <Phone className="mr-2 h-4 w-4" /> Call 84282 97982
                    </a>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="min-h-12">
                    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp booking for Chennai to Trichy">
                      <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Quote
                    </a>
                  </Button>
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-4 w-4" /> 331 km via NH-38</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-4 w-4" /> 5h 30m drive</span>
                  <span className="inline-flex items-center gap-1"><IndianRupee className="h-4 w-4" /> Fare from ₹15/km</span>
                </div>
              </div>

              <div id="booking" className="lg:sticky lg:top-20">
                <QuickEnquiryForm from="Chennai" to="Tiruchirappalli (Trichy)" />
              </div>
            </div>
          </div>
        </section>

        <TrustStrip />

        {/* FARES */}
        <section className="container px-4 py-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Chennai to Trichy Cab Fares (2026)</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            All fares below are inclusive of driver bata and basic permit; tolls are billed on actuals. Round-trip rates assume same-day or next-day return with a minimum 250 km/day usage.
          </p>
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-sm">
              <thead className="bg-muted/60">
                <tr className="text-left">
                  <th className="p-3 font-semibold">Vehicle</th>
                  <th className="p-3 font-semibold">Seats</th>
                  <th className="p-3 font-semibold">Per km</th>
                  <th className="p-3 font-semibold">One Way</th>
                  <th className="p-3 font-semibold">Round Trip</th>
                </tr>
              </thead>
              <tbody>
                {fares.map((f) => (
                  <tr key={f.type} className="border-t">
                    <td className="p-3 font-medium">{f.type}</td>
                    <td className="p-3">{f.seats}</td>
                    <td className="p-3">{f.perKm}</td>
                    <td className="p-3 text-primary font-semibold">{f.oneway}</td>
                    <td className="p-3">{f.round}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* INCLUSIONS */}
        <section className="bg-muted/30 border-y">
          <div className="container px-4 py-10 grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">What's Included</h2>
              <ul className="space-y-2">
                {inclusions.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>{i}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-3 flex items-center gap-2">
                  <Car className="h-5 w-5 text-primary" /> Why book with City Cabs?
                </h3>
                <p className="text-muted-foreground mb-3">
                  We've run the Chennai ↔ Trichy corridor since 2015 — over 10,000 verified rides, a 4.8★ Google rating across 76 Google reviews, and a TN tourist permit on every vehicle. Fares are quoted once at booking and never inflated mid-trip.
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge variant="outline">Since 2015</Badge>
                  <Badge variant="outline">10,000+ trips</Badge>
                  <Badge variant="outline">4.8★ on Google · 76 reviews</Badge>
                  <Badge variant="outline">GST registered</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* ATTRACTIONS */}
        <section className="container px-4 py-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-2">Top Places to Visit in Trichy</h2>
          <p className="text-muted-foreground mb-6 max-w-3xl">
            Add any of these to your round-trip itinerary — most are within a 15 km radius of Trichy Junction and our drivers know each pickup point.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {attractions.map((a) => (
              <Card key={a.name}>
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <Landmark className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <div>
                      <h3 className="font-semibold">{a.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{a.note}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-muted/30 border-y">
          <div className="container px-4 py-10 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Chennai to Trichy Taxi FAQs</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* INTERNAL LINKS */}
        <section className="container px-4 py-10">
          <h2 className="text-xl font-bold mb-4">Related Routes & Pages</h2>
          <ul className="flex flex-wrap gap-2">
            {internalLinks.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="inline-block px-3 py-2 rounded-md border bg-card hover:bg-accent text-sm"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* FINAL CTA */}
        <section className="bg-primary text-primary-foreground">
          <div className="container px-4 py-10 text-center">
            <h2 className="text-2xl md:text-3xl font-bold">Ready to book your Chennai → Trichy cab?</h2>
            <p className="mt-2 opacity-90">Instant confirmation on call or WhatsApp · Pay after the trip.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Button asChild size="lg" variant="secondary" className="min-h-12">
                <a href={TEL}><Phone className="mr-2 h-4 w-4" /> Call 84282 97982</a>
              </Button>
              <Button asChild size="lg" variant="outline" className="min-h-12 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Now
                </a>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-64 bg-card" />}>
        <Footer />
      </Suspense>
    </div>
  );
};

export default ChennaiToTrichyLanding;
