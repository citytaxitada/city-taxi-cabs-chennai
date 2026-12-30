import { PONDY_TEMPO, PONDY_TEMPO_ROUNDTRIP, PONDY_TEMPO_SUMMARY, PONDY_TEMPO_SHORT } from "@/data/pondyTempoFacts";
import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import PondyHubNav from "@/components/routes/PondyHubNav";
import PondyAirportConnectivity from "@/components/routes/PondyAirportConnectivity";
import AICitationStack from "@/components/seo/AICitationStack";
import { PONDY_AI_STACKS, PONDY_BOOKING_PATHS } from "@/data/pondyAiStacks";
import TrustStrip from "@/components/routes/TrustStrip";
import MobileStickyCTA from "@/components/routes/MobileStickyCTA";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { RotateCw, Phone, MessageCircle, Clock, IndianRupee, CheckCircle, Users, Calendar } from "lucide-react";
import { buildBrand, SITE_IMAGE } from "@/data/pondySchemaHelpers";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import { serializeGraph } from "@/lib/schemaSerializer";
import { PONDY_ROUND_TRIP_PRICING } from "@/data/pondyRoundTripContent";

const Footer = lazy(() => import("@/components/Footer"));
const RouteHubBlock = lazy(() => import("@/components/routes/RouteHubBlock"));

const slug = "chennai-to-pondicherry-round-trip-taxi";
const pageUrl = `https://cabschennai.in/${slug}`;
const pageTitle = "Chennai to Pondicherry Round Trip ₹5,680 | 2027 Tariff";
const pageDescription = "2027 Tariff: Chennai–Pondicherry 1-day Sedan ₹5,680. 12+1 AC Tempo ₹14,600, up to 400 km, then ₹25/km. All-inclusive round trip; city or airport.";

const sedanPricing = PONDY_ROUND_TRIP_PRICING;

const faqs = [
  { q: "What are the 2027 Tempo Traveller fares for Pondicherry?", a: PONDY_TEMPO_SUMMARY },
  { q: "What does the Chennai to Pondicherry round-trip fare include?", a: "The 1-day Sedan round trip (₹5,680) is inclusive of all charges and includes up to 300 km; extra kilometres beyond 300 km are ₹14/km. The 1-day SUV ₹8,000 includes up to 300 km, all charges included, extra km ₹18/km. The 1-day Innova Crysta ₹9,000 includes up to 300 km, all charges included, extra km ₹21/km. Multi-day packages cover the vehicle, fuel, driver bata for the entire duration, tolls on ECR/NH-32 and GST; their kilometre allowance and any extra-km rate are confirmed in your written quote before booking." },
  { q: "Sedan or SUV — what should I choose for a 2-day Pondicherry round trip?", a: "Choose Sedan (₹8,900) for 1–3 adults with light luggage. Choose SUV (₹11,900) for 4–6 passengers or when carrying heavy bags; Innova Crysta is a separate category with its own fare." },
  { q: "Will the same driver and vehicle stay with us for all days?", a: "Yes. One driver and one vehicle remain assigned to your booking for the entire round-trip duration. The driver stays at a hotel near yours; his accommodation is already built into the package — no separate driver lodging payment." },
  { q: "What is the kilometre limit on the round-trip package?", a: "The 1-day Sedan round trip includes up to 300 km, which covers the Chennai → Pondicherry → Chennai loop (150 km each way via ECR); extra kilometres are ₹14/km. The 1-day SUV round trip (₹8,000) also includes up to 300 km, with extra kilometres at ₹18/km. The 1-day Innova Crysta round trip (₹9,000) includes up to 300 km, with extra kilometres at ₹21/km. For 2-, 3- or 4-day packages, the kilometre allowance is confirmed in your written quote." },
  { q: "Can I extend the round trip by one day at the last moment?", a: "Yes — pay the per-day rate (₹2,800 sedan / ₹3,500 SUV) plus actual toll. Inform the driver 4 hours before the planned return so we can confirm vehicle availability." },
  { q: "Is the round-trip fare cheaper than booking two one-way drops?", a: "For 1-day same-day return, a round-trip (₹5,680 sedan) is cheaper than two one-way drops (₹3,200 × 2 = ₹6,400) and you keep the cab for local sightseeing. For multi-day with a long Pondicherry stay, two one-way drops can be cheaper if you don't need a vehicle locally." },
  { q: "What if Pondicherry hotel check-in is delayed and the driver has to wait?", a: "Complimentary waiting of up to 60 minutes at every stop. Beyond that ₹100/hr is charged. The driver is informed in advance about your hotel check-in time to plan rest stops." },
  { q: "Do you provide GST invoice for corporate round-trip bookings?", a: "Yes — a GST-compliant invoice with company name and GSTIN is emailed within 24 hours of trip completion. Useful for travel-expense reimbursement and ITC claim where eligible." },
];

const ChennaiToPondicherryRoundTrip = () => {
  const navigate = useNavigate();

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, inLanguage: "en-IN",
        datePublished: "2024-01-15",
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable-answer"] } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Chennai to Pondicherry", item: "https://cabschennai.in/chennai-to-pondicherry-taxi" },
          { "@type": "ListItem", position: 3, name: "Round Trip Taxi", item: pageUrl },
        ] },
      { "@type": "Service", "@id": `${pageUrl}#service`, category: "Round Trip Taxi Service", name: "Chennai to Pondicherry Round Trip Cab",
        description: pageDescription, image: SITE_IMAGE, brand: buildBrand(),
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "City", name: "Pondicherry" }],
        offers: [
          { "@type": "Offer", name: `${PONDY_TEMPO.vehicle} one-day round trip, up to 400 km, all-inclusive`, price: String(PONDY_TEMPO.roundTrip), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan 1 Day Round Trip", price: "5680", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan 2 Days Round Trip", price: "8900", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan 3 Days Round Trip", price: "12400", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan 4 Days Round Trip", price: "16200", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Innova Crysta 1 Day Round Trip", price: "9000", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV 1 Day Round Trip", price: "8000", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV 2 Days Round Trip", price: "11900", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV 3 Days Round Trip", price: "17300", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV 4 Days Round Trip", price: "22600", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
        ],
      },
      buildGbpLocalBusiness({
        id: "https://cabschennai.in/#localbusiness",
        areaServed: [{ "@type": "City", name: "Pondicherry" }],
      }),
      { "@type": "FAQPage", "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  }), []);

  const scrollToBooking = () => navigate(PONDY_BOOKING_PATHS.roundTrip);

  return (
    <>
      <SEOHead path={`/${slug}`} destination="Pondicherry" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Chennai to Pondicherry", href: "/chennai-to-pondicherry-taxi" },
            { label: "Round Trip Taxi" },
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4"><RotateCw className="w-4 h-4 mr-1" /> Round Trip · Same Driver</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">Chennai to Pondicherry Round Trip Cab</h1>
                <aside role="note" aria-label="Quick answer" className="speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-left">
                  <p className="text-base leading-relaxed">
                    <span className="font-semibold text-primary">Quick answer: </span>
                    Chennai → Pondicherry → Chennai round trip costs <strong>₹5,680 (1D), ₹8,900 (2D), ₹12,400 (3D), ₹16,200 (4D)</strong> in a sedan and <strong>₹8,000 / ₹11,900 / ₹17,300 / ₹22,600</strong> in an SUV. The 1-day Sedan ₹5,680 includes up to 300 km, all charges included, extra km ₹14/km; the 1-day SUV ₹8,000 includes up to 300 km, all charges included, extra km ₹18/km; the 1-day Innova Crysta ₹9,000 includes up to 300 km, all charges included, extra km ₹21/km.
                   {" "}{PONDY_TEMPO_SHORT}
                  </p>
                </aside>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Users className="h-5 w-5 text-primary" /><span className="font-semibold">Same driver</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Clock className="h-5 w-5 text-primary" /><span className="font-semibold">1-day sedan: 300 km</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><IndianRupee className="h-5 w-5 text-primary" /><span className="font-semibold">All-inclusive</span></div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}><RotateCw className="w-5 h-5 mr-2" /> Get Round-Trip Quote</Button>
                  <Button size="lg" asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0">
                    <a href="https://wa.me/918428297982?text=Round-trip%20Chennai%20Pondicherry%20quote" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5 mr-2" /> WhatsApp</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          <section className="py-8 bg-background border-b">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-sm md:text-base text-muted-foreground text-justify">
                A <strong>Chennai to Pondicherry round trip cab</strong> keeps the same driver and same vehicle assigned to you for 1–4 days, with toll, GST and driver bata baked in. The 1-day Sedan round trip includes up to 300 km, all charges inclusive, with extra kilometres at ₹14/km. Ideal when you need a <strong>drop taxi service</strong> that doubles as a local sightseeing cab — Auroville, Paradise Beach, French Quarter, Promenade and Pichavaram mangroves are all reachable with the same cab. Searching for a "<strong>cab near me</strong>" with same-day return? Sedan round trip is just ₹5,680.
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Round-Trip Pricing — 1 to 4 Days</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Package</TableHead>
                          <TableHead>Sedan</TableHead>
                          <TableHead>SUV</TableHead>
                          <TableHead className="hidden md:table-cell">Suggested itinerary</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {sedanPricing.map((p) => (
                          <TableRow key={p.days}>
                            <TableCell className="font-medium">{p.days}</TableCell>
                            <TableCell className="font-bold text-primary text-lg">{p.fare}</TableCell>
                            <TableCell className="font-bold text-primary text-lg">{p.suv}</TableCell>
                            <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{p.note}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4 text-justify">
                      {PONDY_TEMPO_ROUNDTRIP} <strong>1-day Sedan ₹5,680:</strong> inclusive of all charges, up to 300 km included, extra kilometres ₹14/km. 1-day SUV ₹8,000: up to 300 km included, all charges included, extra km ₹18/km. 1-day Innova Crysta ₹9,000: up to 300 km included, all charges included, extra km ₹21/km. Multi-day kilometre allowances are confirmed in your written quote. Extra day add-on: ₹2,800 sedan / ₹3,500 SUV plus actual toll.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Why a Round Trip Beats Two One-Way Drops</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { t: "Same driver, same car", d: "No re-explaining luggage, route or stops to a new driver. Trust and comfort compound across the trip." },
                    { t: "Cab available for local sightseeing", d: "Use the cab for Auroville, Paradise Beach, Promenade Beach, Pichavaram day-trip without re-booking each time." },
                    { t: "Predictable single bill", d: "One all-inclusive quote, one GST invoice — easier for corporate reimbursement and group cost-splits." },
                    { t: "No surge on the return leg", d: "Weekend Pondicherry → Chennai one-way fares spike. A round trip locks in today's rate for the return journey." },
                  ].map((item) => (
                    <Card key={item.t}>
                      <CardContent className="pt-4">
                        <div className="flex gap-3">
                          <CheckCircle className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                          <div>
                            <h3 className="font-semibold mb-1">{item.t}</h3>
                            <p className="text-sm text-muted-foreground text-justify">{item.d}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <AICitationStack pathId={`/${slug}`} {...PONDY_AI_STACKS[slug]} />

          <PondyAirportConnectivity />

          <PondyHubNav />

          <Suspense fallback={<div className="min-h-64" aria-hidden="true" />}>
            <RouteHubBlock slug={slug} />
          </Suspense>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center flex items-center justify-center gap-2"><Calendar className="h-7 w-7 text-primary" /> Round-Trip FAQ</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-justify">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-8 p-6 rounded-lg bg-primary/5 border border-primary/20 text-center">
                  <p className="text-lg font-semibold mb-3">Looking for a guided itinerary instead?</p>
                  <Link to="/chennai-to-pondicherry-tour-package" className="underline text-primary">See Pondicherry tour packages with day-by-day plan →</Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
        <MobileStickyCTA onBook={scrollToBooking} whatsappMessage="Hi, I need a Chennai to Pondicherry round-trip quote." />
      </div>
    </>
  );
};

export default ChennaiToPondicherryRoundTrip;
