import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, MessageCircle, Shield, Star, CheckCircle2 } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

/**
 * /book-reliable-cabs-in-chennai
 *
 * Sister landing page for the user-typed long-tail query
 * "book reliable cabs in Chennai". Self-canonical and indexable
 * (June-2026 GSC indexing recovery). Unique title, description, H1
 * and copy so Google does NOT collapse it as a duplicate of
 * /cab-booking-chennai. Internal links steer users to the booking
 * widget on the homepage.
 */
const BookReliableCabsAlias = () => {
  const pageUrl = "https://cabschennai.in/book-reliable-cabs-in-chennai";
  const title = "Book Reliable Cabs in Chennai – Verified Drivers, 24/7";
  const description =
    "Book reliable cabs in Chennai with verified drivers, transparent fares and live tracking. Airport pickup, outstation drops and full-day rentals — instant confirmation 24/7.";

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
          { "@type": "ListItem", position: 2, name: "Book Reliable Cabs in Chennai", item: pageUrl },
        ],
      },
      {
        "@type": "TaxiService",
        "@id": `${pageUrl}#taxiservice`,
        name: "Reliable Cab Booking — Chennai",
        provider: { "@id": "https://cabschennai.in/#localbusiness" },
        areaServed: { "@type": "City", name: "Chennai" },
        serviceType: ["Airport Transfer", "Outstation Cab", "Local Rental", "One-way Drop"],
      },
    ],
  };

  return (
    <>
      <SEOHead path="/book-reliable-cabs-in-chennai" />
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
          breadcrumbs={[{ label: "Book Reliable Cabs in Chennai" }]}
          shareUrl={pageUrl}
          shareTitle={title}
          shareDescription={description}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-10">
            <div className="container">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Book Reliable Cabs in Chennai
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                City Cabs Chennai helps you book a reliable, verified cab in Chennai in
                under a minute. Whether you need an airport pickup at 3 AM, an outstation
                drop to Tirupati, Pondicherry or Bangalore, or a full-day local rental for
                meetings and family trips, our 24/7 dispatch confirms instantly with
                transparent, slab-based fares — no surge, no hidden charges, no last-minute
                cancellations.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="tel:+918428297982">
                    <Phone className="w-5 h-5 mr-2" /> Call +91 84282 97982
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href="https://wa.me/918428297982?text=I%20want%20to%20book%20a%20reliable%20cab%20in%20Chennai"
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
                  <Shield className="w-8 h-8 text-primary mb-3" />
                  <h2 className="text-xl font-semibold mb-2">Verified, Trained Drivers</h2>
                  <p className="text-muted-foreground">
                    Every chauffeur is police-verified, 5+ years of highway experience,
                    English/Tamil/Hindi speaking. We share name, photo, vehicle and live
                    GPS link 24 hours before pickup.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <Star className="w-8 h-8 text-primary mb-3" />
                  <h2 className="text-xl font-semibold mb-2">Transparent, Slab-Based Fares</h2>
                  <p className="text-muted-foreground">
                    Sedan ₹14/km, SUV ₹18/km, Tempo Traveller ₹22/km. Toll and driver bata
                    are itemised at booking. Round trips: 250 km/day minimum. Zero surge,
                    even on weekends and festivals.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-6">
                  <CheckCircle2 className="w-8 h-8 text-primary mb-3" />
                  <h2 className="text-xl font-semibold mb-2">24/7 Instant Confirmation</h2>
                  <p className="text-muted-foreground">
                    Dispatch runs round the clock. Bookings made before 10 PM are confirmed
                    in under 15 minutes; airport pickups include flight tracking with 30
                    minutes of complimentary waiting on domestic arrivals and 60
                    minutes on international arrivals at MAA.
                  </p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="py-10 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">What "reliable" means at City Cabs Chennai</h2>
              <ul className="space-y-3 text-muted-foreground">
                <li>
                  <strong className="text-foreground">On-time arrival.</strong> Driver
                  reports to your pickup point 15 minutes before scheduled time on airport
                  trips, and bang-on time for outstation departures.
                </li>
                <li>
                  <strong className="text-foreground">Well-maintained vehicles.</strong>
                  {" "}Swift Dzire, Etios, Aura, Innova Crysta, Hycross and Tempo
                  Travellers — all under 5 years old, AC-checked daily, sanitised before
                  each trip.
                </li>
                <li>
                  <strong className="text-foreground">No surprises in the bill.</strong>
                  {" "}GST invoice is auto-issued after the trip. Toll receipts shared on
                  WhatsApp. No "night charges" sprung at drop.
                </li>
                <li>
                  <strong className="text-foreground">Free cancellation.</strong> Cancel up
                  to 4 hours before scheduled pickup without penalty.
                </li>
              </ul>

              <h2 className="text-2xl font-bold mt-10 mb-4">Popular reliable cab routes</h2>
              <div className="grid sm:grid-cols-2 gap-3 text-sm">
                <a className="text-primary hover:underline" href="/chennai-to-pondicherry-taxi">Chennai to Pondicherry taxi</a>
                <a className="text-primary hover:underline" href="/chennai-to-tirupati-taxi">Chennai to Tirupati cab</a>
                <a className="text-primary hover:underline" href="/chennai-to-bangalore-taxi">Chennai to Bangalore taxi</a>
                <a className="text-primary hover:underline" href="/chennai-to-madurai-taxi">Chennai to Madurai taxi</a>
                <a className="text-primary hover:underline" href="/airport-transfers">Chennai Airport pickup &amp; drop</a>
                <a className="text-primary hover:underline" href="/outstation-taxi-chennai">Outstation taxi from Chennai</a>
                <a className="text-primary hover:underline" href="/one-way-cab-chennai">One-way cab Chennai</a>
                <a className="text-primary hover:underline" href="/tariff">Cab tariff &amp; rates</a>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}> <Footer /> </Suspense>
      </div>
    </>
  );
};

export default BookReliableCabsAlias;
