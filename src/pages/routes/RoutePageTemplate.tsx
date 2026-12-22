import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { hasForwardRouteKnowledge } from "@/data/forwardRouteKnowledgeSlugs";

import { Link, useNavigate } from "react-router-dom";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { MapPin, Clock, Car, Phone, IndianRupee, Navigation, CheckCircle, Tag } from "lucide-react";
import { trackEvent } from "@/lib/funnelTelemetry";
import RelatedRoutes from "@/components/routes/RelatedRoutes";
import ServiceAreaDistricts from "@/components/routes/ServiceAreaDistricts";
import RelatedFareLinks from "@/components/routes/RelatedFareLinks";
import TrustStrip from "@/components/routes/TrustStrip";
import MobileStickyCTA from "@/components/routes/MobileStickyCTA";
import QuickEnquiryForm from "@/components/routes/QuickEnquiryForm";
import { InterstateNoticeBanner } from "@/components/InterstateNoticeBanner";
import { isInterstateTrip } from "@/lib/pricing";
import TLDR from "@/components/TLDR";
import TimestampBadge from "@/components/TimestampBadge";
import DestinationKnowledgeBlock from "@/components/destination/DestinationKnowledgeBlock";
import DestinationFAQBlock from "@/components/destination/DestinationFAQBlock";
import TirupatiPilgrimBlock from "@/components/destination/TirupatiPilgrimBlock";
import { hasTtdKnowledge } from "@/data/ttdKnowledge";
import RouteComparisonTable from "@/components/routes/RouteComparisonTable";
import EEATBlock from "@/components/seo/EEATBlock";
import { getDestinationKnowledge } from "@/data/destinationKnowledge";
import { getComparisonForDestination } from "@/data/routeComparisons";
import { serializeGraph } from "@/lib/schemaSerializer";
import { REVERSE_PAGE_BY_FORWARD } from "@/data/reverseRouteLinks";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";
import { RAMESWARAM_ROUTE_OPTIONS, RAMESWARAM_FARE_ANSWER, RAMESWARAM_INCLUSION } from "@/data/rameswaramFacts";

const Footer = lazy(() => import("@/components/Footer"));
const TadaHubBlock = lazy(() => import("@/components/routes/TadaHubBlock"));
const RouteHubBlock = lazy(() => import("@/components/routes/RouteHubBlock"));
const ForwardRouteKnowledgeLayer = lazy(
  () => import("@/components/knowledge/ForwardRouteKnowledgeLayer"),
);


export interface RoutePageProps {
  from: string;
  to: string;
  distance: string;
  duration: string;
  sedanFare: string;
  suvFare: string;
  maxiCabFare: string;
  tollCharges: string;
  permitCharges?: string;
  highlights: string[];
  faqs: Array<{ question: string; answer: string }>;
  popularStops?: string[];
  bestTimeToTravel?: string;
  routeDescription: string;
  slug: string;
  /**
   * Owner-published fixed one-way fares (all-inclusive). When set, the page
   * shows the direct answer verbatim, adds the Innova Crysta row and drops
   * "from"/"+" and toll/bata-extra wording.
   */
  published?: { crystaFare: string; directAnswer: string; footnote: string };
  /** Optional exact title/description — must match the page's STATIC_PAGE_META prerender entry. */
  metaTitle?: string;
  metaDescription?: string;
}

const RoutePageTemplate = ({
  from,
  to,
  distance,
  duration,
  sedanFare,
  suvFare,
  maxiCabFare,
  tollCharges,
  permitCharges,
  highlights,
  faqs,
  popularStops,
  bestTimeToTravel,
  routeDescription,
  slug,
  published,
  metaTitle,
  metaDescription,
}: RoutePageProps) => {
  const navigate = useNavigate();
  const pageUrl = `https://cabschennai.in/${slug}`;
  const isRameswaram = slug === "chennai-to-rameswaram-taxi";
  // Phase 1 SEO/AEO patch: lookup destination knowledge pack (only renders
  // additional sections when a curated entry exists; otherwise no-op).
  const destinationKnowledge = useMemo(() => getDestinationKnowledge(to), [to]);
  const comparisonSet = useMemo(() => getComparisonForDestination(slug), [slug]);
  const routePath = `/${slug}`;
  // Per-slug UNIQUE title — standardised CTR formula with progressive
  // fallback to stay <=60 chars. Order: full → drop "24/7" → drop " One Way"
  // → drop "Cab" → hard slice. Each route still resolves to a unique string
  // because the ${to} token is unique per slug.
  const titleCandidates = [
    `Chennai to ${to} Taxi ₹${sedanFare} | 24/7 One Way Cab`,
    `Chennai to ${to} Taxi ₹${sedanFare} | One Way Cab`,
    `Chennai to ${to} Taxi ₹${sedanFare} | One Way`,
    `Chennai to ${to} Taxi from ₹${sedanFare}`,
  ];
  const pageTitle = metaTitle ?? (titleCandidates.find((t) => t.length <= 60)
    ?? titleCandidates[titleCandidates.length - 1]).slice(0, 60);
  // Price hook + distance/time + trust + CTA. <=160 chars.
  const pageDescription = metaDescription ?? `Chennai to ${to} cab ₹${sedanFare} • ${distance} ${duration} • Sedan/SUV/Tempo • Fixed fare, no surge • WhatsApp 84282 97982 • 24/7 advance booking.`.slice(0, 160);
  // 5 unique keywords per route - prevents cannibalization
  const pageKeywords = [
    `Chennai to ${to} cab`,
    `${to} taxi from Chennai`,
    `${from} to ${to} one way cab`,
    `${to} drop taxi`,
    `drop cab Chennai to ${to}`,
    `${to} cab fare from Chennai`,
    `drop taxi ${to}`,
    `cheapest cab Chennai to ${to}`,
    `night taxi Chennai to ${to}`,
    `one way drop Chennai to ${to}`,
    `${to} to Chennai cab`,
    `${to} to Chennai taxi`,
    `book cab Chennai to ${to} online`,
    `${to} outstation cab`,
    `cab near me to ${to}`
  ].join(", ");

  const schemaMarkup = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        "url": pageUrl,
        "name": pageTitle,
        "description": pageDescription,
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "datePublished": "2024-01-15",
        "dateModified": SITE_CONTENT_REVISED,
        "breadcrumb": { "@id": `${pageUrl}#breadcrumb` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Chennai Routes", "item": "https://cabschennai.in/routes" },
          { "@type": "ListItem", "position": 3, "name": `Chennai to ${to} Taxi`, "item": pageUrl }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": `${pageUrl}#localbusiness`,
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": "+918428297982",
        "url": "https://cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "priceRange": "₹₹",
        // Per-route Review[] removed — duplicated templated reviews across 100+
        // route URLs triggered "multiple aggregate ratings" + "missing author"
        // + "invalid parent_node" in GSC. Canonical reviews live only on the
        // homepage LocalBusiness graph.
      },
      {
        "@type": "TaxiService",
        "@id": `${pageUrl}#taxiservice`,
        "name": `${from} to ${to} Taxi Service`,
        "description": `Reliable cab service from ${from} to ${to}. ${distance}, ${duration}. Sedan, SUV, and Maxi Cab options available.`,
        "provider": { "@id": `${pageUrl}#localbusiness` },
        "areaServed": [
          { "@type": "City", "name": from },
          { "@type": "City", "name": to }
        ],
        "serviceType": ["One Way Cab", "Round Trip", "Airport Transfer"],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `${from} to ${to} Cab Fares`,
          "numberOfItems": isRameswaram ? 4 : published ? 4 : 3,
          "itemListElement": isRameswaram ? RAMESWARAM_ROUTE_OPTIONS.flatMap(o => (["sedan", "suv"] as const).map(v => ({
            "@type": "Offer", "name": `${v === "sedan" ? "Sedan" : "SUV"} — ${o.distanceKm} km via ${o.via}`,
            "description": RAMESWARAM_INCLUSION,
            "itemOffered": { "@type": "Service", "name": `${from} to ${to} via ${o.via}` },
            "priceSpecification": { "@type": "PriceSpecification", "price": o[v], "priceCurrency": "INR" },
          }))) : [
            {
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": "Sedan (Maruti Ciaz,  Swift Dzire, Hyundai Aura, Xcent, Toyota Etios)" },
              "priceSpecification": { "@type": "PriceSpecification", "price": sedanFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            },
            {
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": published ? "SUV (Maruti Ertiga, Toyota Rumion)" : "SUV (Toyota Innova, Rumion, Mahindra Xylo, Maruti Ertiga)" },
              "priceSpecification": { "@type": "PriceSpecification", "price": suvFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            },
            ...(published ? [{
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": "Innova Crysta" },
              "priceSpecification": { "@type": "PriceSpecification", "price": published.crystaFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            }] : []),
            {
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": "Tempo Traveller / Maxi Cab" },
              "priceSpecification": { "@type": "PriceSpecification", "price": maxiCabFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "telephone": "+91-8428297982",
        "logo": "https://cabschennai.in/city-cabs-logo-512.png",
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ]
      }
    ]
  }), [from, to, distance, duration, sedanFare, suvFare, maxiCabFare, faqs, pageUrl, pageTitle, pageDescription, published]);

  const scrollToBooking = (ctaType: string = "book_now") => {
    trackEvent("funnel_cta_clicked", { source_page: `/${slug}`, cta_type: typeof ctaType === "string" ? ctaType : "book_now", route_id: slug, destination: to });
    navigate(`/?pickup=${encodeURIComponent(from)}&drop=${encodeURIComponent(to)}&routeId=${encodeURIComponent(slug)}#booking`);
  };

  return (
    <>
      <SEOHead path={`/${slug}`} originCity={from} destination={to} />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        {/* Canonical is emitted by <SEOHead path={`/${slug}`} /> — keep only ONE per page. */}
        
        {/* Open Graph - must match title/description exactly */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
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
            { label: "Chennai Routes", href: "/routes" },
            { label: `Chennai to ${to} Taxi` }
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* Hero Section */}
          {isInterstateTrip(`Chennai, Tamil Nadu`, `${to}`) && (
            <div className="container mx-auto px-4 pt-4">
              <InterstateNoticeBanner pickup="Chennai, Tamil Nadu" drop={to} />
            </div>
          )}
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Car className="w-4 h-4 mr-1" />
                  Outstation Drop Taxi Service
                </Badge>
                {!isRameswaram && <Badge className="mb-4 ml-2 bg-primary text-primary-foreground">
                  <Tag className="w-3.5 h-3.5 mr-1" />
                  40% OFF One Way
                </Badge>}
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  {from} to {to} Taxi
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-4">
                  One Way Drop Taxi & Round Trip Cab | {distance} | {duration}
                </p>

                {/* AEO TL;DR — speakable direct-answer chunk for AI Overviews,
                    Perplexity and ChatGPT Search to lift verbatim. */}
                <div className="max-w-3xl mx-auto text-left mb-4">
                  <TLDR>
                    {isRameswaram ? RAMESWARAM_FARE_ANSWER : published ? published.directAnswer : (<>
                    {from} to {to} one-way taxi fare starts at ₹{sedanFare} for a sedan,
                    ₹{suvFare} for an SUV and ₹{maxiCabFare} for a 12-seater tempo
                    traveller. The {distance} trip takes about {duration} with toll {tollCharges}
                    {permitCharges ? ` and permit ${permitCharges}` : ""}.
                    </>)}
                    {" "}24/7 service is available on advance booking at +91 84282 97982. Driver and vehicle details are shared before pickup.
                  </TLDR>
                </div>

                {/* Visible freshness signal (E-E-A-T) for AI engines and users */}
                <div className="mb-6 flex justify-center">
                  <TimestampBadge />
                </div>

                
                
                {/* Quick Stats */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{distance}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{published ? `Sedan ₹${sedanFare}` : `From ₹${sedanFare}`}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={() => scrollToBooking("book_now")}>
                    <Car className="w-5 h-5 mr-2" />
                    Book Now
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a href="tel:+918428297982">
                      <Phone className="w-5 h-5 mr-2" />
                      Call: 84282 97982
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          {/* Route Description */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">{from} to {to} Cab Service</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6 text-justify">
                  {routeDescription}
                </p>
                
                {/* Highlights */}
                <div className="grid md:grid-cols-2 gap-4">
                  {highlights.map((highlight, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Pricing Table */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
                  {from} to {to} Cab Fare
                </h2>
                {/* AEO direct-answer snippet — formatted for AI Overviews / Perplexity
                    to lift verbatim above the tariff table. */}
                <p className="text-center text-base md:text-lg font-semibold mb-6 max-w-3xl mx-auto">
                  {isRameswaram ? RAMESWARAM_FARE_ANSWER : published ? published.directAnswer : (<>
                  Fixed one-way taxi fare from {from} to {to} starts at ₹{sedanFare} for a Sedan,
                  ₹{suvFare} for an SUV (Innova Crysta) and ₹{maxiCabFare} for a 12-seater Tempo
                  Traveller, inclusive of base toll allowance ({tollCharges}).
                  </>)}
                </p>
                <Card>
                  <CardContent className="pt-6">
                    {isRameswaram ? <Table>
                      <TableHeader><TableRow><TableHead>Road route</TableHead><TableHead>Sedan</TableHead><TableHead>SUV</TableHead></TableRow></TableHeader>
                      <TableBody>{RAMESWARAM_ROUTE_OPTIONS.map(o => <TableRow key={o.id}><TableCell>{o.distanceKm} km via {o.via} — about {o.hours} hours</TableCell><TableCell>₹{o.sedan.toLocaleString("en-IN")}</TableCell><TableCell>₹{o.suv.toLocaleString("en-IN")}</TableCell></TableRow>)}</TableBody>
                    </Table> : <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle Type</TableHead>
                          <TableHead>Capacity</TableHead>
                          <TableHead>One-Way Fare</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Sedan (Maruti Ciaz,  Swift Dzire, Hyundai Aura, Xcent, Toyota Etios)</TableCell>
                          <TableCell>4 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{sedanFare}{published ? "" : "+"}</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">{published ? "SUV (Ertiga, Rumion)" : "SUV (Innova, Ertiga, Rumion)"}</TableCell>
                          <TableCell>6 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{suvFare}{published ? "" : "+"}</TableCell>
                        </TableRow>
                        {published && (
                          <TableRow>
                            <TableCell className="font-medium">Innova Crysta</TableCell>
                            <TableCell>7 Passengers</TableCell>
                            <TableCell className="font-bold text-primary">₹{published.crystaFare}</TableCell>
                          </TableRow>
                        )}
                        <TableRow>
                          <TableCell className="font-medium">Maxi Cab (Tempo Traveller)</TableCell>
                          <TableCell>12-14 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{maxiCabFare}{published ? "" : "+"}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>}
                    <p className="text-sm text-muted-foreground mt-4">
                      {isRameswaram ? RAMESWARAM_INCLUSION : published ? `* ${published.footnote}` : <>* Toll charges: {tollCharges} | {permitCharges ? `Permit: ${permitCharges} | ` : ''}Driver bata: ₹500/day (Sedan) / ₹600/day (SUV) extra</>}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Popular Stops */}
          {popularStops && popularStops.length > 0 && (
            <section className="py-12 bg-background">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <h2 className="text-2xl md:text-3xl font-bold mb-6">Popular Stops En Route</h2>
                  <div className="flex flex-wrap gap-3">
                    {popularStops.map((stop, index) => (
                      <Badge key={index} variant="outline" className="text-sm py-2 px-4">
                        <Navigation className="h-4 w-4 mr-2" />
                        {stop}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Best Time to Travel */}
          {bestTimeToTravel && (
            <section className="py-12 bg-muted/30">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Clock className="h-5 w-5 text-primary" />
                        Best Time to Travel
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{bestTimeToTravel}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>
          )}

          {/* Why Book This Drop Taxi - SEO Content Section */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Book a Drop Taxi from {from} to {to}?</h2>
                <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                  <p className="text-justify">
                    A drop taxi from {from} to {to} is the most convenient way to travel the {distance} distance. Unlike round-trip cabs, our drop cab service charges you only for the one-way journey — no return fare, no hidden costs. Whether you're traveling for business, a family trip, or a temple visit, our {from} to {to} drop taxi ensures a comfortable and affordable ride with driver and vehicle details shared before pickup.
                  </p>
                  <p className="text-justify">
                    {isRameswaram ? RAMESWARAM_FARE_ANSWER : published ? `Booking your ${from} to ${to} cab is quick and easy. ${published.directAnswer} Driver and vehicle details are shared before pickup after booking confirmation.` : <>Booking your {from} to {to} cab is quick and easy. Choose from sedan (Swift Dzire, Hyundai Aura), SUV (Innova Crysta, Ertiga), or Tempo Traveller based on your group size and luggage needs. Sedan fares start at ₹{sedanFare}, SUV at ₹{suvFare}, and Maxi Cab at ₹{maxiCabFare}. All fares include driver bata and are exclusive of toll charges ({tollCharges}). Driver and vehicle details are shared before pickup after booking confirmation.</>}
                  </p>
                  <p className="text-justify">
                    City Cabs Chennai has been a trusted outstation taxi provider since 2015, completing over 10,000 trips on this route. Our {from} to {to} taxi service is available 24/7 on advance booking, including early morning airport pickups and late-night drops. NRI and international travelers can pre-book their drop cab online and pay via UPI, credit card, or cash. Experience safe, reliable, and transparent cab service on every ride.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Quick Enquiry — friction-reduced lead capture */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <QuickEnquiryForm from={from} to={to} />
              </div>
            </div>
          </section>

          {/* Internal link booster — related routes + pickup areas */}
          <RelatedRoutes
            currentTo={to}
            currentDistanceKm={parseInt(distance.replace(/[^0-9]/g, ""), 10) || 0}
          />

          {/* Reverse-link strip — TN district hubs this route serves */}
          <ServiceAreaDistricts routeKey={to.toLowerCase()} destination={to} />

          {/* Patch 5: Related fare & service cluster (tariff, one-way, round-trip, airport, reverse) */}
          <RelatedFareLinks
            destination={to}
            destinationSlug={to.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "")}
          />

          {/* Return Trip — reverse-direction internal link for crawl loop */}
          <section className="py-8 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <Card className="bg-gradient-to-r from-primary/5 to-secondary/5">
                  <CardContent className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <Navigation className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold text-base mb-1">
                          Planning the return trip? {to} to {from} cab
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          Book a one-way drop from {to} back to {from} at the same transparent per-km rate. No empty-return charges.
                        </p>
                      </div>
                    </div>
                    <Button asChild size="sm" className="flex-shrink-0">
                      <Link to={REVERSE_PAGE_BY_FORWARD[slug] ? `/${REVERSE_PAGE_BY_FORWARD[slug]}` : `/?pickup=${encodeURIComponent(to)}&drop=${encodeURIComponent(from)}#booking`} rel={REVERSE_PAGE_BY_FORWARD[slug] ? undefined : "nofollow"} onClick={() => trackEvent("funnel_cta_clicked", { source_page: `/${slug}`, cta_type: "reverse_route", route_id: slug, destination: from })}>
                        Book {to} → {from}
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Phase 1 SEO/AEO: destination knowledge pack (only for curated
              priority destinations — silently no-op otherwise). */}
          {destinationKnowledge && (
            <>
              <DestinationKnowledgeBlock
                destinationName={to}
                knowledge={destinationKnowledge}
              />
              <DestinationFAQBlock
                destinationName={to}
                path={routePath}
                faqs={destinationKnowledge.faqs}
              />
            </>
          )}

          {/* Verified TTD pilgrim knowledge layer — renders only for
              destinations registered in src/data/ttdKnowledge.ts. */}
          {hasTtdKnowledge(to) && <TirupatiPilgrimBlock />}



          {/* Additive forward-route knowledge layer — renders only for slugs
              registered in forwardRouteKnowledgeSlugs.ts; every other route is
              byte-identical to before. */}
          {hasForwardRouteKnowledge(slug) && (
            <Suspense fallback={<div className="h-64" aria-hidden />}>
              <ForwardRouteKnowledgeLayer slug={slug} />
            </Suspense>
          )}


          {slug === "chennai-to-tada-taxi" && (
            <Suspense fallback={<div className="h-64" aria-hidden />}>
              <TadaHubBlock />
            </Suspense>
          )}

          {["chennai-to-bangalore-taxi", "chennai-to-kanchipuram-taxi"].includes(slug) && (
            <Suspense fallback={<div className="min-h-64" aria-hidden="true" />}>
              <RouteHubBlock slug={slug} />
            </Suspense>
          )}

          {/* Phase 1 SEO/AEO v3: sibling-route comparison (only renders for
              hub-cluster destinations defined in routeComparisons.ts). */}
          {comparisonSet && <RouteComparisonTable set={comparisonSet} />}

          {/* Phase 1 SEO/AEO v3: EEAT trust signals (sitewide, factual). */}
          <EEATBlock />

          {/* FAQs */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">
                  Frequently Asked Questions: {from} to {to} Cab
                </h2>
                <Accordion type="single" collapsible className="space-y-4">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`} className="border rounded-lg px-6 bg-card">
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-semibold">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* CTA */}
          <section className="py-12 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Ready to Book Your {from} to {to} Cab?
              </h2>
              <p className="text-lg mb-6 opacity-90">
                Driver details shared before pickup. 24/7 service on advance booking.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" onClick={() => scrollToBooking("book_now")}>
                  Book Online Now
                </Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" asChild>
                  <a href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer">
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}>
          <Footer />
        </Suspense>

        <MobileStickyCTA
          onBook={() => scrollToBooking("mobile_sticky_book")}
          routeId={slug}
          whatsappMessage={`Hi, I want to book a drop taxi from ${from} to ${to}. Please share fare.`}
        />
      </div>
    </>
  );
};

export default RoutePageTemplate;
