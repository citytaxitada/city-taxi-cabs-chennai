import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, Briefcase, Plane, MapPin } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

/**
 * /reliable-cab-booking-service-in-chennai
 *
 * Sister landing page for the long-tail query
 * "reliable cab booking service in Chennai". Self-canonical and
 * indexable (June-2026 GSC recovery). Unique copy distinct from
 * /book-reliable-cabs-in-chennai and /cab-booking-chennai.
 */
const ReliableCabBookingServiceAlias = () => {
  const pageUrl = "https://cabschennai.in/reliable-cab-booking-service-in-chennai";
  const title = "Reliable Cab Booking Service in Chennai – 24/7";
  const description =
    "Reliable cab booking service in Chennai for airport pickups, outstation drops, corporate travel and weddings. GST invoice, fixed slab fares, verified drivers. Call 84282 97982.";

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        about: { "@id": "https://cabschennai.in/#localbusiness" },
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Reliable Cab Booking Service in Chennai", item: pageUrl },
        ],
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: "Reliable Cab Booking Service — Chennai",
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: { "@type": "City", name: "Chennai" },
        serviceType: ["Corporate Cab", "Airport Transfer", "Outstation Cab", "Wedding Car"],
      },
    ],
  };

  return (
    <>
      <SEOHead path="/reliable-cab-booking-service-in-chennai" />
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <script type="application/ld+json">{serializeGraph(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[{ label: "Reliable Cab Booking Service in Chennai" }]}
          shareUrl={pageUrl}
          shareTitle={title}
          shareDescription={description}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-secondary/10 via-background to-primary/10 py-10">
            <div className="container">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Reliable Cab Booking Service in Chennai
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                City Cabs Chennai operates an end-to-end reliable cab booking service for
                airport transfers, outstation trips, corporate employee travel, wedding
                fleets and full-day local rentals. We dispatch sedans, SUVs, Tempo
                Travellers and luxury cars across Chennai, Tamil Nadu and South India with
                a GST invoice, fixed slab fares and verified, police-checked chauffeurs
                — booked online, on WhatsApp or by phone, 24 hours a day.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="tel:+918428297982">
                    <Phone className="w-5 h-5 mr-2" /> Call +91 84282 97982
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href="https://wa.me/918428297982?text=I%20want%20a%20reliable%20cab%20booking%20in%20Chennai"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp Booking
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="/#booking">Open Booking Form</a>
                </Button>
              </div>
            </div>
          </section>

          <section className="py-10">
            <div className="container grid md:grid-cols-3 gap-6">
              <Card>
                <CardContent className="p-6">
                  <Briefcase className="w-8 h-8 text-primary mb-3" />
                  <h2 className="text-xl font-semibold mb-2">Corporate &amp; Employee Travel</h2>
                  <p className="text-muted-foreground">
                    Monthly billing, dedicated account manager, employee pickup/drop
                    rosters for Anna Nagar, OMR, ECR, Tambaram, Sri City, Sriperumbudur and
                    other corridors. Audit-ready GST invoices every cycle.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Plane className="w-8 h-8 text-primary mb-3" />
                  <h2 className="text-xl font-semibold mb-2">Chennai Airport (MAA) Transfers</h2>
                  <p className="text-muted-foreground">
                    Flight-tracked pickup at T1/T2/T4, 30 min free wait (domestic) · 60 min (international), meet-and-greet
                    at arrivals. Fixed sedan ₹800 / SUV ₹1,200 to most Chennai localities;
                    OMR/ECR and Tambaram from ₹650.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <MapPin className="w-8 h-8 text-primary mb-3" />
                  <h2 className="text-xl font-semibold mb-2">Outstation &amp; One-Way Drops</h2>
                  <p className="text-muted-foreground">
                    One-way drops to Tirupati, Bangalore, Pondicherry, Madurai, Coimbatore,
                    Trichy, Salem, Sri City, Nellore and 40+ destinations across South
                    India. Pay only for the outbound leg on one-way trips.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="py-10 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">Why customers trust this service</h2>
              <p className="text-muted-foreground mb-4">
                Operating since 2015, City Cabs Chennai has served
                tech parks on OMR, schools across Anna Nagar and Adyar, the Sri City SEZ
                workforce, NRI travellers landing at MAA and families heading to Tirupati
                for darshan. A 4.8/5 rating across 76 Google reviews reflects
                the service standard.
              </p>
              <h2 className="text-2xl font-bold mt-8 mb-4">Quick links</h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <a className="text-primary hover:underline" href="/corporate-cab-chennai">Corporate cab service Chennai</a>
                <a className="text-primary hover:underline" href="/airport-transfers">Chennai Airport taxi</a>
                <a className="text-primary hover:underline" href="/outstation-taxi-chennai">Outstation taxi Chennai</a>
                <a className="text-primary hover:underline" href="/one-way-cab-chennai">One-way cab Chennai</a>
                <a className="text-primary hover:underline" href="/round-trip-taxi-chennai">Round-trip taxi Chennai</a>
                <a className="text-primary hover:underline" href="/tempo-traveller-chennai">Tempo Traveller Chennai</a>
                <a className="text-primary hover:underline" href="/wedding-car-hire-chennai">Wedding car hire Chennai</a>
                <a className="text-primary hover:underline" href="/tariff">Cab tariff &amp; rate card</a>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}> <Footer /> </Suspense>
      </div>
    </>
  );
};

export default ReliableCabBookingServiceAlias;
