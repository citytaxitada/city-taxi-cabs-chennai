import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import TimestampBadge from "@/components/TimestampBadge";
import SocialShare from "@/components/SocialShare";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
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
import { Home, MapPin, Clock, Car, Phone, IndianRupee, Navigation, CheckCircle } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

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
}: RoutePageProps) => {
  const navigate = useNavigate();
  const pageUrl = `https://cabschennai.in/${slug}`;
  // SEO-optimized title under 60 chars: "Chennai to [Dest] Cab ₹[fare] | [distance] | City Cabs"
  const pageTitle = `Chennai to ${to} Cab ₹${sedanFare} | ${distance} | City Cabs`;
  // Meta description under 160 chars
  const pageDescription = `${from} to ${to} cab ₹${sedanFare}. ${distance}, ${duration}. One-way & round trip. 24/7 booking +91 84282 97982.`;
  // Unique keywords per route - focus on destination-specific terms
  const pageKeywords = [
    `Chennai to ${to} cab`,
    `${to} taxi from Chennai`,
    `${from} to ${to} one way cab`,
    `${to} drop taxi`,
    `${to} cab fare from Chennai`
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
        "dateModified": new Date().toISOString().split('T')[0],
        "breadcrumb": { "@id": `${pageUrl}#breadcrumb` }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Routes", "item": "https://cabschennai.in/routes" },
          { "@type": "ListItem", "position": 3, "name": `${from} to ${to}`, "item": pageUrl }
        ]
      },
      {
        "@type": "TaxiService",
        "@id": `${pageUrl}#taxiservice`,
        "name": `${from} to ${to} Taxi Service`,
        "description": `Reliable cab service from ${from} to ${to}. ${distance}, ${duration}. Sedan, SUV, and Maxi Cab options available.`,
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": [
          { "@type": "City", "name": from },
          { "@type": "City", "name": to }
        ],
        "serviceType": ["One Way Cab", "Round Trip", "Airport Transfer"],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `${from} to ${to} Cab Fares`,
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": "Sedan (Swift Dzire, Hyundai Aura)" },
              "priceSpecification": { "@type": "PriceSpecification", "price": sedanFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            },
            {
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": "SUV (Toyota Innova, Crysta)" },
              "priceSpecification": { "@type": "PriceSpecification", "price": suvFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            },
            {
              "@type": "Offer",
              "itemOffered": { "@type": "Service", "name": "Tempo Traveller / Maxi Cab" },
              "priceSpecification": { "@type": "PriceSpecification", "price": maxiCabFare.replace(/[^0-9]/g, ''), "priceCurrency": "INR" }
            }
          ]
        }
      },
      {
        "@type": "Product",
        "name": `${from} to ${to} Cab Booking`,
        "description": pageDescription,
        "brand": { "@id": "https://cabschennai.in/#organization" },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": sedanFare.replace(/[^0-9]/g, ''),
          "highPrice": maxiCabFare.replace(/[^0-9]/g, ''),
          "priceCurrency": "INR",
          "availability": "https://schema.org/InStock"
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
        "logo": "https://cabschennai.in/city-cabs-logo-512.png"
      }
    ]
  }), [from, to, distance, duration, sedanFare, suvFare, maxiCabFare, faqs, pageUrl, pageTitle, pageDescription]);

  const scrollToBooking = () => {
    navigate(`/?pickup=${encodeURIComponent(from)}&drop=${encodeURIComponent(to)}#booking`);
  };

  return (
    <>
      <SEOHead path={`/${slug}`} />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <link rel="canonical" href={pageUrl} />
        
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
        
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Breadcrumb */}
          <div className="container mx-auto px-4 pt-20 pb-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="flex items-center gap-1">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/routes">Routes</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>{from} to {to}</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Timestamp */}
          <div className="container mx-auto px-4 pb-4 flex justify-center">
            <TimestampBadge />
          </div>

          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Car className="w-4 h-4 mr-1" />
                  Outstation Cab Service
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  {from} to {to} Taxi
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-6">
                  One Way & Round Trip Cab Booking | {distance} | {duration}
                </p>
                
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
                    <span className="font-semibold">From ₹{sedanFare}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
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

          {/* Social Share */}
          <div className="container mx-auto px-4 py-4">
            <SocialShare 
              url={pageUrl}
              title={pageTitle}
              description={pageDescription}
            />
          </div>

          {/* Route Description */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">{from} to {to} Cab Service</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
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
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  {from} to {to} Cab Fare
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle Type</TableHead>
                          <TableHead>Capacity</TableHead>
                          <TableHead>One-Way Fare</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Sedan (Swift Dzire, Hyundai Aura)</TableCell>
                          <TableCell>4 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{sedanFare}+</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">SUV (Innova, Crysta)</TableCell>
                          <TableCell>6 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{suvFare}+</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Maxi Cab (Tempo Traveller)</TableCell>
                          <TableCell>12-14 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{maxiCabFare}+</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      * Toll charges: {tollCharges} | {permitCharges ? `Permit: ${permitCharges} | ` : ''}Driver bata: ₹400/day extra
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

          {/* FAQs */}
          <section className="py-12 bg-background">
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
                Get instant confirmation with driver details. Available 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" onClick={scrollToBooking}>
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
      </div>
    </>
  );
};

export default RoutePageTemplate;
