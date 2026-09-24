import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate, Navigate, useLocation } from "react-router-dom";
import {
  IndianRupee, Clock, MapPin, Phone, Car, ChevronRight, Navigation, ShieldCheck,
} from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { fareDestinations, fareDestinationList } from "@/data/fareDestinations";
import { InterstateNoticeBanner } from "@/components/InterstateNoticeBanner";
import { isInterstateTrip } from "@/lib/pricing";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

// Patch 2 — Fare cluster template
// One component renders all 7 /fare-from-chennai-to-{slug} pages.
const FareClusterPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const slug = pathname.replace(/^\/fare-from-chennai-to-/, "").replace(/\/$/, "");
  const data = slug ? fareDestinations[slug] : null;

  if (!data) {
    return <Navigate to="/tariff" replace />;
  }

  const path = `/fare-from-chennai-to-${data.slug}`;
  const canonical = `https://cabschennai.in${path}`;
  /**
   * Owner-pinned published policy (fixed one-way, all-inclusive). When set, the
   * page must not publish a per-km rate or any extra-charge line for this
   * route — both would contradict the published total.
   */
  const published = data.published ?? null;
  const fixedOneWay = published?.pricingModel === "PUBLISHED_FIXED_ONE_WAY";
  const showPerKm = !fixedOneWay;
  const title = fixedOneWay
    ? `Chennai to ${data.destination} Fare ₹${data.fares.sedan.oneWay.toLocaleString("en-IN")} | One-Way Cab Tariff`
    : `Chennai to ${data.destination} Fare ₹${data.fares.sedan.perKm}/km | One-Way Cab Tariff`;
  const description = `Chennai to ${data.destination} taxi fare: sedan ₹${data.fares.sedan.oneWay.toLocaleString("en-IN")}, SUV ₹${data.fares.suv.oneWay.toLocaleString("en-IN")}, Innova ₹${data.fares.innova.oneWay.toLocaleString("en-IN")}. ${data.distanceKm} km · ${data.driveHours}. 24/7 booking. WhatsApp 84282 97982.`.slice(0, 160);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonical}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Tariff", item: "https://cabschennai.in/tariff" },
          { "@type": "ListItem", position: 3, name: `Chennai to ${data.destination} Fare`, item: canonical },
        ],
      },
      {
        "@type": "TaxiService",
        "@id": `${canonical}#taxiservice`,
        name: `Chennai to ${data.destination} Taxi`,
        provider: { "@id": "https://cabschennai.in/#organization" },
        areaServed: [
          { "@type": "City", name: "Chennai" },
          { "@type": "City", name: data.destination },
        ],
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "INR",
          lowPrice: data.fares.sedan.oneWay,
          highPrice: data.fares.tempo.roundTrip,
          offerCount: 8,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: data.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "ReserveAction",
        target: `https://cabschennai.in/?service=outstation&drop=${encodeURIComponent(data.destination)}#booking`,
        result: { "@type": "Reservation", name: `Chennai to ${data.destination} Cab Booking` },
      },
    ],
  };

  const goBook = () => {
    navigate(`/?service=outstation&drop=${encodeURIComponent(data.destination)}#booking`);
  };

  const otherFares = fareDestinationList.filter((d) => d.slug !== data.slug).slice(0, 6);

  const vehicleRows = [
    { name: "Sedan (Swift Dzire / Etios)", seats: "4 + 1", ...data.fares.sedan },
    { name: "SUV (Ertiga / Xylo)",         seats: "6 + 1", ...data.fares.suv },
    { name: "Innova / Crysta",             seats: "7 + 1", ...data.fares.innova },
    { name: "Tempo Traveller (12 seater)", seats: "12 + 1", ...data.fares.tempo },
  ];

  return (
    <>
      <SEOHead path={path} originCity={`Chennai → ${data.destination}`} />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Tariff", href: "/tariff" },
            { label: `Chennai → ${data.destination} Fare` },
          ]}
          shareUrl={canonical}
          shareTitle={title}
          shareDescription={description}
        />

        <main className="flex-1">
          {/* Hero */}
          {isInterstateTrip("Chennai, Tamil Nadu", data.destination) && (
            <div className="container px-4 max-w-4xl mx-auto pt-4">
              <InterstateNoticeBanner />
            </div>
          )}
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 md:py-12">
            <div className="container px-4 max-w-4xl mx-auto">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <Badge variant="secondary">{data.distanceKm} km</Badge>
                <Badge variant="outline">{data.driveHours}</Badge>
                <Badge variant="outline">24/7 Booking</Badge>
                <Badge variant="outline">No Hidden Charges</Badge>
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">
                Chennai to <span className="text-primary">{data.destination}</span> Taxi Fare
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Transparent per-km fares for one-way and round-trip cabs from Chennai to {data.destination}.
                Sedan, SUV, Innova Crysta and Tempo Traveller — driver bata, GST and night charges shown
                up-front. {data.distanceKm} km · {data.driveHours} drive.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" onClick={goBook}>
                  <Car className="w-4 h-4 mr-2" /> Book Chennai → {data.destination}
                </Button>
                <a href="tel:+918428297982">
                  <Button size="lg" variant="outline">
                    <Phone className="w-4 h-4 mr-2" /> Call 84282 97982
                  </Button>
                </a>
                <a href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer">
                  <Button size="lg" variant="outline">WhatsApp Quote</Button>
                </a>
              </div>
            </div>
          </section>

          {/* Fare Table */}
          <section className="py-8 border-b">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">
                Chennai to {data.destination} Fare Table ({data.distanceKm} km)
              </h2>
              <p className="text-sm text-muted-foreground mb-4">
                {fixedOneWay ? (
                  <>
                    Published one-way fare, inclusive of all charges — no hidden charges. No
                    separate toll, parking, permit, GST or driver bata is billed on this route.
                  </>
                ) : (
                  <>
                    Fares below include fuel and driver salary. Toll, parking and ₹{data.driverBata} driver bata are extra.
                    Night driving charge ₹{data.nightCharge} applies 10 PM–6 AM.
                  </>
                )}
              </p>
              <div className="overflow-x-auto rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/40">
                    <tr className="text-left">
                      <th className="p-3">Vehicle</th>
                      <th className="p-3">Capacity</th>
                      {showPerKm && <th className="p-3">Per KM</th>}
                      <th className="p-3">{fixedOneWay ? "Published One-Way" : "One-Way"} ({data.distanceKm} km)</th>
                      <th className="p-3">Round-Trip ({data.distanceKm * 2} km)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicleRows.map((v) => (
                      <tr key={v.name} className="border-t">
                        <td className="p-3 font-medium">{v.name}</td>
                        <td className="p-3 text-muted-foreground">{v.seats}</td>
                        {showPerKm && <td className="p-3">₹{v.perKm}/km</td>}
                        <td className="p-3 font-semibold">₹{v.oneWay.toLocaleString("en-IN")}</td>
                        <td className="p-3 font-semibold">₹{v.roundTrip.toLocaleString("en-IN")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <ul className="text-xs text-muted-foreground mt-3 space-y-1">
                {fixedOneWay ? (
                  <>
                    <li>• One-way fare is a fixed published rate — {published?.fareSentence}</li>
                    <li>• Inclusive of toll, parking, permit, GST and driver bata. No hidden charges.</li>
                    <li>• Round-trip includes 1 day stay (additional ₹{data.driverBata}/day for multi-day)</li>
                  </>
                ) : (
                  <>
                    <li>• Driver bata: ₹{data.driverBata}/day · Night charge: ₹{data.nightCharge} (10 PM–6 AM)</li>
                    <li>• Toll, parking, inter-state permit and GST extra at actuals</li>
                    <li>• Round-trip includes 1 day stay (additional ₹{data.driverBata}/day for multi-day)</li>
                  </>
                )}
              </ul>
            </div>
          </section>

          {/* Vehicle Types */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Choose Your Vehicle Type</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehicleRows.map((v) => (
                  <Card key={v.name}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold">{v.name}</h3>
                          <p className="text-xs text-muted-foreground">
                            Seats {v.seats}{showPerKm ? ` · ₹${v.perKm}/km` : " · all-inclusive"}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">
                            ₹{v.oneWay.toLocaleString("en-IN")}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {fixedOneWay ? "One-way · all-inclusive" : "One-way"}
                          </p>
                        </div>
                      </div>
                      <Button size="sm" className="w-full mt-3" onClick={goBook}>
                        Book {v.name.split(" ")[0]}
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Route Details */}
          <section className="py-8 bg-muted/30 border-y">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">
                Chennai → {data.destination} Route Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card><CardContent className="p-4 flex items-center gap-3">
                  <MapPin className="w-7 h-7 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Distance</p>
                    <p className="font-semibold">{data.distanceKm} km</p>
                  </div>
                </CardContent></Card>
                <Card><CardContent className="p-4 flex items-center gap-3">
                  <Clock className="w-7 h-7 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Drive Time</p>
                    <p className="font-semibold">{data.driveHours}</p>
                  </div>
                </CardContent></Card>
                <Card><CardContent className="p-4 flex items-center gap-3">
                  <IndianRupee className="w-7 h-7 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Sedan Starts</p>
                    <p className="font-semibold">₹{data.fares.sedan.oneWay.toLocaleString("en-IN")}</p>
                  </div>
                </CardContent></Card>
              </div>

              <h3 className="font-semibold mb-2">Route Highlights</h3>
              <ul className="space-y-1 text-sm text-muted-foreground mb-4">
                {data.highlights.map((h, i) => <li key={i}>• {h}</li>)}
              </ul>

              <h3 className="font-semibold mb-2">Popular Halts</h3>
              <div className="flex flex-wrap gap-2">
                {data.stops.map((s) => (
                  <Badge key={s} variant="outline" className="text-xs">
                    <Navigation className="w-3 h-3 mr-1" /> {s}
                  </Badge>
                ))}
              </div>
            </div>
          </section>

          {/* Trust strip */}
          <section className="py-6">
            <div className="container px-4 max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-3 text-center text-sm">
              <div className="p-3 rounded-lg border">
                <ShieldCheck className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">Fixed Fare</p>
                <p className="text-xs text-muted-foreground">No surge pricing</p>
              </div>
              <div className="p-3 rounded-lg border">
                <Car className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">GPS Tracked</p>
                <p className="text-xs text-muted-foreground">Verified drivers</p>
              </div>
              <div className="p-3 rounded-lg border">
                <Clock className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">24/7 Booking</p>
                <p className="text-xs text-muted-foreground">Instant confirmation</p>
              </div>
              <div className="p-3 rounded-lg border">
                <Phone className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="font-medium">WhatsApp Support</p>
                <p className="text-xs text-muted-foreground">Within 5 minutes</p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-8 bg-muted/20 border-y">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">
                Chennai to {data.destination} Fare FAQs
              </h2>
              <Accordion type="single" collapsible>
                {data.faqs.map((f, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                    <AccordionContent>{f.a}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* Internal links */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">Compare Other Chennai Outstation Fares</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                {otherFares.map((d) => (
                  <Link
                    key={d.slug}
                    to={`/fare-from-chennai-to-${d.slug}`}
                    className="flex items-center justify-between gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                  >
                    <span>Chennai → {d.destination}</span>
                    <span className="text-xs text-muted-foreground">
                      {d.published
                        ? `₹${d.fares.sedan.oneWay.toLocaleString("en-IN")} one-way`
                        : `₹${d.fares.sedan.perKm}/km`}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <Link to={`/${data.routeSlug}`} className="text-primary hover:underline">
                  Full {data.destination} route page →
                </Link>
                <Link to="/tariff" className="text-primary hover:underline">
                  All Chennai taxi tariffs →
                </Link>
                <Link to="/one-way-cab-chennai" className="text-primary hover:underline">
                  One-way cab booking →
                </Link>
                <Link to="/round-trip-taxi-chennai" className="text-primary hover:underline">
                  Round-trip packages →
                </Link>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-10 bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="container px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-3">
                Book Your Chennai → {data.destination} Cab Now
              </h2>
              <p className="text-muted-foreground mb-5 max-w-xl mx-auto">
                Sedan from ₹{data.fares.sedan.oneWay.toLocaleString("en-IN")} · Innova from ₹{data.fares.innova.oneWay.toLocaleString("en-IN")}.
                Driver details shared 60–90 minutes before pickup.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" onClick={goBook}>Book Online</Button>
                <a href="tel:+918428297982">
                  <Button size="lg" variant="outline">
                    <Phone className="w-4 h-4 mr-2" /> +91 84282 97982
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default FareClusterPage;
