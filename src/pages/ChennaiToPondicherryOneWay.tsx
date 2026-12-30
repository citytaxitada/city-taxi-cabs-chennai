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
import { Car, Phone, MessageCircle, MapPin, Clock, IndianRupee, CheckCircle, Route, Navigation } from "lucide-react";
import { buildBrand, buildTripSchema, SITE_IMAGE } from "@/data/pondySchemaHelpers";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import { serializeGraph } from "@/lib/schemaSerializer";
import { pondicherryForwardCopy } from "@/data/commercialCopy";

const Footer = lazy(() => import("@/components/Footer"));

// Owner-pinned published authority (canonicalFacts.ts → commercialCopy.ts).
const pondy = pondicherryForwardCopy!;

const slug = "chennai-to-pondicherry-one-way-taxi";
const pageUrl = `https://cabschennai.in/${slug}`;
const pageTitle = "Chennai to Pondicherry One Way Taxi | 2027 Tariff";
const pageDescription = "2027 Tariff: Chennai to Pondicherry drop—Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500, 12+1 AC Tempo ₹12,600. 150 km, all-inclusive; city or airport.";

const faqs = [
  { q: "What are the 2027 Tempo Traveller fares for Pondicherry?", a: PONDY_TEMPO_SUMMARY },
  { q: "What is the exact one-way drop fare from Chennai to Pondicherry?", a: "Sedan (Swift Dzire, Etios, Aura, Ciaz) is ₹3,200, SUV (Ertiga, Rumion) is ₹4,800 and Innova Crysta is ₹5,500 — both fully inclusive of toll, GST and driver bata. No hidden surcharges, no per-kilometre meter once the trip is confirmed." },
  { q: "Why is one-way cheaper than round trip from Chennai to Pondicherry?", a: "A one-way drop taxi charges only for the outbound 150 km. The empty return leg is covered by the operator on the back-haul, so you save roughly 40–45% compared to a same-day round-trip booking." },
  { q: "How many hours does the one-way Chennai to Pondicherry drive take?", a: "3 to 3.5 hours via East Coast Road (ECR / SH-49) covering 150 km. NH-32 via Tindivanam is 165 km and slightly faster in off-peak hours. Drivers pick the faster route based on live Google Maps traffic." },
  { q: "Are tolls and driver allowance included in ₹3,200?", a: "Yes. The ₹3,200 sedan, ₹4,800 SUV and ₹5,500 Innova Crysta fares are all-inclusive — Marakkanam toll, ECR road tax and the standard driver bata are already built in. You pay the quoted amount, nothing extra." },
  { q: "Can I get pickup from anywhere in Chennai?", a: "Yes. Door-to-door pickup is included from any address inside Chennai city limits — Anna Nagar, T. Nagar, OMR, Velachery, Tambaram, Porur, ECR, Adyar, Mylapore, Guindy, Kilpauk, Sholinganallur and 30+ pickup zones. Airport pickup (MAA) is also available without surcharge." },
  { q: "What happens if my drop point in Pondicherry is outside the city?", a: "Drops up to 10 km beyond the official Pondicherry city limit (covering Auroville, Chunnambar, Serenity Beach, Kalapet, JIPMER) are included. Beyond that we charge a transparent ₹15/km extra, confirmed before pickup." },
  { q: "Do you offer one-way taxi from Chennai Airport directly to Pondicherry hotels?", a: "Yes — most international travellers book the airport (MAA) → Pondicherry hotel one-way. Flight monitoring is available for applicable pre-booked bookings; the driver meets you with a name placard at the current airport pickup point, with 60 minutes of free waiting for international flights." },
  { q: "Is night-time pickup available for early-morning Pondicherry arrivals?", a: "Yes. We operate 24×7 with no night surcharge at any hour — the quoted fare is final." },
];

const ChennaiToPondicherryOneWay = () => {
  const navigate = useNavigate();

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: pageTitle,
        description: pageDescription,
        inLanguage: "en-IN",
        datePublished: "2024-01-15",
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable-answer"] },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Chennai to Pondicherry", item: "https://cabschennai.in/chennai-to-pondicherry-taxi" },
          { "@type": "ListItem", position: 3, name: "One Way Drop Taxi", item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        serviceType: "Drop Taxi Service",
        name: "Chennai to Pondicherry One Way Drop Taxi",
        description: pageDescription,
        image: SITE_IMAGE,
        brand: buildBrand(),
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: [
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: "Pondicherry" },
        ],
        offers: [
          { "@type": "Offer", name: `${PONDY_TEMPO.vehicle} one-way drop, all-inclusive`, price: String(PONDY_TEMPO.oneWay), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan one-way drop (all-inclusive)", price: "3200", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV one-way drop (all-inclusive)", price: "4800", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Innova Crysta one-way drop (all-inclusive)", price: "5500", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
        ],
      },
      buildTripSchema(pageUrl, { from: "Chennai", to: "Pondicherry", distance: pondy.distanceText, price: String(pondy.sedan), subjectOf: `${pageUrl}#service` }),
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#howto`,
        name: "How to book a Chennai to Pondicherry one-way drop taxi",
        totalTime: "PT2M",
        step: [
          { "@type": "HowToStep", position: 1, name: "Enter trip details", text: "Pick Chennai pickup point and Pondicherry drop address, choose date and time." },
          { "@type": "HowToStep", position: 2, name: "Select vehicle", text: "Choose Sedan ₹3,200, SUV ₹4,800 or Innova Crysta ₹5,500 — all-inclusive of toll, tax and driver bata." },
          { "@type": "HowToStep", position: 3, name: "Confirm on WhatsApp", text: "Receive driver and vehicle details on WhatsApp after booking confirmation. Pay after the trip ends." },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  }), []);

  const scrollToBooking = () => navigate(PONDY_BOOKING_PATHS.oneWay);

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
            { label: "One Way Drop Taxi" },
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4"><Car className="w-4 h-4 mr-1" /> One Way Drop Taxi</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">Chennai to Pondicherry One Way Taxi</h1>
                <aside role="note" aria-label="Quick answer" className="speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-left">
                  <p className="text-base leading-relaxed">
                    <span className="font-semibold text-primary">Quick answer: </span>
                    Chennai to Pondicherry one-way drop taxi is <strong>₹3,200 (Sedan), ₹4,800 (SUV) or ₹5,500 (Innova Crysta)</strong>, fully inclusive of toll, GST and driver bata. The 150 km journey on East Coast Road takes 3 to 3.5 hours. Book in under 2 minutes on WhatsApp; pay after the trip.
                   {" "}{PONDY_TEMPO_SHORT}
                  </p>
                </aside>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><MapPin className="h-5 w-5 text-primary" /><span className="font-semibold">150 km</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Clock className="h-5 w-5 text-primary" /><span className="font-semibold">3 – 3.5 hr</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><IndianRupee className="h-5 w-5 text-primary" /><span className="font-semibold">From ₹3,200 all-in</span></div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}><Car className="w-5 h-5 mr-2" /> Book Now</Button>
                  <Button size="lg" asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 border-0">
                    <a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" /> Call 84282 97982</a>
                  </Button>
                  <Button size="lg" asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0">
                    <a href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5 mr-2" /> WhatsApp</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          <section className="py-8 bg-background border-b">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-sm md:text-base text-muted-foreground text-justify">
                Searching for a reliable <strong>drop taxi service from Chennai to Pondicherry</strong> or "<strong>cab near me</strong>" for an early-morning ECR run? City Cabs Chennai offers one-way sedan, SUV and Innova Crysta options with transparent all-inclusive pricing and zero return-fare loading on advance booking. Most bookings are confirmed on WhatsApp in under 2 minutes — pay after the trip via UPI, cash, or international card. Popular pickups: T. Nagar, Anna Nagar, OMR, ECR, Velachery, Tambaram, Adyar, Porur, Sholinganallur and Chennai International Airport (MAA).
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">All-Inclusive One Way Fare — Nothing Extra at the End of the Trip</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle</TableHead>
                          <TableHead>Capacity</TableHead>
                          <TableHead>All-Inclusive Fare</TableHead>
                          <TableHead className="hidden md:table-cell">Includes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Sedan — Swift Dzire, Etios, Ciaz, Aura</TableCell>
                          <TableCell>4 passengers</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹3,200</TableCell>
                          <TableCell className="hidden md:table-cell text-xs">Toll · GST · Driver bata</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">SUV — Ertiga, Rumion, Innova</TableCell>
                          <TableCell>6 – 7 passengers</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹4,800</TableCell>
                          <TableCell className="hidden md:table-cell text-xs">Toll · GST · Driver bata</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Innova Crysta</TableCell>
                          <TableCell>6 – 7 passengers</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹5,500</TableCell>
                          <TableCell className="hidden md:table-cell text-xs">Toll · GST · Driver bata</TableCell>
                        </TableRow>
                      <TableRow>
                          <TableCell className="font-medium">{PONDY_TEMPO.vehicle}</TableCell>
                          <TableCell>12 passengers + driver</TableCell>
                          <TableCell className="font-bold text-primary">₹{PONDY_TEMPO.oneWay.toLocaleString("en-IN")}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4 text-justify">
                      No night surcharge. International card payments: +4% gateway fee. Drops beyond 10 km of Pondicherry city limit charged at ₹15/km (confirmed before pickup). GST tax invoice emailed after the trip for corporate claims.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Which Route Do Drivers Take — ECR vs NH-32?</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Route className="h-5 w-5 text-primary" /> East Coast Road (ECR / SH-49)</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><strong>Distance:</strong> 150 km · <strong>Time:</strong> 3 hr</li>
                        <li><strong>Toll:</strong> Marakkanam plaza ₹100</li>
                        <li><strong>Scenery:</strong> Bay of Bengal, casuarina groves, salt pans, Mahabalipuram</li>
                        <li><strong>Best for:</strong> First-time tourists, photo stops, weekend trips</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-lg flex items-center gap-2"><Navigation className="h-5 w-5 text-primary" /> NH-32 via Tindivanam</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><strong>Distance:</strong> 165 km · <strong>Time:</strong> 2 hr 50 min off-peak</li>
                        <li><strong>Toll:</strong> Paranur + Tindivanam ≈ ₹150</li>
                        <li><strong>Scenery:</strong> Inland highway, fewer stops, smoother surface</li>
                        <li><strong>Best for:</strong> Business travel, monsoon, late-night drops</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-justify">
                  Our drivers check live Google Maps traffic 30 minutes before departure and pick the faster of the two. The fare stays the same — ECR or NH-32, you pay one all-inclusive price.
                </p>
              </div>
            </div>
          </section>

          <AICitationStack pathId={`/${slug}`} {...PONDY_AI_STACKS[slug]} />

          <PondyAirportConnectivity />

          <PondyHubNav />

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">One-Way Drop FAQ</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-justify">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-8 p-6 rounded-lg bg-primary/5 border border-primary/20 text-center">
                  <p className="text-lg font-semibold mb-3">Need a round-trip or multi-day Pondicherry package?</p>
                  <div className="flex flex-wrap gap-2 justify-center text-sm">
                    <Link to="/chennai-to-pondicherry-round-trip-taxi" className="underline text-primary">Round-trip pricing</Link>
                    <span>·</span>
                    <Link to="/chennai-to-pondicherry-tour-package" className="underline text-primary">Tour package itineraries</Link>
                    <span>·</span>
                    <Link to="/chennai-airport-to-pondicherry-taxi" className="underline text-primary">Airport → Pondicherry</Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
        <MobileStickyCTA onBook={scrollToBooking} whatsappMessage={`Hi, I'd like a Chennai to Pondicherry one-way drop taxi quote.`} />
      </div>
    </>
  );
};

export default ChennaiToPondicherryOneWay;
