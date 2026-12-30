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
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowLeftRight, Phone, MessageCircle, MapPin, Clock, IndianRupee, CheckCircle } from "lucide-react";
import { buildBrand, SITE_IMAGE } from "@/data/pondySchemaHelpers";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

const slug = "pondicherry-to-chennai-taxi";
const pageUrl = `https://cabschennai.in/${slug}`;
const pageTitle = "Pondicherry to Chennai Taxi ₹3,200 | 2027 Tariff";
const pageDescription = "2027 Tariff: Pondicherry to Chennai city or airport drop—Sedan ₹3,200, SUV ₹4,800, Crysta ₹5,500, 12+1 AC Tempo ₹12,600. All-inclusive one way.";

const pondyPickupZones = [
  "French Quarter (Promenade, White Town, Rue Suffren)",
  "Auroville & Matrimandir gate",
  "Sri Aurobindo Ashram / Park Guest House",
  "JIPMER & Gorimedu",
  "Chunnambar / Paradise Beach",
  "Serenity Beach & Kalapet",
  "Pondicherry Bus Stand / Railway Station",
  "Cuddalore Road hotels",
];

const faqs = [
  { q: "What are the 2027 Tempo Traveller fares for Pondicherry?", a: PONDY_TEMPO_SUMMARY },
  { q: "What is the one-way drop fare from Pondicherry to Chennai?", a: "Sedan (Swift Dzire, Etios, Ciaz) is ₹3,200, SUV (Ertiga, Innova) is ₹4,800 and Innova Crysta is ₹5,500 — all fully inclusive of toll, permit, parking, GST and driver bata. These are the same published all-inclusive rates as Chennai → Pondicherry, for the 150 km run via ECR." },
  { q: "Can I get pickup from Auroville or French Quarter hotels?", a: "Yes. Door-to-door pickup is included from anywhere within 10 km of Pondicherry city — Auroville, Matrimandir gate, French Quarter heritage stays, JIPMER, Chunnambar, Serenity Beach, Kalapet, and all bus-stand / railway-station pickups." },
  { q: "Do you drop at Chennai International Airport (MAA)?", a: "Yes — Pondicherry to MAA terminal drop is included in the ₹3,200 sedan / ₹4,800 SUV / ₹5,500 Innova Crysta fare, with no extra charge for airport parking, toll or permit. Drivers are familiar with both Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International) and aim to reach 3 hours before international departures." },
  { q: "How long does Pondicherry to Chennai drive take?", a: "3 hours on ECR (150 km) outside rush hour, 3.5 hours during peak. The fare is fixed for the 150 km ECR route." },
  { q: "Do you offer late-night Pondicherry to Chennai pickups for early flights?", a: "Yes — 24×7 service. There is no night surcharge. Pre-book 12 hours ahead for guaranteed allocation." },
  { q: "Can I pay in cash to the driver?", a: "Yes. Cash, UPI (PhonePe, Google Pay, Paytm), Visa/Mastercard, Amex and bank transfer all accepted. International cards have a transparent 4% gateway fee; UPI is zero-surcharge." },
  { q: "Is the Pondicherry to Chennai drop cheaper than train or bus?", a: "Bus and train are cheaper per seat (₹250–₹600), but a private sedan at ₹3,200 split between 4 passengers works out to ₹800/person door-to-door — usually cheaper than 4 separate AC bus tickets plus pre/post taxi-to-hotel costs, and faster." },
];

const PondicherryToChennaiTaxi = () => {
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
          { "@type": "ListItem", position: 2, name: "Routes", item: "https://cabschennai.in/routes" },
          { "@type": "ListItem", position: 3, name: "Pondicherry to Chennai", item: pageUrl },
        ] },
      { "@type": "Service", "@id": `${pageUrl}#service`, category: "Drop Taxi Service",
        name: "Pondicherry to Chennai One Way Drop Taxi",
        description: pageDescription, image: SITE_IMAGE, brand: buildBrand(),
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: [{ "@type": "City", name: "Pondicherry" }, { "@type": "City", name: "Chennai" }],
        offers: [
          { "@type": "Offer", name: `${PONDY_TEMPO.vehicle} one-way drop, all-inclusive`, price: String(PONDY_TEMPO.oneWay), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Sedan drop", price: "3200", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "SUV drop", price: "4800", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Innova Crysta drop", price: "5500", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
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

  const scrollToBooking = () => navigate(PONDY_BOOKING_PATHS.reverse);

  return (
    <>
      <SEOHead path={`/${slug}`} originCity="Pondicherry" destination="Chennai" />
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
          breadcrumbs={[{ label: "Routes", href: "/routes" }, { label: "Pondicherry to Chennai" }]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4"><ArrowLeftRight className="w-4 h-4 mr-1" /> Return Drop Taxi</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">Pondicherry to Chennai Taxi</h1>
                <aside role="note" aria-label="Quick answer" className="speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-left">
                  <p className="text-base leading-relaxed">
                    <span className="font-semibold text-primary">Quick answer: </span>
                    Pondicherry to Chennai one-way drop taxi is <strong>₹3,200 (Sedan), ₹4,800 (SUV) or ₹5,500 (Innova Crysta)</strong> — the same published all-inclusive rates as Chennai → Pondicherry. The 150 km return drive on ECR takes 3 hours. Pickup from Auroville, French Quarter, JIPMER, Chunnambar and all hotels included.
                   {" "}{PONDY_TEMPO_SHORT}
                  </p>
                </aside>
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><MapPin className="h-5 w-5 text-primary" /><span className="font-semibold">150 km</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><Clock className="h-5 w-5 text-primary" /><span className="font-semibold">3 hr</span></div>
                  <div className="flex items-center gap-2 bg-background/80 px-3 py-2 rounded-lg"><IndianRupee className="h-5 w-5 text-primary" /><span className="font-semibold">From ₹3,200</span></div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}><ArrowLeftRight className="w-5 h-5 mr-2" /> Book Return Drop</Button>
                  <Button size="lg" asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90 border-0">
                    <a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" /> Call 84282 97982</a>
                  </Button>
                  <Button size="lg" asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0">
                    <a href="https://wa.me/918428297982?text=Pondicherry%20to%20Chennai%20drop%20taxi" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5 mr-2" /> WhatsApp</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          <section className="py-8 bg-background border-b">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-sm md:text-base text-muted-foreground text-justify">
                Heading back from Puducherry? Our <strong>Pondicherry to Chennai drop taxi service</strong> is available 24×7 with door-to-door pickup from Auroville, French Quarter, JIPMER, Chunnambar and Serenity Beach. If you've searched "<strong>cab near me Pondicherry to Chennai</strong>", you'll find the all-inclusive ₹3,200 sedan / ₹4,800 SUV / ₹5,500 Innova Crysta drop fare for this leg — no return-leg loading, MAA airport drop included.
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Pondicherry to Chennai Fare — Same Rate, Both Directions</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle</TableHead>
                          <TableHead>Capacity</TableHead>
                          <TableHead>All-Inclusive Fare</TableHead>
                          <TableHead className="hidden md:table-cell">Travel Time</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Sedan</TableCell>
                          <TableCell>4 pax</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹3,200</TableCell>
                          <TableCell className="hidden md:table-cell">3 hr</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">SUV</TableCell>
                          <TableCell>6 – 7 pax</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹4,800</TableCell>
                          <TableCell className="hidden md:table-cell">3 hr</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Innova Crysta</TableCell>
                          <TableCell>6 pax</TableCell>
                          <TableCell className="font-bold text-primary text-lg">₹5,500</TableCell>
                          <TableCell className="hidden md:table-cell">3 hr</TableCell>
                        </TableRow>
                      <TableRow>
                          <TableCell className="font-medium">{PONDY_TEMPO.vehicle}</TableCell>
                          <TableCell>12 passengers + driver</TableCell>
                          <TableCell className="font-bold text-primary">₹{PONDY_TEMPO.oneWay.toLocaleString("en-IN")}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4 text-justify">
                      Same published all-inclusive rates as Chennai → Pondicherry (150 km via ECR): toll, permit, parking, GST and driver bata included. Night ride (22:00 – 06:00): +₹250. MAA airport drop included with no extra charge for airport parking, toll or permit. Drops beyond 10 km of central Chennai (e.g. Tambaram, Avadi, Sriperumbudur) charged ₹15/km extra, confirmed before pickup.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Pickup Points in Pondicherry — Door-to-Door</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {pondyPickupZones.map((zone) => (
                    <div key={zone} className="flex items-start gap-3 bg-background p-3 rounded-lg border border-border">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{zone}</span>
                    </div>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-justify">
                  Drivers carry GPS plus a printed Pondicherry hotel index, so heritage stays in narrow French Quarter lanes and Auroville guest houses are reached without any "where exactly is your hotel?" calls.
                </p>
              </div>
            </div>
          </section>

          <AICitationStack pathId={`/${slug}`} {...PONDY_AI_STACKS[slug]} />

          <PondyAirportConnectivity />

          <PondyHubNav title="Other Pondicherry Cab Services" />

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Pondicherry → Chennai FAQ</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-justify">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-8 p-6 rounded-lg bg-primary/5 border border-primary/20 text-center text-sm">
                  Heading the other way next time? See the <Link to="/chennai-to-pondicherry-taxi" className="underline text-primary">Chennai → Pondicherry hub</Link> with full travel guide.
                </div>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
        <MobileStickyCTA onBook={scrollToBooking} whatsappMessage="Hi, I need a Pondicherry to Chennai drop taxi." />
      </div>
    </>
  );
};

export default PondicherryToChennaiTaxi;
