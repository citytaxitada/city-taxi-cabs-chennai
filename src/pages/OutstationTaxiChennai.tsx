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
import { Home, Car, Phone, MapPin, Clock, Shield, IndianRupee, CheckCircle, Users, Star } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const OutstationTaxiChennai = () => {
  const navigate = useNavigate();
  const pageUrl = "https://cabschennai.in/outstation-taxi-chennai";
  const pageTitle = "Outstation Taxi Chennai | Book Intercity Cab Service | City Cabs";
  const pageDescription = "Book outstation taxi from Chennai starting ₹14/km. One-way drops, round trips to Bangalore, Pondicherry, Tirupati, Coimbatore. 24/7 service. Call +91 84282 97982.";

  const faqs = [
    {
      question: "What is the per km rate for outstation taxi from Chennai?",
      answer: "Outstation taxi rates from Chennai are: Sedan ₹14/km (min 130 km), SUV ₹20/km (min 130 km), Tempo Traveller ₹20-25/km. Driver bata ₹400-500/day is additional. Toll and parking charges as per actuals."
    },
    {
      question: "Which cities can I travel to from Chennai by outstation cab?",
      answer: "We provide outstation cab service from Chennai to all major cities including Bangalore (350 km), Pondicherry (150 km), Tirupati (135 km), Coimbatore (510 km), Madurai (460 km), Ooty (560 km), Hyderabad (620 km), and more."
    },
    {
      question: "Do you offer one-way outstation taxi from Chennai?",
      answer: "Yes! Our one-way drop service is very popular. You only pay for the distance traveled one way. Minimum charges apply based on route to cover return fuel costs for the driver."
    },
    {
      question: "How do I book an outstation taxi from Chennai?",
      answer: "Book instantly by calling +91 84282 97982, WhatsApp, or using our online booking form. We confirm within minutes and send driver details before pickup. Advance booking recommended for long trips."
    },
    {
      question: "What vehicles are available for outstation travel?",
      answer: "We offer Sedans (Swift Dzire, Hyundai Aura) for 4 passengers, SUVs (Innova, Crysta, Ertiga) for 6-7 passengers, and Tempo Traveller (12-14 seater) for groups. All vehicles are AC and well-maintained."
    },
    {
      question: "Are your outstation cab drivers experienced?",
      answer: "Yes, all our drivers are verified, experienced in highway driving, and familiar with routes across Tamil Nadu, Karnataka, Andhra Pradesh, and Kerala. They prioritize passenger safety and comfort."
    }
  ];

  const schemaMarkup = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        "name": "Outstation Taxi Service Chennai",
        "serviceType": "Outstation Cab Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": { "@type": "State", "name": "Tamil Nadu" },
        "description": "Premium outstation taxi service from Chennai to all major cities. One-way drops, round trips, corporate travel.",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "14",
          "highPrice": "25",
          "priceCurrency": "INR",
          "unitText": "per kilometer"
        }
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
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        "url": pageUrl,
        "name": pageTitle,
        "description": pageDescription,
        "isPartOf": { "@id": "https://cabschennai.in/#website" }
      }
    ]
  }), [faqs]);

  const scrollToBooking = () => {
    navigate("/#booking");
  };

  const popularRoutes = [
    { name: "Chennai to Bangalore", distance: "350 km", fare: "₹6,500+", link: "/chennai-to-bangalore-taxi" },
    { name: "Chennai to Pondicherry", distance: "150 km", fare: "₹3,000+", link: "/chennai-to-pondicherry-taxi" },
    { name: "Chennai to Tirupati", distance: "135 km", fare: "₹3,500+", link: "/chennai-to-tirupati-cab" },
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
        <meta name="keywords" content="outstation taxi Chennai, intercity cab Chennai, Chennai outstation cab, one way cab Chennai, round trip taxi Chennai, Chennai to Bangalore cab" />
        <link rel="canonical" href={pageUrl} />
        
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        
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
                    <Link to="/services">Services</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Outstation Taxi Chennai</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          <div className="container mx-auto px-4 pb-4 flex justify-center">
            <TimestampBadge />
          </div>

          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Car className="w-4 h-4 mr-1" />
                  #1 Outstation Cab Service
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  Outstation Taxi Chennai
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  Book reliable intercity cab service from Chennai to any city. One-way drops, round trips, and multi-day packages.
                </p>
                
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">From ₹14/km</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <Star className="h-5 w-5 text-primary" />
                    <span className="font-semibold">4.8★ Rating</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-semibold">24/7 Service</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Car className="w-5 h-5 mr-2" />
                    Book Outstation Cab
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

          <div className="container mx-auto px-4 py-4">
            <SocialShare url={pageUrl} title={pageTitle} description={pageDescription} />
          </div>

          {/* Content */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Chennai Outstation Cab Service</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  City Cabs Chennai is your trusted partner for outstation travel from Chennai. We provide reliable, 
                  comfortable, and affordable intercity cab services to all major destinations across Tamil Nadu, 
                  Karnataka, Andhra Pradesh, Telangana, and Kerala. Whether you need a one-way drop to Bangalore, 
                  a round trip to Pondicherry, or a multi-day tour to Ooty and Coimbatore, we have the perfect 
                  vehicle and package for you.
                </p>
                
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {[
                    "One-way drops without return charges",
                    "Round trip packages with driver accommodation",
                    "Multi-day tour packages",
                    "Corporate travel solutions",
                    "24/7 booking and customer support",
                    "Verified and experienced drivers"
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Popular Routes */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 text-center">Popular Outstation Routes</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                {popularRoutes.map((route, index) => (
                  <Card key={index} className="hover:shadow-lg transition-shadow">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg">{route.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-muted-foreground">{route.distance}</span>
                        <span className="font-bold text-primary">{route.fare}</span>
                      </div>
                      <Button asChild variant="outline" className="w-full">
                        <Link to={route.link}>View Details</Link>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Frequently Asked Questions</h2>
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
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default OutstationTaxiChennai;
