import { Helmet } from "react-helmet";
import { useParams, Link, Navigate } from "react-router-dom";
import { MapPin, Phone, Clock, Car, ChevronRight, Navigation } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TimestampBadge from "@/components/TimestampBadge";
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
  Breadcrumb, 
  BreadcrumbItem, 
  BreadcrumbLink, 
  BreadcrumbList, 
  BreadcrumbPage, 
  BreadcrumbSeparator 
} from "@/components/ui/breadcrumb";
import { getLocalityBySlug, zoneLabels } from "@/data/chennaiLocalities";

const LocalityPage = () => {
  const { locality: localitySlug } = useParams<{ locality: string }>();
  const locality = localitySlug ? getLocalityBySlug(localitySlug) : null;

  if (!locality) {
    return <Navigate to="/locations" replace />;
  }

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
        "dateModified": new Date().toISOString().split('T')[0]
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
        "telephone": "+91-8428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": locality.name,
          "addressRegion": "Chennai, Tamil Nadu",
          "postalCode": locality.pinCodes[0],
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": locality.latitude,
          "longitude": locality.longitude
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹₹"
      },
      {
        "@type": "FAQPage",
        "@id": `https://cabschennai.in/chennai/${locality.slug}#faq`,
        "mainEntity": locality.faqs.map(faq => ({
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
    window.location.href = `/?pickup=${encodeURIComponent(locality.name + ', Chennai')}#book`;
  };

  return (
    <>
      <Helmet>
        <title>Cab Service in {locality.name}, Chennai | Outstation Taxi | City Cabs</title>
        <meta name="description" content={`Book reliable cab service in ${locality.name}, Chennai. Outstation taxi to Tirupati, Pondicherry, Bangalore. Airport transfers, doorstep pickup. Call +91 8428297982.`} />
        <meta name="keywords" content={`cab ${locality.name}, taxi ${locality.name} Chennai, outstation cab ${locality.name}, ${locality.name} airport taxi, ${locality.name} cab booking`} />
        <link rel="canonical" href={`https://cabschennai.in/chennai/${locality.slug}`} />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 md:py-12">
            <div className="container px-4">
              {/* Timestamp Badge */}
              <div className="flex justify-center mb-4">
                <TimestampBadge />
              </div>

              {/* Breadcrumb */}
              <Breadcrumb className="mb-6">
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to="/">Home</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                      <Link to="/locations">Locations</Link>
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{locality.name}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>

              <div className="max-w-4xl mx-auto">
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary">{zoneLabels[locality.zone]}</Badge>
                  <Badge variant="outline">PIN: {locality.pinCodes[0]}</Badge>
                </div>

                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Cab Service in <span className="text-primary">{locality.name}</span>, Chennai
                </h1>
                
                <p className="text-lg text-muted-foreground mb-6">
                  {locality.description}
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
                      <p className="font-semibold">24/7 Available</p>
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

          {/* Popular Routes */}
          <section className="py-8 bg-muted/30">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">
                Outstation Routes from {locality.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {locality.popularRoutes.map((route, idx) => (
                  <Card key={idx} className="hover:border-primary/50 transition-colors">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">
                            {locality.name} → {route.destination}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Distance: {route.distance}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-primary">{route.fare}</p>
                          <p className="text-xs text-muted-foreground">Sedan</p>
                        </div>
                      </div>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full mt-3"
                        onClick={() => {
                          window.location.href = `/?pickup=${encodeURIComponent(locality.name + ', Chennai')}&drop=${encodeURIComponent(route.destination)}#book`;
                        }}
                      >
                        Book This Route
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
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
                {locality.faqs.map((faq, idx) => (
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
              <div className="aspect-video rounded-lg overflow-hidden border">
                <iframe
                  src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyC_K62aSajuiLERSuaYNDpgfJ-P6rns6n8&q=${encodeURIComponent(locality.name + ', Chennai, Tamil Nadu')}&zoom=14`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${locality.name} Map`}
                />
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
                Get transparent pricing, verified drivers, and doorstep pickup. 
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

        <Footer />
      </div>
    </>
  );
};

export default LocalityPage;
