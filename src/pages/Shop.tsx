import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, Plane, MapPin, Clock, Phone, MessageCircle } from "lucide-react";
import { serializeGraph } from "@/lib/schemaSerializer";

const Footer = lazy(() => import("@/components/Footer"));

/**
 * /shop
 *
 * Service catalogue / "shop" landing page. Lets visitors browse the
 * services City Cabs Chennai sells (airport, outstation, one-way,
 * round-trip, local, tempo, luxury, wedding, corporate) and pick the
 * right product. Indexable with a unique title/description so Google
 * stops classifying the historic /shop URL as a 404 / noindex stub.
 */
const Shop = () => {
  const pageUrl = "https://cabschennai.in/shop";
  const title = "Cab Service Shop – Book Online | City Cabs Chennai";
  const description =
    "Shop all City Cabs Chennai services in one place: airport transfers, outstation cabs, one-way drops, round trips, local rentals, tempo travellers, luxury cars and wedding fleet.";

  const services = [
    {
      icon: Plane,
      title: "Airport Transfers (MAA)",
      desc: "Flight-tracked pickups, fixed sedan ₹800 / SUV ₹1,200, 30 min free wait (domestic) · 60 min (international) at arrivals.",
      href: "/airport-transfers",
      cta: "Book Airport Cab",
    },
    {
      icon: MapPin,
      title: "Outstation Cabs",
      desc: "Sedan / SUV / Tempo to Pondicherry, Tirupati, Bangalore, Madurai, Coimbatore and 40+ South India destinations.",
      href: "/outstation-taxi-chennai",
      cta: "Browse Outstation Routes",
    },
    {
      icon: Car,
      title: "One-Way Drop Taxi",
      desc: "Pay only for the outbound leg. No return fare. Sedan ₹14/km, SUV ₹18/km, instant confirmation.",
      href: "/one-way-cab-chennai",
      cta: "Book One-Way Drop",
    },
    {
      icon: Clock,
      title: "Round-Trip Packages",
      desc: "250 km/day minimum, driver bata included. Best for weekend trips, temple tours and multi-city itineraries.",
      href: "/round-trip-taxi-chennai",
      cta: "View Round-Trip Plans",
    },
    {
      icon: Car,
      title: "Tempo Traveller (12/17/25)",
      desc: "AC tempo travellers for groups, weddings, corporate outings and pilgrimage trips with experienced drivers.",
      href: "/tempo-traveller-chennai",
      cta: "Hire Tempo Traveller",
    },
    {
      icon: Car,
      title: "Luxury Car Rental",
      desc: "BMW, Mercedes, Audi, Innova Crysta with chauffeur for weddings, executive transfers and special occasions.",
      href: "/luxury-car-rental-chennai",
      cta: "Browse Luxury Fleet",
    },
    {
      icon: Car,
      title: "Wedding Car Hire",
      desc: "Decorated luxury cars and vintage models for bride/groom, photography-ready, full-day packages.",
      href: "/wedding-car-hire-chennai",
      cta: "Plan Wedding Fleet",
    },
    {
      icon: Car,
      title: "Corporate Cab Service",
      desc: "Monthly billing, dedicated account manager, employee transport rosters and GST invoices.",
      href: "/corporate-cab-chennai",
      cta: "Set Up Corporate Account",
    },
  ];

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
          { "@type": "ListItem", position: 2, name: "Cab Service Shop", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#services`,
        name: "City Cabs Chennai service catalogue",
        itemListElement: services.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.title,
          url: `https://cabschennai.in${s.href}`,
        })),
      },
    ],
  };

  return (
    <>
      <SEOHead path="/shop" />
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
          breadcrumbs={[{ label: "Shop" }]}
          shareUrl={pageUrl}
          shareTitle={title}
          shareDescription={description}
        />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-10">
            <div className="container">
              <h1 className="text-3xl md:text-4xl font-bold mb-4">City Cabs Chennai – Service Shop</h1>
              <p className="text-lg text-muted-foreground max-w-3xl">
                Browse the full City Cabs Chennai service catalogue and pick the cab
                product that matches your trip. Every service ships with verified drivers,
                transparent slab fares, GST invoice and 24/7 dispatch. Tap any card below
                to see fares, vehicles and book in under a minute.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" /> Call +91 84282 97982</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a
                    href="https://wa.me/918428297982?text=I%20want%20to%20book%20a%20cab"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5 mr-2" /> WhatsApp
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary">
                  <a href="/#booking">Open Booking Form</a>
                </Button>
              </div>
            </div>
          </section>

          <section className="py-10">
            <div className="container grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map(({ icon: Icon, title: t, desc, href, cta }) => (
                <Card key={href}>
                  <CardContent className="p-6 flex flex-col h-full">
                    <Icon className="w-8 h-8 text-primary mb-3" />
                    <h2 className="text-xl font-semibold mb-2">{t}</h2>
                    <p className="text-muted-foreground mb-4 flex-1">{desc}</p>
                    <Button asChild variant="outline">
                      <a href={href}>{cta}</a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          <section className="py-10 bg-muted/30">
            <div className="container max-w-4xl">
              <h2 className="text-2xl font-bold mb-4">Need help choosing?</h2>
              <p className="text-muted-foreground mb-4">
                If you are unsure which service fits your trip — for example a
                Chennai-to-Tirupati one-day darshan vs a 2-day round trip, or whether a
                sedan or an Innova suits a 6-person family — call our 24/7 dispatch on
                <a className="text-primary hover:underline" href="tel:+918428297982"> +91 84282 97982</a>
                {" "}or message us on
                <a className="text-primary hover:underline" href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer"> WhatsApp</a>.
                You can also compare rates on the
                <a className="text-primary hover:underline" href="/tariff"> tariff page</a>
                {" "}or read the
                <a className="text-primary hover:underline" href="/faq"> FAQ</a>.
              </p>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}> <Footer /> </Suspense>
      </div>
    </>
  );
};

export default Shop;
