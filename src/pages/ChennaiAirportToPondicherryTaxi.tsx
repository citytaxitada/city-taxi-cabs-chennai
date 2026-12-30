import { PONDY_TEMPO, PONDY_TEMPO_ROUNDTRIP, PONDY_TEMPO_SUMMARY, PONDY_TEMPO_SHORT } from "@/data/pondyTempoFacts";
import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import PondyHubNav from "@/components/routes/PondyHubNav";
import TrustStrip from "@/components/routes/TrustStrip";
import MobileStickyCTA from "@/components/routes/MobileStickyCTA";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Plane, Phone, MessageCircle, Clock, IndianRupee, CheckCircle, Globe } from "lucide-react";
import { buildBrand, SITE_IMAGE } from "@/data/pondySchemaHelpers";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import AICitationStack from "@/components/seo/AICitationStack";
import PondyAirportConnectivity from "@/components/routes/PondyAirportConnectivity";
import { PONDY_AI_STACKS, PONDY_BOOKING_PATHS } from "@/data/pondyAiStacks";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

const slug = "chennai-airport-to-pondicherry-taxi";
const pageUrl = `https://cabschennai.in/${slug}`;
const pageTitle = "Chennai Airport to Pondicherry Taxi | 2027 Tariff";
const pageDescription = "2027 Tariff: Chennai Airport to Pondicherry Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500; 12+1 AC Tempo ₹12,600 one way. All-inclusive MAA transfer.";

const faqs = [
  { q: "What are the 2027 Tempo Traveller fares for Pondicherry?", a: PONDY_TEMPO_SUMMARY },
  { q: "What is the taxi fare from Chennai Airport to Pondicherry?", a: "MAA airport to Pondicherry is ₹3,200 for a Sedan, ₹4,800 for an SUV and ₹5,500 for an Innova Crysta — all-inclusive, covering airport parking, toll, interstate permit, GST and driver bata. There is no extra charge for parking, toll or permit." },
  { q: "Where will the driver meet me at Chennai Airport?", a: "Yes. Terminal 1 / Terminal 4 handle domestic flights and Terminal 2 handles international flights. For pickup, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb. The driver holds a printed placard with your name. Driver's phone number and live photo are shared on WhatsApp 2 hours before landing." },
  { q: "Do you track international flight delays?", a: "Yes — flight tracking is complimentary. We monitor your flight number via the airline's live feed and dispatch the driver to match the actual landing time, not the scheduled time. No waiting charge for delays up to 90 minutes." },
  { q: "How long is the drive from MAA airport to Pondicherry?", a: "3 to 3.5 hours covering a fixed 150 km via ECR. Drivers exit the airport on GST Road and merge onto ECR at Tambaram or take NH-32 directly based on live traffic." },
  { q: "Do you accept international credit cards for airport pickups?", a: "Yes — Visa, Mastercard, American Express, Apple Pay and Google Pay are accepted at a transparent 4% gateway surcharge. UPI and INR cash are zero-surcharge." },
  { q: "Can I book the airport pickup for a 2 AM landing?", a: "Yes, 24×7 service. There is no night surcharge for late-night arrivals. Pre-book 12 hours in advance for guaranteed allocation." },
  { q: "Will the driver help with luggage and waiting time?", a: "Driver assists with luggage from the trolley to the boot. Complimentary waiting is 60 minutes for international arrivals and 30 minutes for domestic — generous enough for immigration, baggage and arrivals walk." },
  { q: "Can I add a hotel stop in Mahabalipuram on the way?", a: "Yes — a one-time stop at Mahabalipuram (Shore Temple / lunch break) is included free for international guests. Longer sightseeing (>30 minutes) is charged at ₹250/half-hour." },
];

const ChennaiAirportToPondicherryTaxi = () => {
  const navigate = useNavigate();

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, inLanguage: "en-IN",
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        datePublished: "2024-01-15",
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable-answer"] } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Airport Transfers", item: "https://cabschennai.in/airport-transfers" },
          { "@type": "ListItem", position: 3, name: "MAA to Pondicherry", item: pageUrl },
        ] },
      { "@type": "Service", "@id": `${pageUrl}#service`, category: "Airport Drop Taxi Service",
        name: "Chennai Airport (MAA) to Pondicherry Drop Taxi",
        description: pageDescription, image: SITE_IMAGE, brand: buildBrand(),
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: [
          { "@type": "Airport", name: "Chennai International Airport", iataCode: "MAA" },
          { "@type": "City", name: "Pondicherry" },
        ],
        offers: [
          { "@type": "Offer", name: `${PONDY_TEMPO.vehicle} one-way drop, all-inclusive`, price: String(PONDY_TEMPO.oneWay), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan MAA→Pondicherry", price: "3200", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV MAA→Pondicherry", price: "4800", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Innova Crysta MAA→Pondicherry", price: "5500", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
        ],
        potentialAction: {
          "@type": "ReserveAction",
          target: { "@type": "EntryPoint", urlTemplate: pageUrl, actionPlatform: ["https://schema.org/DesktopWebPlatform", "https://schema.org/MobileWebPlatform"] },
          result: { "@type": "TaxiReservation", name: "Chennai Airport to Pondicherry taxi booking" },
        },
      },

      buildGbpLocalBusiness({
        id: "https://cabschennai.in/#localbusiness",
        areaServed: [{ "@type": "City", name: "Pondicherry" }],
      }),
      { "@type": "FAQPage", "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  }), []);

  const scrollToBooking = () => navigate(PONDY_BOOKING_PATHS.airport);

  return (
    <>
      <SEOHead path={`/${slug}`} originCity="Chennai Airport" destination="Pondicherry" />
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
          breadcrumbs={[{ label: "Airport Transfers", href: "/airport-transfers" }, { label: "MAA → Pondicherry" }]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4"><Plane className="w-4 h-4 mr-1" /> Airport Pickup · Flight Tracking</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">Chennai Airport to Pondicherry Taxi</h1>
                <aside role="note" aria-label="Quick answer" className="speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-left">
                  <p className="text-base leading-relaxed">
                    <span className="font-semibold text-primary">Quick answer: </span>
                    Chennai Airport (MAA) to Pondicherry taxi is <strong>₹3,200 (Sedan), ₹4,800 (SUV) or ₹5,500 (Innova Crysta)</strong>, all-inclusive of airport parking, toll and interstate permit. The 150 km drive via ECR takes 3 to 3.5 hours. Free flight tracking, meet-and-greet at arrivals, and 60-minute waiting included for international flights.
                   {" "}{PONDY_TEMPO_SHORT}
                  </p>
                </aside>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Plane className="h-5 w-5 text-primary" /><span className="font-semibold">T1 & T4 pickup</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Clock className="h-5 w-5 text-primary" /><span className="font-semibold">3 – 3.5 hr</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><IndianRupee className="h-5 w-5 text-primary" /><span className="font-semibold">From ₹3,200</span></div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}><Plane className="w-5 h-5 mr-2" /> Book Airport Pickup</Button>
                  <Button size="lg" asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0">
                    <a href="https://wa.me/918428297982?text=MAA%20airport%20to%20Pondicherry%20pickup" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Flight Details</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          <section className="py-8 bg-background border-b">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-sm md:text-base text-muted-foreground text-justify">
                Landing at MAA and need a <strong>Chennai Airport to Pondicherry drop taxi service</strong>? For pickup, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb. The driver carries a printed name placard, flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide, and 60 minutes of free waiting is included. Many international guests search "<strong>cab near me</strong>" right after immigration — pre-book on WhatsApp and you skip the queue, the airport tout markup, and the surge pricing. Mahabalipuram lunch stop is on the house.
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">MAA Airport → Pondicherry Fare</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle</TableHead>
                          <TableHead>Pax + Luggage</TableHead>
                          <TableHead>All-Inclusive Fare</TableHead>
                          <TableHead className="hidden md:table-cell">Best for</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Sedan</TableCell>
                          <TableCell>3 pax + 3 large bags</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹3,200</TableCell>
                          <TableCell className="hidden md:table-cell text-xs">Couples, business travellers</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">SUV</TableCell>
                          <TableCell>6 pax + 6 large bags</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹4,800</TableCell>
                          <TableCell className="hidden md:table-cell text-xs">Families, NRI groups</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Innova Crysta</TableCell>
                          <TableCell>6 pax</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹5,500</TableCell>
                          <TableCell className="hidden md:table-cell text-xs">Extra legroom, premium comfort</TableCell>
                        </TableRow>
                      <TableRow>
                          <TableCell className="font-medium">{PONDY_TEMPO.vehicle}</TableCell>
                          <TableCell>12 passengers + driver</TableCell>
                          <TableCell className="font-bold text-primary">₹{PONDY_TEMPO.oneWay.toLocaleString("en-IN")}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4 text-justify">
                      All three fares are all-inclusive for the fixed 150 km via ECR — airport parking, toll and interstate permit are included, with no extra charge for them. Night ride (22:00 – 06:00): +₹250. International cards: +4% gateway fee. Pre-book with your flight number — flight monitoring is available for applicable pre-booked bookings.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2"><Globe className="h-6 w-6 text-primary" /> What International Travellers Get</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {[
                    "Driver placard with your name at the current airport pickup point",
                    "Free flight tracking — driver adjusts for delays",
                    "60-min waiting included (international) · 30-min (domestic)",
                    "English-speaking driver on request, no extra cost",
                    "Bottled water and phone charger in vehicle",
                    "Optional Mahabalipuram lunch stop (free, on request)",
                    "Visa, Mastercard, Amex, Apple Pay & Google Pay accepted",
                  ].map((b) => (
                    <div key={b} className="flex items-start gap-3 bg-background p-3 rounded-lg border border-border">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <AICitationStack pathId={`/${slug}`} {...PONDY_AI_STACKS[slug]} />

          <PondyAirportConnectivity hideSelfLink />

          <PondyHubNav title="Other Pondicherry Services" />

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Airport Pickup FAQ</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-justify">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-8 p-6 rounded-lg bg-primary/5 border border-primary/20 text-center text-sm">
                  See also: <Link to="/airport-transfers" className="underline text-primary">All Chennai Airport transfer routes</Link> · <Link to="/chennai-to-pondicherry-taxi" className="underline text-primary">Full Pondicherry travel guide</Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
        <MobileStickyCTA onBook={scrollToBooking} whatsappMessage="Hi, I need MAA airport to Pondicherry pickup." />
      </div>
    </>
  );
};

export default ChennaiAirportToPondicherryTaxi;
