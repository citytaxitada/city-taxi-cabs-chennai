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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Car, Phone, IndianRupee, Calculator, MapPin, Clock, Wallet } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const OneWayCabChennai = () => {
  const navigate = useNavigate();
  const pageUrl = "https://cabschennai.in/one-way-cab-chennai";
  const pageTitle = "One Way Cab Chennai ₹15/km | Drop Taxi · No Return Fare";
  const pageDescription = "One way drop taxi from Chennai ₹15/km sedan, ₹22/km SUV — no return charge. Pondicherry ₹3,000, Bangalore ₹4,900, Tirupati ₹3,500. WhatsApp 84282 97982 · 24/7.";

  // UNIQUE FAQs - completely different from other service pages
  const faqs = [
    {
      question: "How does the one-way fare calculation work?",
      answer: "Your fare is calculated based on actual distance traveled one way. For example, a 150 km journey to Pondicherry costs approximately ₹2,100 (150 km × ₹15/km for Sedan). We add a small base charge to cover the driver's return fuel, making it still 40-50% cheaper than traditional round-trip fares."
    },
    {
      question: "What makes drop taxi different from regular cab booking?",
      answer: "Drop taxi is specifically designed for travelers who need transportation to their destination without returning. The vehicle goes back empty, but you only pay for your journey. This contrasts with hourly rentals or round trips where you pay for both directions regardless of your needs."
    },
    {
      question: "Can I change my drop location during the journey?",
      answer: "Destination changes are possible with advance notice. Simply inform your driver or call our support line. The fare will be recalculated based on the new distance. For significant route changes, a revised estimate will be provided before proceeding."
    },
    {
      question: "What happens if I need to cancel after the driver has started?",
      answer: "Cancellation after dispatch incurs a fee based on distance already covered. Free cancellation is available up to 2 hours before your scheduled pickup. We recommend booking with confirmed travel plans to avoid cancellation charges."
    },
    {
      question: "Is the minimum kilometer charge mandatory for short distances?",
      answer: "The 130 km minimum charge ensures fair compensation for drivers who must return without a passenger. For destinations under 130 km, you pay the minimum package rate. This structure keeps our service financially sustainable while offering genuine one-way savings."
    },
    {
      question: "Do you offer corporate accounts for frequent one-way bookings?",
      answer: "Yes, businesses with regular intercity travel needs can set up corporate accounts. Benefits include consolidated billing, priority bookings, dedicated account management, and volume-based discounts. Contact us for a customized corporate travel solution."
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
          { "@type": "Review", "author": { "@type": "Person", "name": "Ganesh Subramanian" }, "datePublished": "2025-10-25", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "One-way drop from Chennai to Pondicherry saved me 50% compared to round trip. No hidden charges, fare was exactly as quoted. Best drop taxi service in Chennai." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Revathi M" }, "datePublished": "2025-09-10", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Booked one way cab Chennai to Vellore for hospital visit. Driver was very caring, helped with luggage. Affordable one-way fare, no return charges." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Imran Sheikh" }, "datePublished": "2025-07-18", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Used drop taxi from Chennai to Bangalore. Clean sedan, experienced highway driver, reached safely in 5 hours. Much cheaper than booking round trip cab." }
        ]
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        "name": "One Way Cab Service Chennai",
        "serviceType": "One Way Drop Service",
        "provider": { "@id": `${pageUrl}#localbusiness` },
        "description": "Pay only for one-way travel from Chennai. No return charges.",
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "2220",
          "highPrice": "7600",
          "priceCurrency": "INR"
        }
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#droptaxi`,
        "name": "Drop Taxi Service Chennai",
        "serviceType": "Drop Cab Service",
        "provider": { "@id": `${pageUrl}#localbusiness` },
        "description": "Drop taxi service from Chennai airport and city to all destinations in Tamil Nadu. One way cab booking with no return charges for NRI and international travelers.",
        "areaServed": {
          "@type": "State",
          "name": "Tamil Nadu"
        },
        "offers": {
          "@type": "AggregateOffer",
          "lowPrice": "600",
          "highPrice": "8500",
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

  // UNIQUE content structure - Price Calculator Focus (different from other pages)
  return (
    <>
      <SEOHead path="/one-way-cab-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="one way cab Chennai, one side taxi Chennai, drop taxi Chennai, one way drop Chennai, Chennai to Bangalore one way, Chennai to Pondicherry one way, drop taxi service Chennai, one way cab booking online, drop cab service from Chennai airport, pre-book taxi India, private car hire Chennai" />
        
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
            { label: "One Way Cab Chennai" }
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* UNIQUE Hero - Price Focus with Calculator Icon */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-8 md:py-12">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Calculator className="w-4 h-4 mr-1" />
                  Pay What You Travel
                </Badge>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4">
                  One Way Drop Taxi Chennai
                </h1>
                <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6">
                  Why pay for a round trip when you only need a single journey? Our drop service charges only for kilometers you actually travel.
                </p>

                {/* UNIQUE: Savings Calculator Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-4 mb-6">
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <Wallet className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">You Save</p>
                      <p className="text-lg font-bold text-primary">40-50%</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <IndianRupee className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">Sedan Rate</p>
                      <p className="text-lg font-bold">₹15/km</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <Car className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">SUV Rate</p>
                      <p className="text-lg font-bold">₹22/km</p>
                    </CardContent>
                  </Card>
                  <Card className="bg-background/80">
                    <CardContent className="p-3 sm:p-4 text-center">
                      <MapPin className="h-6 w-6 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground">Min Distance</p>
                      <p className="text-lg font-bold">130 km</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button size="lg" onClick={scrollToBooking}>
                    <Calculator className="w-5 h-5 mr-2" />
                    Calculate Your Fare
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

          {/* UNIQUE Layout: Pricing Table FIRST (different from other pages) */}
          <section className="py-8 sm:py-12 bg-muted/30">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 text-center">
                  Sample Fare Estimates
                </h2>
                <p className="text-center text-muted-foreground mb-6 text-sm sm:text-base">
                  Compare how much you save with our drop service versus traditional round-trip fares
                </p>
                <Card className="overflow-x-auto">
                  <CardContent className="pt-4 sm:pt-6 px-2 sm:px-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="text-xs sm:text-sm">Destination</TableHead>
                          <TableHead className="text-xs sm:text-sm">Distance</TableHead>
                          <TableHead className="text-xs sm:text-sm">Sedan</TableHead>
                          <TableHead className="text-xs sm:text-sm">SUV</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {oneWayFares.map((route, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium text-xs sm:text-sm">{route.route}</TableCell>
                            <TableCell className="text-xs sm:text-sm">{route.distance}</TableCell>
                            <TableCell className="text-primary font-semibold text-xs sm:text-sm">{route.sedan}+</TableCell>
                            <TableCell className="text-primary font-semibold text-xs sm:text-sm">{route.suv}+</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                    <p className="text-xs text-muted-foreground mt-4">
                      * Toll charges and driver bata (₹400/day) are additional
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* UNIQUE Content: How It Works (different narrative) */}
          <section className="py-8 sm:py-12 bg-background">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">
                  How Drop Taxi Saves You Money
                </h2>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                    Traditional taxi services charge you for the entire journey — including the vehicle's return trip that you don't even take. 
                    Our <strong>drop taxi service</strong> eliminates this wasteful expense by charging only for your actual travel distance. This is why thousands of NRI visitors and international travelers choose our <strong>one way cab booking</strong> platform when arriving at Chennai Airport.
                  </p>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                    This model works perfectly for airport transfers where you have a flight to catch, corporate relocations when employees move cities, 
                    hospital visits where the patient stays overnight, or university admissions where students are dropped off for the semester.
                  </p>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-4">
                    Our <strong>drop cab service from Chennai airport</strong> is designed with international travelers in mind. You can <strong>pre-book your taxi from overseas</strong> — simply share your flight details, and our driver tracks your arrival in real-time. No confusion at the terminal, no language barriers with our English-speaking chauffeurs, and no surge pricing regardless of when your flight lands. We accept Visa, Mastercard, UPI, and cash — making payment seamless for visitors from the USA, UK, UAE, Singapore, and beyond.
                  </p>
                  <p className="text-muted-foreground text-sm sm:text-base leading-relaxed mb-6">
                    Whether you need a <strong>private car hire in Chennai</strong> for a business meeting in Bangalore or a comfortable ride to Pondicherry's French Quarter, our one-way pricing ensures you never pay for kilometres you don't travel. With GPS-tracked vehicles, 24/7 WhatsApp support accessible from any time zone, and a fleet of sanitized sedans and SUVs, City Cabs delivers airport-grade transfer quality at competitive local rates.
                  </p>
                </div>

                {/* UNIQUE: Comparison instead of simple list */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  <Card className="border-destructive/30 bg-destructive/5">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                        <span className="text-destructive">✗</span> Traditional Round Trip
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <ul className="space-y-2">
                        <li>Pay for return journey you don't use</li>
                        <li>Double the actual travel cost</li>
                        <li>Driver waiting charges add up</li>
                        <li>Inflexible pricing structure</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-primary/30 bg-primary/5">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base sm:text-lg flex items-center gap-2">
                        <span className="text-primary">✓</span> Our Drop Service
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <ul className="space-y-2">
                        <li>Pay only for kilometers traveled</li>
                        <li>Save 40-50% on intercity trips</li>
                        <li>No waiting or return charges</li>
                        <li>Transparent per-km pricing</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* FAQs - at the end for this page (unique ordering) */}
          <section className="py-8 sm:py-12 bg-muted/30">
            <div className="container mx-auto px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">Common Questions About Drop Taxi</h2>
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

export default OneWayCabChennai;
