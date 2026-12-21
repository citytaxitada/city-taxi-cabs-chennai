import { lazy, Suspense } from "react";
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';

import SEOHead from '@/components/SEOHead';
import PageStickyNav from '@/components/PageStickyNav';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Clock, Shield, DollarSign, Users, MapPin, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { serializeGraph } from "@/lib/schemaSerializer";
import { CAB_BOOKING_HERO_INTRO } from "@/data/staticPageHeroes";
import { CAB_BOOKING_TARIFF, CAB_BOOKING_STORIES, CAB_BOOKING_FAQS } from "@/data/cabBookingContent";
const Footer = lazy(() => import("@/components/Footer"));

export default function BookReliableCab() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/cab-booking-chennai#taxiservice",
        "name": "City Cabs Chennai - Reliable Cab Booking Service",
        "description": "Book reliable cabs in Chennai for airport transfers, outstation trips, and local rentals. Driver and vehicle details before pickup, clean vehicles, transparent pricing.",
        "provider": {
          "@id": "https://cabschennai.in/cab-booking-chennai#localbusiness"
        },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Bangalore" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Tirupati" },
          { "@type": "State", "name": "Tamil Nadu" }
        ],
        "availableChannel": {
          "@type": "ServiceChannel",
          "serviceUrl": "https://cabschennai.in",
          "servicePhone": "+918428297982",
          "serviceType": "24/7 Booking Available"
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/cab-booking-chennai#service-airport",
        "name": "Chennai Airport Transfer Service",
        "description": "Reliable pre-booked 24/7 airport pickup and drop service from Chennai International Airport",
        "serviceType": "Airport Transfer",
        "provider": { "@id": "https://cabschennai.in/cab-booking-chennai#localbusiness" },
        "areaServed": { "@type": "City", "name": "Chennai" }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/cab-booking-chennai#service-outstation",
        "name": "Outstation Cab Service Chennai",
        "description": "One-way and round-trip outstation cab service from Chennai to all major cities",
        "serviceType": "Outstation Travel",
        "provider": { "@id": "https://cabschennai.in/cab-booking-chennai#localbusiness" }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/cab-booking-chennai#service-fullday",
        "name": "Full Day Cab Rental Chennai",
        "description": "12 hours/120 km full day cab rental service for local Chennai trips",
        "serviceType": "Full Day Rental",
        "provider": { "@id": "https://cabschennai.in/cab-booking-chennai#localbusiness" }
      },
      {
        "@type": "Offer",
        "@id": "https://cabschennai.in/cab-booking-chennai#offer",
        "name": "Chennai Cab Booking Offers",
        "description": "Competitive pricing for all cab services in Chennai",
        "itemOffered": { "@id": "https://cabschennai.in/cab-booking-chennai#taxiservice" },
        "price": "14",
        "priceCurrency": "INR",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "14",
          "priceCurrency": "INR",
          "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KMT" }
        },
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/cab-booking-chennai#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "url": "https://cabschennai.in",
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
        "geo": { "@id": "https://cabschennai.in/cab-booking-chennai#geo" },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "05:00",
          "closes": "22:00"
        },
        "priceRange": "₹₹",
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/cab-booking-chennai#webpage",
        "url": "https://cabschennai.in/cab-booking-chennai",
        "name": "Book Reliable Cab in Chennai - City Cabs",
        "description": "Book reliable cabs in Chennai for all your travel needs. Airport transfers, outstation trips, and local rentals with driver and vehicle details shared before pickup.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/cab-booking-chennai#taxiservice" }
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/cab-booking-chennai#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/cab-booking-chennai#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": { "@id": "https://cabschennai.in/cab-booking-chennai#logo" },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+918428297982",
          "contactType": "customer service",
          "email": "booking@cabschennai.in",
          "availableLanguage": ["en", "ta"]
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "GeoCoordinates",
        "@id": "https://cabschennai.in/cab-booking-chennai#geo",
        "latitude": "13.0827",
        "longitude": "80.2707"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/cab-booking-chennai#logo",
        "url": "https://cabschennai.in/logo.png",
        "width": "250",
        "height": "60"
      }
    ]
  };

  return (
    <>
      <SEOHead path="/cab-booking-chennai" />
      <Helmet>
        <title>Cab Booking Chennai ₹15/km | 24/7 Advance Booking</title>
        <meta name="description" content="Book Chennai cabs online 24/7: airport from ₹800, one-way drop from ₹15/km, 8hr local ₹2,300, Crysta & Tempo round trips. Driver details before pickup." />
        <meta name="keywords" content="book cab Chennai, reliable taxi Chennai, Chennai airport cab booking, outstation cab Chennai, Chennai to Bangalore cab, Chennai taxi service, cab booking near me, airport transfer Chennai, one way cab Chennai" />
        <meta name="author" content="City Cabs Chennai" />
        
        <meta property="og:title" content="Book Reliable Cab in Chennai - City Cabs" />
        <meta property="og:description" content="Professional cab booking service in Chennai. Airport transfers, outstation trips, and local rentals with advance booking." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cabschennai.in/cab-booking-chennai" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book Reliable Cab in Chennai" />
        <meta name="twitter:description" content="24/7 cab booking service in Chennai with driver and vehicle details shared before pickup and transparent pricing." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        <script type="application/ld+json">
          {serializeGraph(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav 
          breadcrumbs={[{ label: "Book Reliable Cab" }]}
          shareUrl="https://cabschennai.in/cab-booking-chennai"
          shareTitle="Book Reliable Cab in Chennai - City Cabs"
          shareDescription="Professional cab booking service in Chennai."
        />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center md:text-left mb-6">
                Book Reliable Cab in Chennai
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto md:mx-0 text-justify">
                {CAB_BOOKING_HERO_INTRO}
              </p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now: +91 8428297982
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://wa.me/918428297982?text=I%20want%20to%20book%20a%20cab" target="_blank" rel="noopener noreferrer">
                    Book via WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </section>

          {/* Tariff + traveller stories + FAQs (shared with prerender) */}
          <section className="py-10 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold mb-4">Chennai Cab Fares at a Glance</h2>
              <div className="overflow-x-auto speakable-fare-table">
                <table className="w-full text-sm border-collapse">
                  <thead><tr className="border-b text-left"><th className="py-2 pr-3">Service</th><th className="py-2 pr-3">Vehicle / Package</th><th className="py-2 pr-3">Fare</th><th className="py-2">Details</th></tr></thead>
                  <tbody>
                    {CAB_BOOKING_TARIFF.map((r) => (
                      <tr key={r.service + r.vehicle} className="border-b"><td className="py-2 pr-3">{r.service}</td><td className="py-2 pr-3">{r.vehicle}</td><td className="py-2 pr-3 font-semibold">{r.fare}</td><td className="py-2 text-muted-foreground">{r.note}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h2 className="text-3xl font-bold mt-10 mb-4">Who Books With Us — Real Journeys</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {CAB_BOOKING_STORIES.map((st) => (
                  <Card key={st.heading}><CardHeader><CardTitle className="text-lg">{st.heading}</CardTitle></CardHeader>
                    <CardContent><p className="font-medium mb-2">{st.hook}</p><p className="text-muted-foreground text-justify">{st.body}</p></CardContent></Card>
                ))}
              </div>
              <h2 className="text-3xl font-bold mt-10 mb-4">Cab Booking Questions</h2>
              <div className="space-y-4">
                {CAB_BOOKING_FAQS.map((f) => (<div key={f.q}><h3 className="font-semibold">{f.q}</h3><p className="text-muted-foreground">{f.a}</p></div>))}
              </div>
            </div>
          </section>

          {/* Services Overview */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center md:text-left mb-12">Our Cab Booking Services</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>Airport Transfers</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      Reliable pre-booked 24/7 pickup and drop service from Chennai International Airport. Flight tracking, meet & greet service, and pickup coordinated after booking confirmation. Starting from ₹800 for airport transfers.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Car className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>Outstation Trips</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      One-way and round-trip cabs to Bangalore, Pondicherry, Tirupati, Vellore, and more. Sedan from ₹15/km, SUV from ₹22/km. Vehicle and driver details shared before pickup.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>Full Day Rental</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      12 hours/120 km package for local Chennai trips. Ideal for business meetings, shopping, sightseeing, or family outings. Flexible itinerary with driver.
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center md:text-left mb-12">Why Book with City Cabs Chennai?</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Shield className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Booking Details</h3>
                      <p className="text-muted-foreground text-justify">Driver and vehicle details are shared before pickup after confirmation.</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Car className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Clean Vehicles</h3>
                      <p className="text-muted-foreground text-justify">
                        Well-maintained, sanitized vehicles with regular service checks. Choose from sedans, SUVs, or maxi cabs based on your needs.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <DollarSign className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Transparent Pricing</h3>
                      <p className="text-muted-foreground text-justify">
                        No hidden charges or surprise fees. What you see is what you pay. Get instant quotes before booking your cab.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Clock className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Service &amp; Support Hours</h3>
                      <p className="text-muted-foreground text-justify">
                        24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Vehicle Fleet */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center md:text-left mb-4">Our Vehicle Fleet</h2>
              <p className="text-muted-foreground mb-12 max-w-3xl text-justify">
                Choose from our range of well-maintained vehicles suitable for different group sizes and travel requirements. Choose the vehicle category based on passenger and luggage requirements.
              </p>
              <div className="grid gap-6 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Sedan
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2 text-justify">Hyundai Aura or similar</p>
                    <p className="font-semibold mb-2">Capacity: 4+1 passengers</p>
                    <p className="text-sm text-muted-foreground text-justify">
                      Perfect for families and small groups. Comfortable seating with AC and spacious luggage area.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      SUV
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2 text-justify">Toyota Innova Crysta</p>
                    <p className="font-semibold mb-2">Capacity: 6+1 passengers</p>
                    <p className="text-sm text-muted-foreground text-justify">
                      Ideal for larger families and groups. Premium comfort with extra luggage space for long journeys.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="h-5 w-5" />
                      Maxi Cab
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-2 text-justify">Tempo Traveller</p>
                    <p className="font-semibold mb-2">Capacity: 12+1 passengers</p>
                    <p className="text-sm text-muted-foreground text-justify">
                      Best for group tours, corporate outings, and family functions. Spacious seating with luggage storage.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-primary/5">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Book Your Cab?</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-justify">
                Get instant confirmation and competitive rates. Call us now or send a WhatsApp message for immediate booking assistance.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="mr-2 h-5 w-5" />
                    Call: +91 8428297982
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://wa.me/918428297982?text=I%20want%20to%20book%20a%20cab" target="_blank" rel="noopener noreferrer">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book via WhatsApp
                  </a>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
}