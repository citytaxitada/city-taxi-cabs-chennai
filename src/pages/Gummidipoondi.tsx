import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import {
  MapPin, Phone, MessageCircle, Plane, Train, Factory, Car, Clock, Navigation, ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import TLDR from "@/components/TLDR";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { getClusterLeg } from "@/data/clusterLegFacts";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

const PAGE_URL = "https://cabschennai.in/gummidipoondi";
const PHONE_TEL = "+918428297982";
const PHONE_DISPLAY = "+91 84282 97982";
const WHATSAPP =
  "https://wa.me/918428297982?text=Hi,%20I%20need%20a%20taxi%20in%20Gummidipoondi";
/** Gummidipoondi town centre — geographic SERVICE-AREA context only. This is
 *  NOT a City Cabs office; City Cabs has no premises in Gummidipoondi. */
const GEO = { lat: 13.4085, lng: 80.1094 };
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${GEO.lat},${GEO.lng}`;
const DIRECTIONS_LINK = `https://www.google.com/maps/dir/?api=1&destination=${GEO.lat},${GEO.lng}`;

/** Canonical corridor table — every row is read from clusterLegFacts. */
const LEGS: Array<{ to: string; label: string; href?: string; note?: string }> = [
  { to: "Chennai (city)", label: "Gummidipoondi → Chennai", href: "/gummidipoondi-to-chennai-taxi" },
  { to: "Chennai Airport (MAA)", label: "Gummidipoondi → Chennai Airport (MAA)", href: "/airport-transfers" },
  { to: "Sri City", label: "Gummidipoondi → Sri City", href: "/sri-city" },
  { to: "Tada", label: "Gummidipoondi → Tada" },
  { to: "Ponneri", label: "Gummidipoondi → Ponneri" },
  { to: "Sullurupeta", label: "Gummidipoondi → Sullurupeta (town)", href: "/sullurupeta" },
  { to: "Sullurupeta Railway Station (SPE)", label: "Gummidipoondi → Sullurupeta Railway Station (SPE)" },
  { to: "Nellore", label: "Gummidipoondi → Nellore" },
  { to: "Tirupati", label: "Gummidipoondi → Tirupati", note: "Inclusive of all charges" },
  { to: "Tirumala", label: "Gummidipoondi → Tirumala", note: "Inclusive of all charges, hill climb included" },
];

const fareRows = LEGS.map((l) => {
  const leg = getClusterLeg("Gummidipoondi", l.to);
  return { ...l, distance: leg?.distance ?? "", drive: leg?.drive ?? "", sedan: leg?.sedan, suv: leg?.suv, tempo: leg?.tempoTraveller };
});

const faqs = [
  {
    q: "Does City Cabs provide taxi service in Gummidipoondi?",
    a: "Yes. Gummidipoondi is a City Cabs service area with a stationed fleet — sedans, SUVs and Tempo Travellers are dispatched here on pre-booked trips. There is no City Cabs walk-in office in Gummidipoondi; cabs are booked by phone, WhatsApp or online at cabschennai.in and the vehicle reaches your pickup point in Gummidipoondi town, SIPCOT, Manallur, Madharpakkam or along the GNT Road / NH-16 corridor.",
  },
  {
    q: "What are the taxi fares from Gummidipoondi to Chennai?",
    a: "Gummidipoondi to Chennai is 60 km. One-way published fares: Sedan (Dzire/Aura) ₹1,800, SUV (Ertiga/Carens) ₹2,800, Tempo Traveller ₹7,500. The same fares apply in the Chennai → Gummidipoondi direction.",
  },
  {
    q: "How much is a Gummidipoondi to Chennai Airport taxi?",
    a: "Gummidipoondi to Chennai International Airport (MAA) is 60 km via NH-16. One-way published fares: Sedan ₹1,800 and SUV (Ertiga/Carens) ₹2,800. Tempo Traveller for airport transfers is quoted on request. Share your flight number at booking so the pickup is timed to the flight.",
  },
  {
    q: "What is the fare from Gummidipoondi to Sullurupeta Railway Station?",
    a: "Gummidipoondi to Sullurupeta Railway Station (SPE) is 32 km, about 45 minutes. One-way published fares: Sedan ₹2,200 and SUV (Ertiga/Carens) ₹3,300 — the same distance and fares as a Sullurupeta town drop.",
  },
  {
    q: "Can I book a taxi from Gummidipoondi to Tirupati or Tirumala?",
    a: "Yes. Gummidipoondi to Tirupati is 114 km — Sedan ₹3,800, SUV (Ertiga/Carens) ₹6,000. Gummidipoondi to Tirumala is 134 km — Sedan ₹4,200, SUV ₹6,600, hill climb included. Both are published as one-way fares inclusive of all charges: no separate toll, permit or driver allowance lines.",
  },
  {
    q: "Does City Cabs serve industrial and business travel around Gummidipoondi and Manallur?",
    a: "Yes. Business visitors, technical teams, vendors and other travellers heading to the SIPCOT industrial area in Gummidipoondi, the Manallur side (also searched as Manellore) or units along NH-16 can pre-book local and intercity cabs. Trips are quoted per journey; we do not publish any corporate contract, factory tie-up or employee-transport agreement that has not been confirmed.",
  },
];

const Gummidipoondi = () => {
  const today = new Date().toISOString().split("T")[0];
  const title = "Gummidipoondi Taxi & Cab Service | SIPCOT · Airport · 24x7";
  const description =
    "Gummidipoondi taxi and cab service — Tirupati ₹3,800 all-inclusive, Chennai ₹1,800, Sri City ₹1,500, Sullurupeta ₹2,200, Chennai Airport (MAA) ₹1,800. Call +91 84282 97982.";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        url: PAGE_URL,
        name: title,
        description,
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        inLanguage: "en-IN",
        dateModified: today,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Service Network", item: "https://cabschennai.in/service-network" },
          { "@type": "ListItem", position: 3, name: "Gummidipoondi Taxi Service", item: PAGE_URL },
        ],
      },
      {
        "@type": "TaxiService",
        "@id": `${PAGE_URL}#taxiservice`,
        name: "Gummidipoondi Taxi & Cab Service",
        provider: { "@id": "https://cabschennai.in/#organization" },
        areaServed: [
          { "@type": "City", name: "Gummidipoondi", sameAs: "https://en.wikipedia.org/wiki/Gummidipoondi" },
          { "@type": "Place", name: "SIPCOT Gummidipoondi industrial area" },
          { "@type": "Place", name: "Manallur, Madharpakkam, Kavaraipettai, Elavur (NH-16 corridor)" },
          { "@type": "City", name: "Ponneri" },
          { "@type": "City", name: "Tada" },
          { "@type": "City", name: "Sri City" },
          { "@type": "City", name: "Sullurupeta" },
          { "@type": "City", name: "Nellore" },
          { "@type": "City", name: "Tirupati" },
        ],
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        name: "Gummidipoondi local and outstation cab booking",
        serviceType: "Taxi service",
        provider: { "@id": "https://cabschennai.in/#organization" },
        areaServed: { "@type": "City", name: "Gummidipoondi" },
        offers: fareRows
          .filter((r) => r.sedan)
          .map((r) => ({
            "@type": "Offer",
            name: `${r.label} — sedan, one way`,
            price: String(r.sedan).replace(/[₹,]/g, ""),
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
          })),
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead path="/gummidipoondi" originCity="Gummidipoondi" />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Service Network", href: "/service-network" },
            { label: "Gummidipoondi Taxi" },
          ]}
          shareUrl={PAGE_URL}
          shareTitle={title}
          shareDescription={description}
        />

        <main className="flex-1">
          {/* 1 — Answer-first hero */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 md:py-12">
            <div className="container px-4">
              <div className="flex flex-wrap gap-2 mb-3">
                <Badge variant="secondary">Service area · stationed fleet</Badge>
                <Badge variant="secondary">SIPCOT &amp; Manallur industrial travel</Badge>
                <Badge variant="secondary">Thiruvallur district · 601201</Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Gummidipoondi Taxi &amp; Cab Service
              </h1>
              <TLDR>
                City Cabs runs a pre-booked taxi and cab service in Gummidipoondi with a
                stationed sedan, SUV and Tempo Traveller fleet. Gummidipoondi → Chennai is 60 km
                at ₹1,800 sedan, Chennai Airport ₹1,800, Sri City ₹1,500, Sullurupeta ₹2,200 and
                Tirupati ₹3,800 inclusive of all charges. Book on {PHONE_DISPLAY}.
              </TLDR>
              <p className="text-muted-foreground max-w-3xl">
                Gummidipoondi is a taluk town in Thiruvallur district on the GNT Road / NH-16
                corridor between Chennai and the Andhra Pradesh border. City Cabs serves it as a
                service area and stationed-fleet operating hub — cabs are dispatched here for
                local trips, SIPCOT and Manallur industrial visits, railway and airport
                transfers, and intercity drops to Sri City, Tada, Ponneri, Sullurupeta, Nellore,
                Tirupati and Tirumala.
              </p>
              <div className="flex flex-wrap gap-3 mt-5">
                <a href={`tel:${PHONE_TEL}`}>
                  <Button size="lg" className="min-h-12">
                    <Phone className="w-4 h-4 mr-2" /> Call {PHONE_DISPLAY}
                  </Button>
                </a>
                <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline" className="min-h-12">
                    <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                  </Button>
                </a>
                <Link to="/?service=outstation&pickup=Gummidipoondi#booking" rel="nofollow">
                  <Button size="lg" variant="secondary" className="min-h-12">
                    <Car className="w-4 h-4 mr-2" /> Get an instant quote
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* 2 — Local service + stationed fleet */}
          <section className="py-8">
            <div className="container px-4 grid gap-4 md:grid-cols-3">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Car className="w-4 h-4 text-primary" /> Local cab booking in Gummidipoondi
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Book a local cab in Gummidipoondi for station pickups, hospital and bank
                    visits, school and college runs, family travel and shopping trips. Every
                    trip is pre-booked and confirmed before the vehicle is assigned.
                  </p>
                  <p>
                    Pickup points cover Gummidipoondi town, the bus stand, Gummidipoondi railway
                    station, SIPCOT, Manallur, Madharpakkam and the Gummidipoondi Bypass side of
                    NH-16.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-primary" /> What a stationed fleet means
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Gummidipoondi is a <strong>service area and stationed-fleet operating
                    hub</strong>, not a branch office. City Cabs has two physical offices — the
                    Anna Nagar head office in Chennai and the Sri City branch. There is no
                    walk-in counter, storefront or taxi stand in Gummidipoondi.
                  </p>
                  <p>
                    Vehicles positioned along the corridor are allocated to confirmed bookings.
                    Availability depends on the booking, so please book in advance.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" /> Local rentals
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground space-y-2">
                  <p>
                    Hourly rental packages (4 hr / 40 km and 8 hr / 80 km among others) are
                    available for a day of local running around Gummidipoondi, SIPCOT and the
                    nearby corridor. Package rates are published centrally.
                  </p>
                  <Link to="/tariff" className="text-primary underline underline-offset-4">
                    See the local rental tariff
                  </Link>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 3 — Canonical fare table */}
          <section className="py-6" id="fares">
            <div className="container px-4">
              <h2 className="text-2xl font-bold mb-2">Gummidipoondi taxi fares — published one-way rates</h2>
              <p className="text-sm text-muted-foreground mb-4">
                One-way transfer fares confirmed by the business. Tirupati and Tirumala are
                published inclusive of all charges; on the other corridors toll, parking and
                interstate permit are billed at actuals where applicable.
              </p>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-3 font-semibold">Route (one way)</th>
                      <th className="text-left p-3 font-semibold">Distance</th>
                      <th className="text-left p-3 font-semibold">Drive time</th>
                      <th className="text-left p-3 font-semibold">Sedan (Dzire/Aura)</th>
                      <th className="text-left p-3 font-semibold">SUV (Ertiga/Carens)</th>
                      <th className="text-left p-3 font-semibold">Tempo Traveller</th>
                    </tr>
                  </thead>
                  <tbody>
                    {fareRows.map((r) => (
                      <tr key={r.label} className="border-t">
                        <td className="p-3">
                          {r.href ? (
                            <Link to={r.href} className="text-primary underline underline-offset-4">
                              {r.label}
                            </Link>
                          ) : (
                            r.label
                          )}
                          {r.note && (
                            <span className="block text-xs text-muted-foreground">{r.note}</span>
                          )}
                        </td>
                        <td className="p-3">{r.distance}</td>
                        <td className="p-3">{r.drive}</td>
                        <td className="p-3">{r.sedan ?? "On request"}</td>
                        <td className="p-3">{r.suv ?? "On request"}</td>
                        <td className="p-3">{r.tempo ?? "On request"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4 — Route detail sections */}
          <section className="py-6">
            <div className="container px-4 grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Gummidipoondi to Chennai taxi</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  60 km along NH-16 through Elavur, Kavaraipettai, Ponneri junction and Redhills,
                  typically 1 hr 30 min. Sedan ₹1,800, SUV ₹2,800, Tempo Traveller ₹7,500.
                  See the dedicated{" "}
                  <Link to="/gummidipoondi-to-chennai-taxi" className="text-primary underline underline-offset-4">
                    Gummidipoondi → Chennai drop taxi page
                  </Link>{" "}
                  or the reverse{" "}
                  <Link to="/chennai-to-gummidipoondi-taxi" className="text-primary underline underline-offset-4">
                    Chennai → Gummidipoondi route
                  </Link>.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Plane className="w-4 h-4 text-primary" /> Gummidipoondi to Chennai Airport (MAA)
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  60 km via NH-16 and the Outer Ring Road to Meenambakkam. Sedan ₹1,800,
                  SUV ₹2,800. Terminal 1 and Terminal 4 handle domestic flights and Terminal 2 is
                  the international terminal. Share the flight number at booking — see{" "}
                  <Link to="/airport-transfers" className="text-primary underline underline-offset-4">
                    airport transfers
                  </Link>.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Gummidipoondi to Sri City and Tada</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Sri City is 32 km (Sedan ₹1,500, SUV ₹2,500) and Tada is 24 km
                  (Sedan ₹1,200, SUV ₹1,800) across the Andhra Pradesh border on NH-16. Useful
                  for SEZ shift visits, vendor meetings and Tada railway station transfers. More
                  on the{" "}
                  <Link to="/sri-city" className="text-primary underline underline-offset-4">Sri City page</Link>.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Gummidipoondi to Ponneri and Nellore</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Ponneri is 22 km (Sedan ₹1,000, SUV ₹1,600) — the nearest taluk town toward
                  Chennai. Nellore is 110 km up NH-16 (Sedan ₹3,800, SUV ₹5,200) for hospital,
                  court and business trips into coastal Andhra Pradesh.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Train className="w-4 h-4 text-primary" /> Sullurupeta town and Sullurupeta Railway Station (SPE)
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Both are 32 km from Gummidipoondi, about 45 minutes, at Sedan ₹2,200 and
                  SUV ₹3,300. A town drop and a railway station transfer are different travel
                  needs but carry the same published distance and fare. See the{" "}
                  <Link to="/sullurupeta" className="text-primary underline underline-offset-4">
                    Sullurupeta cab page
                  </Link>.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">Gummidipoondi to Tirupati and Tirumala</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  Tirupati is 114 km (Sedan ₹3,800, SUV ₹6,000) and Tirumala is 134 km
                  (Sedan ₹4,200, SUV ₹6,600) with the hill climb included. Both are published as
                  one-way fares <strong>inclusive of all charges</strong> — no separate toll,
                  permit, parking or driver-allowance line.
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 5 — Industrial context */}
          <section className="py-6" id="industrial">
            <div className="container px-4">
              <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
                <Factory className="w-5 h-5 text-primary" /> SIPCOT Gummidipoondi and Manallur industrial travel
              </h2>
              <div className="grid gap-4 md:grid-cols-2 text-sm text-muted-foreground">
                <div className="space-y-3">
                  <p>
                    SIPCOT (the State Industries Promotion Corporation of Tamil Nadu) lists the
                    Gummidipoondi Industrial Park and Export Promotion Industrial Park in
                    Thiruvallur district, and separately the Manallur Industrial Park, also in
                    Thiruvallur district. SIPCOT documentation describes industrial park
                    development in the Manallur and Soorapoondi area of Gummidipoondi taluk.
                  </p>
                  <p>
                    The established industrial estate at Gummidipoondi has been operating for
                    decades. The Manallur and Soorapoondi park development is a newer project
                    and parts of it are still at the proposed or under-development stage — we
                    describe it that way rather than as fully operational.
                  </p>
                  <p>
                    <strong>Manallur</strong> is the authoritative spelling used in government
                    and SIPCOT records; <em>Manellore</em> is a common search spelling for the
                    same area.
                  </p>
                </div>
                <div className="space-y-3">
                  <p>
                    Industrial companies with locations in and around the Gummidipoondi
                    industrial belt — Voltas Limited among them in public regulatory records —
                    make the area a regular destination for business travel.
                  </p>
                  <p>
                    Business visitors, technical teams, vendors and other travellers visiting
                    industrial areas around Gummidipoondi and Manallur can use City Cabs for
                    pre-booked local and intercity transportation: factory and site visits,
                    audits and inspections, airport pickups for visiting teams, railway station
                    transfers and intercity drops.
                  </p>
                  <p className="text-xs">
                    City Cabs does not claim a transport contract, vendor agreement or
                    employee-transport arrangement with any company named here. These are
                    geographic and business-travel references only.
                  </p>
                  <p>
                    For ongoing business travel see{" "}
                    <Link to="/corporate-cab-chennai" className="text-primary underline underline-offset-4">
                      corporate cab services
                    </Link>.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 6 — Local geography / map facade */}
          <section className="py-6" id="area">
            <div className="container px-4 grid gap-4 md:grid-cols-2">
              <div>
                <h2 className="text-2xl font-bold mb-3">Local service geography</h2>
                <p className="text-sm text-muted-foreground mb-3">
                  Around the Gummidipoondi hub, City Cabs covers travel along the GNT Road /
                  NH-16 corridor, subject to booking and route availability:
                </p>
                <ul className="text-sm text-muted-foreground list-disc pl-5 space-y-1">
                  <li><strong>Gummidipoondi town</strong> — bus stand, railway station, market area</li>
                  <li><strong>SIPCOT industrial area</strong> — Gummidipoondi industrial estate</li>
                  <li><strong>Manallur</strong> (searched as Manellore) and Soorapoondi side</li>
                  <li><strong>Madharpakkam</strong> — village corridor west of the highway</li>
                  <li><strong>Kavaraipettai</strong> — City Cabs also serves travel requirements around the wider Gummidipoondi–Kavaraipettai corridor, subject to booking and route availability</li>
                  <li><strong>Elavur</strong> — NH-16 stretch toward Ponneri</li>
                  <li><strong>Gummidipoondi Bypass</strong> — highway navigation landmark used for pickup reference</li>
                </ul>
                <p className="text-xs text-muted-foreground mt-3">
                  These are service and dispatch reference points only. City Cabs has no office,
                  branch or premises at any of them, and fares for locations without a published
                  rate are quoted per trip.
                </p>
              </div>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary" /> Gummidipoondi on the map
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <div
                    className="rounded-md border bg-muted/40 flex flex-col items-center justify-center text-center p-6"
                    style={{ minHeight: 180 }}
                    aria-label="Gummidipoondi service-area location"
                  >
                    <Navigation className="w-6 h-6 text-primary mb-2" aria-hidden="true" />
                    <p className="font-medium text-foreground">Gummidipoondi, Thiruvallur district, Tamil Nadu 601201</p>
                    <p className="text-xs mt-1">
                      {GEO.lat}, {GEO.lng} — geographic service-area reference, not a City Cabs office.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a href={MAPS_LINK} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="min-h-12">Open in Google Maps</Button>
                    </a>
                    <a href={DIRECTIONS_LINK} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="min-h-12">Get directions</Button>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 7 — Vehicles + booking process */}
          <section className="py-6">
            <div className="container px-4 grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-base">Vehicle options</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Sedan — Swift Dzire, Toyota Etios, Hyundai Aura. 4 passengers.</li>
                    <li>SUV — Ertiga, Carens, Xylo, Innova. 6–7 passengers.</li>
                    <li>Innova Crysta — 6–7 passengers, premium comfort.</li>
                    <li>Tempo Traveller — 12 to 17 seats for groups and industrial teams.</li>
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-base">How to book</CardTitle></CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  <ol className="list-decimal pl-5 space-y-1">
                    <li>Call or WhatsApp {PHONE_DISPLAY}, or use the online booking form.</li>
                    <li>Share pickup point in Gummidipoondi, destination, date, time and vehicle.</li>
                    <li>Receive the fare and a booking confirmation with a CC reference.</li>
                    <li>Driver name, number and vehicle details are shared 60–90 minutes before pickup (or by 21:00 the previous evening for early-morning departures).</li>
                  </ol>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* 8 — FAQs */}
          <section className="py-6" id="faq">
            <div className="container px-4">
              <h2 className="text-2xl font-bold mb-3">Gummidipoondi taxi — frequently asked questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((f, i) => (
                  <AccordionItem key={f.q} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* 9 — Related routes and service areas */}
          <section className="py-6 pb-10">
            <div className="container px-4">
              <h2 className="text-2xl font-bold mb-3">Related routes and service areas</h2>
              <div className="flex flex-wrap gap-2 text-sm">
                <Link className="underline underline-offset-4 text-primary" to="/gummidipoondi-to-chennai-taxi">Gummidipoondi to Chennai drop taxi</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/chennai-to-gummidipoondi-taxi">Chennai to Gummidipoondi taxi</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/airport-transfers">Chennai Airport transfers</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/sri-city">Sri City cab service</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/sullurupeta">Sullurupeta cabs</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/chennai-to-tirupati-taxi">Chennai to Tirupati taxi</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/corporate-cab-chennai">Corporate cab Chennai</Link>
                <span className="text-muted-foreground">·</span>
                <Link className="underline underline-offset-4 text-primary" to="/service-network">Full service network</Link>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-40" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Gummidipoondi;
