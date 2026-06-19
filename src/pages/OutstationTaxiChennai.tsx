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
import { Car, Phone, MapPin, Navigation, Shield, Clock, Star, Route, Plane } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const OutstationTaxiChennai = () => {
  const navigate = useNavigate();
  const pageUrl = "https://cabschennai.in/outstation-taxi-chennai";
  const pageTitle = "Outstation Taxi Chennai ₹14/km | 40% Off · 4.8★";
  const pageDescription = "Book outstation taxi from Chennai starting ₹14/km. One-way drops, round trips to Bangalore, Pondicherry, Tirupati, Coimbatore. 24/7 service. Call +91 84282 97982.";

  // UNIQUE FAQs - completely different from one-way and round-trip pages
  const faqs = [
    {
      question: "What routes do you cover from Chennai?",
      answer: "Our network spans all four South Indian states. Popular corridors include the NH48 to Bangalore, ECR to Pondicherry, NH48 via Vellore to Tirupati, and NH44 corridor to Hyderabad. We also serve tier-2 cities, industrial zones, pilgrimage sites, and hill stations across Tamil Nadu, Karnataka, Andhra Pradesh, and Kerala."
    },
    {
      question: "How do interstate permits work for cross-border travel?",
      answer: "For destinations in Karnataka, Andhra Pradesh, Telangana, or Kerala, our vehicles carry valid permits. Some routes require specific border permits which we arrange in advance. The permit cost is included in your fare for standard routes; specialty permits are charged at actuals and communicated during booking."
    },
    {
      question: "Can I request a specific driver for my trip?",
      answer: "Regular customers can request preferred drivers based on past experience. While we cannot always guarantee availability, we prioritize such requests. For first-time bookings, we assign experienced highway drivers based on destination expertise — our Tirupati drivers know temple logistics, Ooty drivers navigate ghats expertly."
    },
    {
      question: "What happens if there's a vehicle breakdown during the journey?",
      answer: "Our fleet undergoes rigorous maintenance, but we're prepared for contingencies. If a breakdown occurs, we dispatch a replacement vehicle within 2-3 hours to most locations. You're not charged for waiting time during such incidents. Drivers carry emergency contacts and coordinate replacements seamlessly."
    },
    {
      question: "Do you offer luggage assistance for relocations?",
      answer: "Yes, we handle relocation moves frequently. Our SUVs and Tempo Travellers accommodate substantial luggage. For moves with excess baggage, we can arrange a dedicated cargo vehicle traveling alongside. Discuss your specific requirements during booking so we can suggest the optimal vehicle configuration."
    },
    {
      question: "How early should I book for peak travel seasons?",
      answer: "For major festivals (Diwali, Pongal), summer holidays, and long weekends, booking 3-5 days in advance ensures vehicle availability. Regular weekdays typically allow same-day bookings. Airport transfers should be confirmed at least 4 hours ahead for reliable pickup timing."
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
          { "@type": "Review", "author": { "@type": "Person", "name": "Vignesh R" }, "datePublished": "2025-11-15", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Outstation trip from Chennai to Ooty in Innova Crysta. Driver expertly navigated the 36 hairpin bends. Comfortable journey, fair pricing. Best outstation taxi in Chennai." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Padma Lakshmi" }, "datePublished": "2025-09-28", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Family trip Chennai to Kodaikanal, 3-day round trip package. Same driver throughout, very helpful with luggage and local knowledge. Excellent intercity cab service." },
          { "@type": "Review", "author": { "@type": "Person", "name": "James Thomas" }, "datePublished": "2025-08-10", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Booked outstation cab to Coimbatore for business. Driver was punctual, car well-maintained, AC worked perfectly. No hidden charges. Will definitely book again." }
        ]
      },
      {
        "@type": ["TaxiService", "Service"],
        "@id": `${pageUrl}#service`,
        "name": "Outstation Taxi Service Chennai",
        "serviceType": "Outstation Cab Service",
        "provider": { "@id": `${pageUrl}#localbusiness` },
        "areaServed": [{ "@type": "State", "name": "Tamil Nadu" }, { "@type": "State", "name": "Karnataka" }, { "@type": "State", "name": "Andhra Pradesh" }, { "@type": "State", "name": "Kerala" }],
        "description": "Premium outstation taxi service from Chennai to all major cities. One-way drops, round trips, drop taxi, corporate travel.",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "14",
          "highPrice": "25",
          "priceCurrency": "INR",
          "offerCount": "6",
          "availability": "https://schema.org/InStock"
        }
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        "url": pageUrl,
        "name": pageTitle,
        "description": pageDescription,
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "breadcrumb": { "@id": `${pageUrl}#breadcrumb` },
        "speakable": { "@type": "SpeakableSpecification", "cssSelector": ["h1", ".speakable-intro"] }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://cabschennai.in/services" },
          { "@type": "ListItem", "position": 3, "name": "Outstation Taxi Chennai", "item": pageUrl }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": { "@type": "Answer", "text": faq.answer }
        }))
      }
    ]
  }), [faqs]);

  const scrollToBooking = () => navigate("/#booking");

  // UNIQUE: Route Corridor Cards (completely different approach from other pages)
  const routeCorridors = [
    {
      corridor: "NH48 Corridor",
      cities: ["Bangalore", "Vellore", "Chittor", "Kolar"],
      keyFeature: "IT Corridor Express",
      icon: Route
    },
    {
      corridor: "ECR Coastal",
      cities: ["Mahabalipuram", "Pondicherry", "Cuddalore"],
      keyFeature: "Scenic Beach Route",
      icon: Navigation
    },
    {
      corridor: "Pilgrimage Belt",
      cities: ["Tirupati", "Srikalahasti", "Kanchi", "Rameshwaram"],
      keyFeature: "Temple Town Expertise",
      icon: Star
    },
    {
      corridor: "Hill Station Routes",
      cities: ["Ooty", "Kodaikanal", "Coorg", "Munnar"],
      keyFeature: "Ghat Road Specialists",
      icon: MapPin
    },
  ];

  const popularRoutes = [
    { name: "Chennai to Bangalore", distance: "350 km", fare: "₹6,500+", link: "/chennai-to-bangalore-taxi" },
    { name: "Chennai to Pondicherry", distance: "150 km", fare: "₹3,000+", link: "/chennai-to-pondicherry-taxi" },
    { name: "Chennai to Tirupati", distance: "135 km", fare: "₹3,500+", link: "/chennai-to-tirupati-taxi" },
    { name: "Chennai to Coimbatore", distance: "510 km", fare: "₹9,000+", link: "/routes" },
    { name: "Chennai to Madurai", distance: "460 km", fare: "₹8,500+", link: "/routes" },
    { name: "Chennai to Ooty", distance: "560 km", fare: "₹9,500+", link: "/routes" },
  ];

  return (
    <>
      <SEOHead path="/outstation-taxi-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="outstation taxi Chennai, intercity cab Chennai, Chennai outstation cab, one way cab Chennai, round trip taxi Chennai, Chennai to Bangalore cab, drop taxi Chennai" />
        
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
            { label: "Outstation Taxi Chennai" }
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* UNIQUE Hero - Network/Coverage Focus */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-8 md:py-12">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Navigation className="w-4 h-4 mr-1" />
                  South India's Road Network
                </Badge>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
                  Intercity Cab Network from Chennai
                </h1>
                <p className="speakable-intro text-base sm:text-lg md:text-xl text-muted-foreground mb-6">
                  Four states. Hundreds of destinations. One trusted partner for all your intercity journeys.
                </p>

                {/* UNIQUE: Coverage Stats */}
                <div className="grid grid-cols-4 gap-2 sm:gap-4 mb-6 max-w-xl mx-auto">
                  <div className="text-center p-2 sm:p-3 bg-background/80 rounded-lg">
                    <p className="text-xl sm:text-2xl font-bold text-primary">4</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">States</p>
                  </div>
                  <div className="text-center p-2 sm:p-3 bg-background/80 rounded-lg">
                    <p className="text-xl sm:text-2xl font-bold text-primary">50+</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">Cities</p>
                  </div>
                  <div className="text-center p-2 sm:p-3 bg-background/80 rounded-lg">
                    <p className="text-xl sm:text-2xl font-bold text-primary">24/7</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">Booking</p>
                  </div>
                  <div className="text-center p-2 sm:p-3 bg-background/80 rounded-lg">
                    <p className="text-xl sm:text-2xl font-bold text-primary">4.8★</p>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">Rating</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Car className="w-5 h-5 mr-2" />
                    Book Your Route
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

          {/* UNIQUE Layout: Route Corridors FIRST */}
          <section className="py-8 sm:py-12 bg-background">
            <div className="container mx-auto px-2 sm:px-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-2 text-center">
                Our Route Expertise
              </h2>
              <p className="text-center text-muted-foreground mb-6 text-sm sm:text-base max-w-2xl mx-auto">
                Different routes demand different expertise. Our drivers are matched to corridors they know best.
              </p>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-8">
                {routeCorridors.map((corridor, index) => {
                  const Icon = corridor.icon;
                  return (
                    <Card key={index} className="hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-2 mb-1">
                          <Icon className="h-5 w-5 text-primary" />
                          <CardTitle className="text-base">{corridor.corridor}</CardTitle>
                        </div>
                        <Badge variant="outline" className="w-fit text-xs">{corridor.keyFeature}</Badge>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">
                          {corridor.cities.join(" • ")}
                        </p>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Popular Routes Grid */}
          <section className="py-8 sm:py-12 bg-muted/30">
            <div className="container mx-auto px-2 sm:px-4">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 text-center">Popular Destinations</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
                {popularRoutes.map((route, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base sm:text-lg">{route.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-sm text-muted-foreground">{route.distance}</span>
                        <span className="font-bold text-primary">{route.fare}</span>
                      </div>
                      <Button asChild variant="outline" className="w-full" size="sm">
                        <Link to={route.link}>View Route Details</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* UNIQUE Content: Why Choose Us for Intercity */}
          <section className="py-8 sm:py-12 bg-background">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                  Built for Long-Distance Comfort
                </h2>
                <div className="prose prose-sm dark:prose-invert max-w-none mb-6">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                    Highway journeys spanning 4-8 hours demand more than just a vehicle — they require drivers who understand pacing, 
                    rest stops, and route-specific challenges. Our intercity fleet features vehicles maintained specifically for 
                    extended highway use, with enhanced suspension for NH roads, efficient AC systems, and ample boot space for luggage.
                  </p>
                </div>

                {/* Service Differentiators */}
                <div className="grid sm:grid-cols-3 gap-4">
                  <Card className="text-center p-4">
                    <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Verified Drivers</h3>
                    <p className="text-xs text-muted-foreground">Background checks and highway experience verification for all long-distance drivers</p>
                  </Card>
                  <Card className="text-center p-4">
                    <Clock className="h-8 w-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Rest Stop Planning</h3>
                    <p className="text-xs text-muted-foreground">Drivers know the best refreshment stops on every major route</p>
                  </Card>
                  <Card className="text-center p-4">
                    <Plane className="h-8 w-8 text-primary mx-auto mb-2" />
                    <h3 className="font-semibold mb-1 text-sm sm:text-base">Airport Coordination</h3>
                    <p className="text-xs text-muted-foreground">Seamless pickup timing for outstation trips from Chennai Airport</p>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-8 sm:py-12 bg-muted/30">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">Intercity Travel Essentials</h2>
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

export default OutstationTaxiChennai;
