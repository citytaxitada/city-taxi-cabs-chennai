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
import { Home, Car, Phone, IndianRupee, CheckCircle, ArrowRight } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const OneWayCabChennai = () => {
  const navigate = useNavigate();
  const pageUrl = "https://cabschennai.in/one-way-cab-chennai";
  const pageTitle = "One Way Cab Chennai | Pay Only One Side Fare | City Cabs";
  const pageDescription = "Book one-way cab from Chennai - pay only for distance traveled. No return charges! Sedan ₹14/km, SUV ₹20/km. 24/7 service. Call +91 84282 97982.";

  const faqs = [
    {
      question: "What is one-way cab service from Chennai?",
      answer: "One-way cab service allows you to travel from Chennai to your destination without paying for the return journey. You only pay for the kilometers traveled one way, plus toll and driver bata. This is ideal for airport drops, intercity relocations, and trips where you do not need a return ride."
    },
    {
      question: "What is the one-way cab fare from Chennai?",
      answer: "One-way cab fares are: Sedan ₹14/km (min 130 km = ₹2,220), SUV ₹20/km (min 130 km = ₹3,220), Tempo Traveller ₹20/km (min 130 km = ₹7,600). Driver bata ₹400/day and toll charges are additional."
    },
    {
      question: "Why is there a minimum kilometer charge for one-way trips?",
      answer: "Minimum kilometer charges (130 km) cover the return fuel costs for the driver who returns empty. This ensures sustainable pricing while offering you the convenience of one-way service without paying full round-trip fare."
    },
    {
      question: "Can I book one-way cab from Chennai Airport?",
      answer: "Yes! We provide one-way cab service from Chennai Airport (MAA) to any destination. Our drivers track your flight and wait at arrivals. Popular routes include airport to Pondicherry, Tirupati, and Bangalore."
    },
    {
      question: "How do I book a one-way cab from Chennai?",
      answer: "Book by calling +91 84282 97982, WhatsApp, or our online form. Provide pickup and drop locations, date, time, and vehicle preference. We confirm within minutes with driver details."
    },
    {
      question: "Is one-way cab cheaper than round trip?",
      answer: "Yes! One-way cab is typically 40-50% cheaper than round trip for the same route. You save on return fare, waiting charges, and driver bata for the return journey."
    }
  ];

  const schemaMarkup = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        "name": "One Way Cab Service Chennai",
        "serviceType": "One Way Drop Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "description": "Pay only for one-way travel from Chennai. No return charges.",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "2220",
          "highPrice": "7600",
          "priceCurrency": "INR"
        }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "item": "https://cabschennai.in/services" },
          { "@type": "ListItem", "position": 3, "name": "One Way Cab Chennai", "item": pageUrl }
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

  const oneWayFares = [
    { route: "Chennai to Pondicherry", distance: "150 km", sedan: "₹3,000", suv: "₹4,500" },
    { route: "Chennai to Tirupati", distance: "135 km", sedan: "₹3,500", suv: "₹6,700" },
    { route: "Chennai to Bangalore", distance: "350 km", sedan: "₹6,500", suv: "₹8,600" },
    { route: "Chennai to Vellore", distance: "140 km", sedan: "₹2,600", suv: "₹4,000" },
    { route: "Chennai to Nellore", distance: "180 km", sedan: "₹4,000", suv: "₹6,500" },
    { route: "Chennai to Kanchipuram", distance: "75 km", sedan: "₹1,800", suv: "₹2,800" },
  ];

  return (
    <>
      <SEOHead path="/one-way-cab-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="one way cab Chennai, one side taxi Chennai, drop taxi Chennai, one way drop Chennai, Chennai to Bangalore one way, Chennai to Pondicherry one way" />
        <link rel="canonical" href={pageUrl} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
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
                  <BreadcrumbPage>One Way Cab Chennai</BreadcrumbPage>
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
                  <ArrowRight className="w-4 h-4 mr-1" />
                  No Return Charges
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  One Way Cab Chennai
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  Pay only for the distance traveled. No return fare, no hidden charges!
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Sedan ₹14/km</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">SUV ₹20/km</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Car className="w-5 h-5 mr-2" />
                    Book One Way Cab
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
                <h2 className="text-2xl md:text-3xl font-bold mb-6">One Way Drop Taxi from Chennai</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Our one-way cab service is designed for travelers who need transportation to their destination 
                  without a return journey. Unlike traditional round-trip cabs where you pay for both ways, 
                  our one-way drop service charges you only for the kilometers traveled in one direction. 
                  This makes it the most affordable option for airport transfers, city relocations, 
                  and intercity travel where you do not need the cab to return.
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {[
                    "Pay only for one-way distance",
                    "No return fare charges",
                    "Transparent per-km pricing",
                    "All cities in Tamil Nadu & beyond",
                    "Airport pickup and drop available",
                    "24/7 booking and service"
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

          {/* Pricing Table */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">One Way Cab Fares from Chennai</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Route</TableHead>
                          <TableHead>Distance</TableHead>
                          <TableHead>Sedan</TableHead>
                          <TableHead>SUV</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {oneWayFares.map((route, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{route.route}</TableCell>
                            <TableCell>{route.distance}</TableCell>
                            <TableCell className="text-primary font-semibold">{route.sedan}+</TableCell>
                            <TableCell className="text-primary font-semibold">{route.suv}+</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      * Toll charges and driver bata (₹400/day) are additional
                    </p>
                  </CardContent>
                </Card>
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

export default OneWayCabChennai;
