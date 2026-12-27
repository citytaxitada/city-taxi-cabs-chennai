import { lazy, Suspense } from "react";
import { OWNER_DIRECTIONAL_FARES } from "@/data/ownerDirectionalFares";
import { Helmet } from "react-helmet";
import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import { MapPin, Phone, Clock, Car, ChevronRight, Navigation } from "lucide-react";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getLocalityBySlug, zoneLabels, chennaiLocalities } from "@/data/chennaiLocalities";
import LocalityAirportDistance from "@/components/locality/LocalityAirportDistance";
import LocalityKnowledgeBlock from "@/components/locality/LocalityKnowledgeBlock";
import { getLocalityKnowledge } from "@/data/localityKnowledge";
import { serializeGraph } from "@/lib/schemaSerializer";
import { getLocalityAirportFacts, resolveLocalityTokens } from "@/data/localityAirportFacts";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";
import { LOCALITY_META } from "@/data/localityMeta";
const Footer = lazy(() => import("@/components/Footer"));

const LocalityPage = () => {
  const navigate = useNavigate();
  const { locality: localitySlug } = useParams<{ locality: string }>();
  const locality = localitySlug ? getLocalityBySlug(localitySlug) : null;

  if (!locality) {
    return <Navigate to="/locations" replace />;
  }

  // Canonical airport facts — the ONLY source for this page's airport
  // distance/fare claims (visible copy, FAQs, JSON-LD and prerendered HTML).
  const airportFacts = getLocalityAirportFacts(
    locality.name,
    locality.latitude,
    locality.longitude,
    locality.slug,
  );
  const faqs = locality.faqs.map((f) => ({
    question: f.question,
    answer: resolveLocalityTokens(f.answer, airportFacts),
  }));


  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `https://cabschennai.in/chennai/${locality.slug}#webpage`,
        "url": `https://cabschennai.in/chennai/${locality.slug}`,
        "name": `Cab Service in ${locality.name}, Chennai | City Cabs`,
        "description": locality.description.slice(0, 160),
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "dateModified": SITE_CONTENT_REVISED
      },
      {
        "@type": "BreadcrumbList",
        "@id": `https://cabschennai.in/chennai/${locality.slug}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Locations", "item": "https://cabschennai.in/locations" },
          { "@type": "ListItem", "position": 3, "name": locality.name, "item": `https://cabschennai.in/chennai/${locality.slug}` }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": `https://cabschennai.in/chennai/${locality.slug}#localbusiness`,
        "name": `City Cabs Chennai - ${locality.name}`,
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": locality.latitude,
          "longitude": locality.longitude
        },
        "areaServed": [
          {
            "@type": "Place",
            "name": `${locality.name}, Chennai`,
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": locality.latitude,
              "longitude": locality.longitude
            }
          },
          ...locality.pinCodes.map((pin) => ({
            "@type": "AdministrativeArea",
            "name": `${locality.name} ${pin}`,
            "address": {
              "@type": "PostalAddress",
              "addressLocality": locality.name,
              "addressRegion": "Tamil Nadu",
              "postalCode": pin,
              "addressCountry": "IN"
            }
          }))
        ],
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "05:00",
          "closes": "22:00"
        },
        "priceRange": "₹₹",
        // Per-page Review[] arrays removed: Google flagged "Review has multiple
        // aggregate ratings" + "Missing field author" + "Invalid object type for
        // field <parent_node>" because identical templated reviews were duplicated
        // across 100+ locality URLs. Reviews now live ONLY on the homepage
        // LocalBusiness graph (single canonical source).
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `https://cabschennai.in/chennai/${locality.slug}#faq`,
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      {
        "@type": "Service",
        "name": `Outstation Cab Service from ${locality.name}`,
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": {
          "@type": "City",
          "name": `${locality.name}, Chennai`
        },
        "serviceType": "Taxi Service"
      }
    ]
  };

  const scrollToBooking = () => {
    navigate(`/?pickup=${encodeURIComponent(locality.name + ', Chennai')}#booking`);
  };

  // Per-slug UNIQUE title & description (Bing/GSC duplicate-meta fix).
  const shortName = locality.name.includes('(') ? locality.name.split('(')[0].trim() : locality.name;
  const zoneTag = locality.zone ? ` ${locality.zone}` : '';
  // Must match the prerender title formula in scripts/vite-plugin-prerender.mjs
  // so the raw HTML and hydrated page carry the same title.
  void shortName;
  const zoneSeg = locality.zone ? ` · ${locality.zone}` : '';
  const metaOverride = LOCALITY_META[locality.slug];
  const pageTitle = metaOverride?.title ?? ([
    `${locality.name} Cab Service${zoneSeg} | Airport & Outstation`,
    `${locality.name} Cab Service | Airport & Outstation`,
    `${locality.name} Cab Service | Chennai Airport Taxi`,
    `${locality.name} Cab Service Chennai`,
  ].find((t) => t.length <= 60) || `${locality.name} Cab Service`);
  const landmarkHint = locality.pickupPoints?.[0] ? ` Pickup near ${locality.pickupPoints[0]}.` : '';
  void landmarkHint;
  const pageDescription = metaOverride?.description ?? `Book cabs from ${locality.name}, Chennai. Airport drops, outstation to ${locality.name === 'Tambaram' ? 'Tirupati & Pondicherry' : 'Tirupati, Pondicherry, Bangalore'}. Doorstep pickup, 24/7 on advance booking. Sedan, SUV, Tempo.`.slice(0, 160);
  const pageKeywords = `${locality.name} cab service, taxi in ${locality.name}, ${locality.name} airport cab, outstation cab from ${locality.name}, drop taxi from ${locality.name}, drop cab ${locality.name}, ${locality.name} to Tirupati taxi, cab near ${locality.name}, taxi near ${locality.name} Chennai, cab service ${locality.name}, airport cab from ${locality.name}, cab near me ${locality.name}, cheapest cab ${locality.name}`;
  const canonicalUrl = `https://cabschennai.in/chennai/${locality.slug}`;

  return (
    <>
      {/* SEOHead for hreflang tags (Phase 6) */}
      <SEOHead path={`/chennai/${locality.slug}`} originCity={`${locality.name}, Chennai`} />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        {/* Canonical is emitted by <SEOHead /> above — do NOT add a second one here
            (two canonicals = "Duplicate without user-selected canonical" in GSC). */}
        
        {/* Geo-targeting for locality */}
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content={`${locality.name}, Chennai`} />
        <meta name="geo.position" content={`${locality.latitude};${locality.longitude}`} />
        <meta name="ICBM" content={`${locality.latitude}, ${locality.longitude}`} />
        
        {/* Open Graph - must match title/description exactly */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter - must match title/description exactly */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">{serializeGraph(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <PageStickyNav 
          breadcrumbs={[
            { label: "Locations", href: "/locations" },
            { label: locality.name }
          ]}
          shareUrl={canonicalUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 md:py-12">
            <div className="container px-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary">{zoneLabels[locality.zone]}</Badge>
                  <Badge variant="outline">PIN: {locality.pinCodes[0]}</Badge>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Cab Service in <span className="text-primary">{locality.name}</span>, Chennai
                </h1>
                
                <p className="text-lg text-muted-foreground mb-4">
                  {locality.description}
                </p>

                {/* Answer-first canonical airport answer — identical string in
                    the prerendered HTML, the airport card and the FAQ. */}
                <p className="text-base font-medium mb-6" data-airport-answer="">
                  {airportFacts.answer}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Car className="w-4 h-4 mr-2" />
                    Book Cab from {locality.name}
                  </Button>
                  <a href="tel:+918428297982">
                    <Button size="lg" variant="outline">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Now
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Key Info Cards */}
          <section className="py-8 border-b">
            <div className="container px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <Clock className="w-8 h-8 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Service Hours</p>
                      <p className="font-semibold">24/7 on Advance Booking</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <MapPin className="w-8 h-8 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Pickup Points</p>
                      <p className="font-semibold">{locality.pickupPoints.length}+ Locations</p>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 flex items-center gap-3">
                    <Navigation className="w-8 h-8 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Zone</p>
                      <p className="font-semibold">{zoneLabels[locality.zone]}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Patch 4: Distance to Chennai Airport block (SSR-friendly, no JS state) */}
          <LocalityAirportDistance
            localityName={locality.name}
            latitude={locality.latitude}
            longitude={locality.longitude}
            slug={locality.slug}
          />


          {/* Popular Pickup Points */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">
                Popular Pickup Points in {locality.name}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {locality.pickupPoints.map((point, idx) => (
                  <div 
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg"
                  >
                    <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-sm">{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Popular Routes — reciprocal SEO links: drives crawl from locality back to route hubs */}
          <section className="py-8 bg-muted/30">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-2">
                Popular Drop Taxi Routes from {locality.name}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                One-way drop taxi service from {locality.name} to top outstation destinations. No return fare charged.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {locality.popularRoutes.map((route, idx) => {
                  const rawSlug = route.destination
                    .toLowerCase()
                    .replace(/\s+/g, "-")
                    .replace(/[^a-z0-9-]/g, "");
                  // "Chennai Airport" / "Chennai Central" are intra-city, not outstation.
                  // Send them to the airport landing page rather than build a broken
                  // /chennai-to-chennai-airport-taxi URL.
                  const isLocalChennai = rawSlug.startsWith("chennai-") || rawSlug === "chennai";
                  const routeHref = isLocalChennai
                    ? "/airport-transfers"
                    : `/chennai-to-${rawSlug}-taxi`;
                  return (
                    <Card key={idx} className="hover:border-primary/50 transition-colors">
                      <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">
                              <Link
                                to={routeHref}
                                className="hover:text-primary transition-colors"
                              >
                                Drop taxi from {locality.name} to {route.destination}
                              </Link>
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              Distance: {route.distance}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-primary">{route.fare}</p>
                            <p className="text-xs text-muted-foreground">
                              {/^vellore/i.test(route.destination)
                                ? `Sedan · SUV ₹${OWNER_DIRECTIONAL_FARES.CHENNAI_VELLORE.suv?.toLocaleString("en-IN")} · all charges included`
                                : "Sedan"}
                            </p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            asChild
                            variant="outline"
                            size="sm"
                            className="flex-1"
                          >
                            <Link to={routeHref}>
                              View Route Details
                              <ChevronRight className="w-4 h-4 ml-1" />
                            </Link>
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1"
                            onClick={() => {
                              navigate(`/?pickup=${encodeURIComponent(locality.name + ', Chennai')}&drop=${encodeURIComponent(route.destination)}#booking`);
                            }}
                          >
                            Book Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
              <div className="mt-6 text-center">
                <Button asChild variant="link">
                  <Link to="/routes">View all 45+ outstation routes from Chennai →</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* About Cab Service - SEO Content Block */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4">About Cab Service in {locality.name}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Looking for a reliable drop taxi from {locality.name}? City Cabs Chennai provides doorstep pickup from all major points in {locality.name} for airport transfers, outstation trips, and local rides. Our drop cab service from {locality.name} covers popular destinations like Pondicherry, Tirupati, Bangalore, Vellore, and Mahabalipuram with transparent one-way pricing starting at ₹15/km for sedans. No return fare is charged on drop taxi bookings.
                </p>
                <p>
                  Whether you need an airport transfer from {locality.name} to Chennai International Airport (MAA), an outstation taxi for a weekend getaway, or a local cab for errands within Chennai, City Cabs offers 24/7 service on advance booking. Our fleet of well-maintained sedans, SUVs, and tempo travellers ensures a comfortable ride every time. Book your cab from {locality.name} online or call +91 8428297982 for instant confirmation with driver details.
                </p>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">
                Frequently Asked Questions
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, idx) => (
                  <AccordionItem key={idx} value={`faq-${idx}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent>
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          {/* Static Map */}
          <section className="py-8 bg-muted/30">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">
                {locality.name} Location
              </h2>
              {/* Phase 8: CLS prevention with aspect-ratio container */}
              <div className="aspect-video rounded-lg overflow-hidden border" style={{ minHeight: '300px' }}>
                <iframe
                  src={`https://maps.google.com/maps?q=${locality.latitude},${locality.longitude}&z=14&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`City Cabs Chennai Service Locations - ${locality.name}`}
                />
              </div>
            </div>
          </section>

          {/* Nearby Localities — strengthens the locality link graph so every
              hub has multiple internal referrers (fix for GSC "URL unknown"
              and "Discovered – currently not indexed" on locality pages). */}
          <section className="py-8">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-2">
                Nearby Localities in {zoneLabels[locality.zone]}
              </h2>
              <p className="text-sm text-muted-foreground mb-6">
                Book a cab from these neighbouring Chennai areas with the same doorstep pickup & transparent pricing.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {chennaiLocalities
                  .filter((l) => l.slug !== locality.slug && l.zone === locality.zone)
                  .slice(0, 8)
                  .map((l) => (
                    <Link
                      key={l.slug}
                      to={`/chennai/${l.slug}`}
                      className="flex items-center gap-2 p-3 rounded-md border bg-card hover:border-primary hover:text-primary transition-colors text-sm"
                    >
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="truncate">Cabs in {l.name}</span>
                    </Link>
                  ))}
              </div>
              <div className="mt-6 text-center">
                <Button asChild variant="link">
                  <Link to="/locations">Browse all 30 Chennai localities →</Link>
                </Button>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-12 bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="container px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Book Your Cab from {locality.name}?
              </h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                Get transparent pricing and doorstep pickup. 
                Book online or call us for instant confirmation.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" onClick={scrollToBooking}>
                  Book Online Now
                </Button>
                <a href="tel:+918428297982">
                  <Button size="lg" variant="outline">
                    <Phone className="w-4 h-4 mr-2" />
                    +91 8428297982
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>

        {(() => {
          const knowledge = getLocalityKnowledge(locality.slug);
          return knowledge ? <LocalityKnowledgeBlock data={knowledge} /> : null;
        })()}

        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default LocalityPage;
