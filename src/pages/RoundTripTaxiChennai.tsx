import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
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
import { Car, Phone, IndianRupee, Map, Calendar, Users, Compass, Mountain, Sun } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const RoundTripTaxiChennai = () => {
  const navigate = useNavigate();
  const pageUrl = "https://cabschennai.in/round-trip-taxi-chennai";
  const pageTitle = "Round Trip Taxi Chennai ₹13/km | 250km/day All-Inclusive";
  const pageDescription = "Round trip cab from Chennai — sedan ₹13/km, SUV ₹17/km, 250km/day included, driver bata covered. Temple tours, weekend trips. WhatsApp 84282 97982 · 24/7.";

  // UNIQUE FAQs - completely different from one-way and outstation pages
  const faqs = [
    {
      question: "How is the daily kilometer limit calculated for multi-day trips?",
      answer: "Each day of your trip includes a 250 km allowance. For a 3-day tour, your package covers 750 km total. If you travel less, the minimum still applies. Extra kilometers beyond your daily limit are charged at the standard per-km rate for your vehicle type."
    },
    {
      question: "What does driver bata cover during overnight stays?",
      answer: "Driver bata (₹400-500 daily) covers your driver's meals and basic accommodation. Drivers typically arrange their own lodging near your hotel. If you prefer the driver stays at your accommodation, you would provide a room or cover those additional costs."
    },
    {
      question: "Can we customize our itinerary mid-trip?",
      answer: "Flexibility is a core advantage of round trip packages. You can add destinations, extend stops, or modify the route with reasonable notice. We recommend discussing major changes 24 hours ahead so we can adjust logistics. Minor adjustments can be made on the go."
    },
    {
      question: "What's included versus excluded in the package price?",
      answer: "Included: Vehicle with fuel (per km rate), professional driver, AC throughout, and flexible scheduling. Excluded: Toll fees (paid as actuals), parking charges, inter-state permits for certain routes, hill station entry fees, and driver bata. We provide a detailed breakdown before confirmation."
    },
    {
      question: "How do night halts work on extended tours?",
      answer: "For overnight stops, the vehicle remains with you. There's no additional rental charge for stationary hours. The driver rests nearby and is available for your scheduled departure the next morning. We recommend ending each day's travel by 8 PM for driver safety."
    },
    {
      question: "Is there a difference between weekend and weekday rates?",
      answer: "Standard per-km rates remain consistent regardless of the day. However, during peak seasons (Diwali, Pongal, summer holidays), a seasonal surcharge may apply due to higher demand. We always communicate any surcharges upfront during booking."
    }
  ];

  const schemaMarkup = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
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
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "review": [
          { "@type": "Review", "author": { "@type": "Person", "name": "Sundar Rajan" }, "datePublished": "2025-10-30", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "5-day round trip to Kerala from Chennai. Driver was excellent, knew all the routes well. The 250km/day package was very economical for our family holiday." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Nithya Shankar" }, "datePublished": "2025-09-05", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Round trip to Tirupati and back. Very flexible with our temple schedule, driver waited patiently. Clean SUV, transparent billing. Best multi-day cab rental in Chennai." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Arjun Reddy" }, "datePublished": "2025-07-22", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Booked 3-day round trip Chennai-Pondicherry-Mahabalipuram. Could customize itinerary on the go. Driver bata was reasonable. Highly recommend for weekend getaways." }
        ]
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        "name": "Round Trip Taxi Service Chennai",
        "serviceType": "Round Trip Cab Service",
        "provider": { "@id": `${pageUrl}#localbusiness` },
        "description": "Multi-day round trip cab service from Chennai. Flexible itinerary, 250 km/day packages.",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "13",
          "highPrice": "20",
          "priceCurrency": "INR",
          "unitText": "per kilometer"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://cabschennai.in/services" },
          { "@type": "ListItem", "position": 3, "name": "Round Trip Taxi Chennai", "item": pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  }), [faqs]);

  const scrollToBooking = () => navigate("/#booking");

  // UNIQUE: Curated Itinerary Cards (different from pricing tables)
  const curatedItineraries = [
    { 
      title: "Pondicherry Beach Retreat",
      days: 2,
      highlights: ["French Quarter Walk", "Auroville Meditation", "Paradise Beach", "Promenade Sunset"],
      icon: Sun,
      bestFor: "Couples & Friends"
    },
    { 
      title: "Tirupati Spiritual Journey",
      days: 2,
      highlights: ["Tirumala Darshan", "Padmavathi Temple", "Srikalahasti", "Kanipakam"],
      icon: Compass,
      bestFor: "Families & Seniors"
    },
    { 
      title: "Nilgiri Hills Explorer",
      days: 3,
      highlights: ["Ooty Botanical Gardens", "Coonoor Tea Estates", "Nilgiri Mountain Railway", "Doddabetta Peak"],
      icon: Mountain,
      bestFor: "Nature Lovers"
    },
    { 
      title: "Karnataka Heritage Trail",
      days: 4,
      highlights: ["Bangalore Gardens", "Mysore Palace", "Chamundi Hills", "Brindavan Gardens"],
      icon: Map,
      bestFor: "History Enthusiasts"
    },
  ];

  return (
    <>
      <SEOHead path="/round-trip-taxi-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="round trip taxi Chennai, multi day cab Chennai, tour package Chennai, Chennai Ooty cab, Chennai Pondicherry round trip, outstation tour Chennai" />
        
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <PageStickyNav 
          breadcrumbs={[
            { label: "Services", href: "/services" },
            { label: "Round Trip Taxi Chennai" }
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* UNIQUE Hero - Itinerary Focus with Travel Theme */}
          <section className="bg-gradient-to-br from-secondary/10 via-background to-primary/10 py-8 md:py-12">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Map className="w-4 h-4 mr-1" />
                  Explore South India
                </Badge>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
                  Multi-Day Tour Packages from Chennai
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6">
                  Your dedicated vehicle and driver for the entire journey. No rushing, no waiting — travel on your schedule.
                </p>

                {/* UNIQUE: Trip Duration Cards */}
                <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 max-w-lg mx-auto">
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <Calendar className="h-5 w-5 sm:h-6 sm:w-6 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Weekend</p>
                      <p className="text-sm sm:text-base font-bold">2-3 Days</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <Users className="h-5 w-5 sm:h-6 sm:w-6 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Family</p>
                      <p className="text-sm sm:text-base font-bold">4-5 Days</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <Compass className="h-5 w-5 sm:h-6 sm:w-6 text-primary mx-auto mb-1" />
                      <p className="text-xs text-muted-foreground">Grand Tour</p>
                      <p className="text-sm sm:text-base font-bold">7+ Days</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Map className="w-5 h-5 mr-2" />
                    Plan Your Tour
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

          {/* UNIQUE Layout: Curated Itineraries FIRST */}
          <section className="py-8 sm:py-12 bg-background">
            <div className="container mx-auto px-2 sm:px-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-center">
                Curated Travel Experiences
              </h2>
              <p className="text-center text-muted-foreground mb-6 text-sm sm:text-base max-w-2xl mx-auto">
                These aren't just cab bookings — they're doorways to unforgettable journeys. Each itinerary is crafted based on our most popular routes.
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
                {curatedItineraries.map((itinerary, index) => {
                  const Icon = itinerary.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow h-full">
                      <CardHeader className="pb-2">
                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-2">
                          <Icon className="h-5 w-5 text-primary" />
                        </div>
                        <CardTitle className="text-base sm:text-lg">{itinerary.title}</CardTitle>
                        <Badge variant="outline" className="w-fit">{itinerary.days} Days</Badge>
                      </CardHeader>
                      <CardContent>
                        <ul className="text-xs sm:text-sm text-muted-foreground space-y-1 mb-3">
                          {itinerary.highlights.map((h, i) => (
                            <li key={i} className="flex items-center gap-2">
                              <span className="text-primary">•</span> {h}
                            </li>
                          ))}
                        </ul>
                        <p className="text-xs text-muted-foreground">
                          <span className="font-medium">Best for:</span> {itinerary.bestFor}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </section>

          {/* UNIQUE Content: Why Round Trip Works */}
          <section className="py-8 sm:py-12 bg-muted/30">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                  The Freedom of Having Your Own Vehicle
                </h2>
                <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                    Imagine exploring Ooty's tea gardens without checking bus timings, or staying an extra hour at Mysore Palace because your kids aren't ready to leave. 
                    That's the luxury of a round-trip package — a private vehicle that moves with your rhythm.
                  </p>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    Unlike packaged group tours where you're herded from one spot to another, our service puts you in control. 
                    Stop for local cuisine, take the scenic detour, or simply enjoy the journey without the stress of navigating unfamiliar roads.
                  </p>
                </div>

                {/* UNIQUE: Pricing Breakdown Card */}
                <Card className="bg-primary/5 border-primary/20">
                  <CardHeader>
                    <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                      <IndianRupee className="h-5 w-5 text-primary" />
                      Transparent Pricing Structure
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="grid sm:grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-background rounded-lg">
                      <p className="text-2xl font-bold text-primary">₹13/km</p>
                      <p className="text-sm text-muted-foreground">Sedan</p>
                      <p className="text-xs text-muted-foreground">250 km/day included</p>
                    </div>
                    <div className="text-center p-3 bg-background rounded-lg">
                      <p className="text-2xl font-bold text-primary">₹17/km</p>
                      <p className="text-sm text-muted-foreground">SUV</p>
                      <p className="text-xs text-muted-foreground">250 km/day included</p>
                    </div>
                    <div className="text-center p-3 bg-background rounded-lg">
                      <p className="text-2xl font-bold text-primary">₹20/km</p>
                      <p className="text-sm text-muted-foreground">Tempo Traveller</p>
                      <p className="text-xs text-muted-foreground">240 km/day included</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-8 sm:py-12 bg-background">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">Planning Your Multi-Day Trip</h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`faq-${index}`} className="border rounded-lg px-4 sm:px-6 bg-card">
                      <AccordionTrigger className="text-left hover:no-underline">
                        <span className="font-semibold text-sm sm:text-base">{faq.question}</span>
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-sm">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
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

export default RoundTripTaxiChennai;
