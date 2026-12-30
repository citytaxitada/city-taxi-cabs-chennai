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
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { MapPinned, Phone, MessageCircle, Sun, Moon, Waves, Landmark, TreePine } from "lucide-react";
import { buildBrand, SITE_IMAGE } from "@/data/pondySchemaHelpers";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

const slug = "chennai-to-pondicherry-tour-package";
const pageUrl = `https://cabschennai.in/${slug}`;
const pageTitle = "Chennai to Pondicherry Tour Package | 2027 Tariff";
const pageDescription = "2027 Tariff: Pondicherry tours from ₹5,680 Sedan. 12+1 AC Tempo one-day tour ₹14,600, up to 400 km, then ₹25/km; Mahabalipuram and ECR stops.";

const itineraries = [
  {
    title: "1-Day Pondicherry Highlights",
    fare: "Sedan ₹5,680 · SUV ₹8,000 · Innova Crysta ₹9,000",
    note: PONDY_TEMPO_ROUNDTRIP + " 1-day Sedan ₹5,680: up to 300 km, all charges included, extra km ₹14/km. 1-day SUV ₹8,000: up to 300 km, all charges included, extra km ₹18/km. 1-day Innova Crysta ₹9,000: up to 300 km, all charges included, extra km ₹21/km.",
    icon: Sun,
    plan: [
      "06:00 — Chennai pickup, ECR drive with breakfast stop at Mahabalipuram",
      "10:00 — Reach Pondicherry, walk Promenade Beach & Rock Beach",
      "11:30 — Auroville Visitor Centre + Matrimandir viewpoint",
      "13:30 — French Quarter lunch (Villa Shanti / Surguru)",
      "15:00 — Manakula Vinayagar Temple + Sri Aurobindo Ashram",
      "16:30 — Paradise Beach boat ride (Chunnambar)",
      "18:30 — Return drive on ECR · sunset stop at Marakkanam salt pans",
      "22:00 — Chennai drop",
    ],
  },
  {
    title: "2-Day Pondicherry + Auroville",
    fare: "Sedan ₹8,900 · SUV ₹11,900",
    icon: Waves,
    plan: [
      "Day 1: Chennai → Mahabalipuram → Pondicherry · check in to French Quarter heritage stay · evening at Promenade · French dinner",
      "Day 2: Sunrise at Rock Beach · Auroville Matrimandir inner-chamber pass (advance booking) · Paradise Beach kayaking · Hidesign / Auroshikha shopping · evening departure to Chennai",
    ],
  },
  {
    title: "3-Day Pondicherry + Pichavaram + Chidambaram",
    fare: "Sedan ₹12,400 · SUV ₹17,300",
    icon: Landmark,
    plan: [
      "Day 1: Chennai → Pondicherry · Promenade + French Quarter walk · Aurobindo Ashram",
      "Day 2: Auroville + Paradise Beach + Serenity Beach surf · evening Tanto / Bay of Buddha dinner",
      "Day 3: Pondicherry → Pichavaram mangrove boat ride (TTDC) → Chidambaram Nataraja Temple darshan → return Chennai overnight",
    ],
  },
  {
    title: "4-Day South Coast Heritage",
    fare: "Sedan ₹16,200 · SUV ₹22,600",
    icon: TreePine,
    plan: [
      "Day 1: Chennai → Mahabalipuram → Pondicherry",
      "Day 2: Pondicherry city + Auroville + beach",
      "Day 3: Pondicherry → Chidambaram → Tranquebar (Danish fort) overnight",
      "Day 4: Tranquebar → Velankanni shrine → Karaikal beach → return Chennai",
    ],
  },
];

const faqs = [
  { q: "What are the 2027 Tempo Traveller fares for Pondicherry?", a: PONDY_TEMPO_SUMMARY },
  { q: "What is included in the Chennai to Pondicherry tour package?", a: "The all-inclusive package covers a private cab (sedan or SUV), fuel, driver bata, driver accommodation, all tolls and GST. Hotel stays, monument tickets, Matrimandir passes, boat rides and meals are paid separately and can be pre-arranged on request." },
  { q: "Can I customise the Pondicherry itinerary?", a: "Yes — every itinerary is fully flexible. Add Mahabalipuram + Crocodile Park, swap Auroville for Serenity Beach surf, replace Pichavaram with Gingee Fort, extend a day for Karaikal/Velankanni. WhatsApp +91 84282 97982 with your wishlist and we'll redraw the plan in 15 minutes." },
  { q: "Do you book Matrimandir inner-chamber passes?", a: "We share the official Auroville pass-booking link with the booking confirmation. Inner-chamber passes must be applied 2 days in advance on the official Auroville website. We can also help with hotel coordination near Auroville." },
  { q: "What is the best season for the Pondicherry tour package?", a: "October to March is peak season — pleasant 22–30°C, ideal for beach and walking tours. April–June is hot (30–38°C) but quieter and 20% cheaper hotels. July–September monsoon is romantic and budget-friendly; mangrove boat rides may pause during heavy rain." },
  { q: "Are these itineraries suitable for elderly parents / kids under 10?", a: "Yes — all itineraries are paced with rest breaks every 90 minutes, hotel naps are built into the 2D/3D plans, and you should share mobility and luggage needs before booking. Child seats are not offered. Avoid the 3-day Pichavaram/Chidambaram itinerary for very elderly travellers as the temple involves steps and standing." },
  { q: "Can the same package start from Chennai Airport (MAA)?", a: "Yes — we offer direct MAA airport pickup with flight tracking and meet-and-greet at arrivals. Add ₹0 for terminal pickup (no surcharge). See our dedicated Airport → Pondicherry page for arrival logistics." },
];

const ChennaiToPondicherryTourPackage = () => {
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
          { "@type": "ListItem", position: 3, name: "Tour Package", item: pageUrl },
        ] },
      { "@type": "TouristTrip", "@id": `${pageUrl}#trip`,
        name: "Chennai to Pondicherry Tour Package with Cab",
        description: "Multi-day Pondicherry tour packages from Chennai covering French Quarter, Auroville, Promenade, Paradise Beach, Pichavaram and Chidambaram.",
        image: SITE_IMAGE,
        brand: buildBrand(),
        touristType: ["Families", "Couples", "Heritage Enthusiasts", "International Tourists"],
        partOfTrip: { "@type": "Trip", name: "South India Coast Tour" },
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        offers: [
          { "@type": "Offer", name: `${PONDY_TEMPO.vehicle} one-day round trip, up to 400 km, all-inclusive`, price: String(PONDY_TEMPO.roundTrip), priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "1 Day Pondicherry tour (Sedan)", price: "5680", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "2 Day Pondicherry tour (Sedan)", price: "8900", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "3 Day Pondicherry tour (Sedan)", price: "12400", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "4 Day Pondicherry tour (Sedan)", price: "16200", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "Innova Crysta 1 Day Round Trip", price: "9000", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "1 Day Pondicherry tour (SUV)", price: "8000", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "2 Day Pondicherry tour (SUV)", price: "11900", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "3 Day Pondicherry tour (SUV)", price: "17300", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
          { "@type": "Offer", name: "4 Day Pondicherry tour (SUV)", price: "22600", priceCurrency: "INR", availability: "https://schema.org/InStock", url: pageUrl },
        ],
        itinerary: itineraries.map((it) => ({
          "@type": "ItemList",
          name: it.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: it.plan.length,
          itemListElement: it.plan.map((step, i) => ({ "@type": "ListItem", position: i + 1, name: step })),
        })),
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
            { label: "Tour Package" },
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4"><MapPinned className="w-4 h-4 mr-1" /> Day-by-day Itineraries</Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">Chennai to Pondicherry Tour Package</h1>
                <aside role="note" aria-label="Quick answer" className="speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-left">
                  <p className="text-base leading-relaxed">
                    <span className="font-semibold text-primary">Quick answer: </span>
                    Pondicherry tour packages from Chennai start at <strong>₹5,680 (1 day), ₹8,900 (2 days), ₹12,400 (3 days), ₹16,200 (4 days)</strong> in a sedan. The 1-day Sedan tour is inclusive of all charges with up to 300 km included (extra km ₹14/km). Each plan includes a private cab covering French Quarter, Auroville, Paradise Beach and optional Pichavaram + Chidambaram extensions.
                   {" "}{PONDY_TEMPO_SHORT}
                  </p>
                </aside>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}><MapPinned className="w-5 h-5 mr-2" /> Customise My Plan</Button>
                  <Button size="lg" asChild className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0">
                    <a href="https://wa.me/918428297982?text=Pondicherry%20tour%20package%20enquiry" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5 mr-2" /> WhatsApp</a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          <section className="py-8 bg-background border-b">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-sm md:text-base text-muted-foreground text-justify">
                Every <strong>Chennai to Pondicherry tour package</strong> below is built around a private chauffeur-driven cab — the same vehicle and driver stay with your group from pickup to drop. If you've been looking up a "<strong>cab near me</strong>" or a dependable <strong>drop taxi service</strong> that can flex into a multi-day Pondicherry itinerary, swap any stop in the plan (Auroville, Mahabalipuram, Pichavaram, Chidambaram, Tranquebar) and we'll redraw it on WhatsApp in 15 minutes — no rebooking, no fare reset.
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Choose Your Pondicherry Itinerary</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {itineraries.map((it) => {
                    const Icon = it.icon;
                    return (
                      <Card key={it.title}>
                        <CardHeader>
                          <CardTitle className="flex items-start gap-2 text-lg">
                            <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span>{it.title}</span>
                          </CardTitle>
                          <p className="text-primary font-semibold text-sm">{it.fare} · all-inclusive cab</p>
                          {"note" in it && it.note ? <p className="text-xs text-muted-foreground mt-1">{it.note}</p> : null}
                        </CardHeader>
                        <CardContent>
                          <ol className="space-y-2 text-sm text-muted-foreground list-decimal pl-5">
                            {it.plan.map((step, i) => <li key={i} className="text-justify">{step}</li>)}
                          </ol>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
                <p className="text-sm text-muted-foreground mt-6 text-justify text-center">
                  <Moon className="inline h-4 w-4 mr-1 text-primary" />
                  Package fare covers the cab only. Hotels, Matrimandir passes, boat tickets and meals are billed at actuals — we'll share recommended-hotel rate sheets and pre-book on request.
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
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Tour Package FAQ</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`f${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-justify">{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-8 p-6 rounded-lg bg-primary/5 border border-primary/20 text-center">
                  <p className="text-sm">Travelling solo or arriving by flight? See <Link to="/chennai-airport-to-pondicherry-taxi" className="underline text-primary">Airport → Pondicherry</Link> or <Link to="/chennai-to-pondicherry-one-way-taxi" className="underline text-primary">one-way drop</Link>.</p>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={null}><Footer /></Suspense>
        <MobileStickyCTA onBook={scrollToBooking} whatsappMessage="Hi, I'd like a Pondicherry tour package plan." />
      </div>
    </>
  );
};

export default ChennaiToPondicherryTourPackage;
