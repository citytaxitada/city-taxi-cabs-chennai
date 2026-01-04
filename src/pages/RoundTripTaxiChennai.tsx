import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import TimestampBadge from "@/components/TimestampBadge";
import SocialShare from "@/components/SocialShare";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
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
import { Home, Car, Phone, IndianRupee, CheckCircle, RotateCcw } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const RoundTripTaxiChennai = () => {
  const navigate = useNavigate();
  const pageUrl = "https://cabschennai.in/round-trip-taxi-chennai";
  const pageTitle = "Round Trip Taxi Chennai | Multi-Day Cab Rental | City Cabs";
  const pageDescription = "Book round trip taxi from Chennai. Sedan ₹13/km, SUV ₹17/km. 250 km/day minimum. Multi-day packages for tours. 24/7 service. Call +91 84282 97982.";

  const faqs = [
    {
      question: "What is the round trip cab fare from Chennai?",
      answer: "Round trip fares are: Sedan ₹13/km (250 km/day min), SUV ₹17/km (250 km/day min), Tempo Traveller ₹20/km (240 km/day min). Driver bata ₹400-500/day is additional. Toll and parking as per actuals."
    },
    {
      question: "What does 250 km per day minimum mean?",
      answer: "For round trips, minimum 250 km is charged per day regardless of actual distance traveled. If you travel 400 km in 2 days, you will be billed for 500 km (250 x 2). Extra km beyond 250/day is charged at applicable rate."
    },
    {
      question: "Is driver accommodation included in round trip?",
      answer: "Driver bata (₹400-500/day) covers driver food and stay during multi-day trips. For overnight stays, driver manages their own accommodation. If you prefer driver to stay at your hotel, accommodation charges apply."
    },
    {
      question: "Can I modify my round trip itinerary?",
      answer: "Yes! Round trip packages are flexible. You can change destinations, add stops, or extend days with prior notice. Additional distance is charged at per-km rate. Contact us 24 hours before to modify itinerary."
    },
    {
      question: "What is included in round trip package?",
      answer: "Round trip includes: vehicle with driver, fuel charges (per km rate), driver bata, AC, and flexibility to visit multiple destinations. Toll, parking, state permits, and hill station entry fees are additional."
    },
    {
      question: "How do I book a multi-day round trip?",
      answer: "Call +91 84282 97982 or WhatsApp with your itinerary including pickup date, destinations, number of days, and vehicle preference. We will provide a detailed quote within minutes."
    }
  ];

  const schemaMarkup = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        "name": "Round Trip Taxi Service Chennai",
        "serviceType": "Round Trip Cab Service",
        "provider": { "@id": "https://cabschennai.in/#organization" },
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

  const roundTripPackages = [
    { destination: "Pondicherry Weekend", days: "2 Days", km: "500 km", sedan: "₹7,000", suv: "₹9,500" },
    { destination: "Tirupati Darshan", days: "2 Days", km: "500 km", sedan: "₹7,500", suv: "₹10,000" },
    { destination: "Ooty-Coonoor Tour", days: "3 Days", km: "750 km", sedan: "₹11,000", suv: "₹14,500" },
    { destination: "Bangalore + Mysore", days: "3 Days", km: "750 km", sedan: "₹11,500", suv: "₹15,000" },
    { destination: "Kerala Backwaters", days: "4 Days", km: "1000 km", sedan: "₹15,000", suv: "₹19,500" },
    { destination: "Madurai + Rameshwaram", days: "3 Days", km: "750 km", sedan: "₹11,500", suv: "₹15,000" },
  ];

  return (
    <>
      <SEOHead path="/round-trip-taxi-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="round trip taxi Chennai, multi day cab Chennai, tour package Chennai, Chennai Ooty cab, Chennai Pondicherry round trip, outstation tour Chennai" />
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
                  <BreadcrumbPage>Round Trip Taxi Chennai</BreadcrumbPage>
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
                  <RotateCcw className="w-4 h-4 mr-1" />
                  Multi-Day Packages
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  Round Trip Taxi Chennai
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8">
                  Flexible multi-day cab rental for tours, pilgrimages, and family vacations
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Sedan ₹13/km</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">SUV ₹17/km</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Car className="w-5 h-5 mr-2" />
                    Book Round Trip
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
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Chennai Round Trip Cab Service</h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Planning a multi-day trip from Chennai? Our round trip cab service offers the flexibility 
                  to explore multiple destinations at your own pace. With competitive per-kilometer rates 
                  and experienced drivers who know the best routes and hidden gems, we make your tour 
                  memorable and hassle-free. From weekend getaways to Pondicherry to week-long Kerala 
                  explorations, our round trip packages cover it all.
                </p>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {[
                    "Lower per-km rate than one-way",
                    "Flexible multi-day itineraries",
                    "Visit multiple destinations",
                    "Driver stays with you throughout",
                    "No kilometer wastage charges",
                    "Ideal for family vacations & tours"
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

          {/* Packages Table */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Popular Round Trip Packages</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Destination</TableHead>
                          <TableHead>Duration</TableHead>
                          <TableHead>Distance</TableHead>
                          <TableHead>Sedan</TableHead>
                          <TableHead>SUV</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {roundTripPackages.map((pkg, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{pkg.destination}</TableCell>
                            <TableCell>{pkg.days}</TableCell>
                            <TableCell>{pkg.km}</TableCell>
                            <TableCell className="text-primary font-semibold">{pkg.sedan}+</TableCell>
                            <TableCell className="text-primary font-semibold">{pkg.suv}+</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4">
                      * Driver bata (₹400-500/day), toll, parking, and permits are additional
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

export default RoundTripTaxiChennai;
