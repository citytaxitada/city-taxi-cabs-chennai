import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Clock, Shield, DollarSign, Users, MapPin, Phone, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BookReliableCab() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#taxiservice",
        "name": "City Cabs Chennai - Reliable Cab Booking Service",
        "description": "Book reliable cabs in Chennai for airport transfers, outstation trips, and local rentals. Professional drivers, clean vehicles, transparent pricing.",
        "provider": {
          "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness"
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
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#service-airport",
        "name": "Chennai Airport Transfer Service",
        "description": "Reliable 24/7 airport pickup and drop service from Chennai International Airport",
        "serviceType": "Airport Transfer",
        "provider": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness" },
        "areaServed": { "@type": "City", "name": "Chennai" }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#service-outstation",
        "name": "Outstation Cab Service Chennai",
        "description": "One-way and round-trip outstation cab service from Chennai to all major cities",
        "serviceType": "Outstation Travel",
        "provider": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness" }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#service-fullday",
        "name": "Full Day Cab Rental Chennai",
        "description": "12 hours/120 km full day cab rental service for local Chennai trips",
        "serviceType": "Full Day Rental",
        "provider": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness" }
      },
      {
        "@type": "Offer",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#offer",
        "name": "Chennai Cab Booking Offers",
        "description": "Competitive pricing for all cab services in Chennai",
        "itemOffered": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#taxiservice" },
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
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/logo.png",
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
        "geo": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#geo" },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹₹",
        "aggregateRating": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#rating" }
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#faqpage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How can I book a reliable cab in Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book a cab with City Cabs Chennai by calling +91 8428297982, sending a WhatsApp message, or emailing booking@cabschennai.in. We offer instant booking confirmation and 24/7 availability."
            }
          },
          {
            "@type": "Question",
            "name": "What types of cabs are available for booking in Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer sedans (Hyundai Aura), SUVs (Toyota Innova Crysta), and maxi cabs (Tempo Traveller) to accommodate different group sizes and travel needs in Chennai."
            }
          },
          {
            "@type": "Question",
            "name": "Are Chennai airport transfers available 24/7?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, City Cabs Chennai provides 24/7 airport transfer service from Chennai International Airport with flight tracking, meet & greet service, and on-time pickups."
            }
          },
          {
            "@type": "Question",
            "name": "What is the rate for outstation cabs from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Outstation one-way rates start from ₹14/km for sedan and ₹20/km for SUV. Round trip rates are ₹13/km for sedan and ₹17/km for SUV with 250km minimum per day."
            }
          },
          {
            "@type": "Question",
            "name": "Is advance booking required for Chennai cab service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "While advance booking is recommended for outstation trips and airport transfers, City Cabs Chennai also accepts last-minute bookings based on vehicle availability."
            }
          },
          {
            "@type": "Question",
            "name": "What payment methods are accepted?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We accept cash, UPI payments, bank transfers, and all major digital payment methods. Payment can be made before or after the trip based on your preference."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Book Reliable Cab", "item": "https://cabschennai.in/book-reliable-cab-in-chennai" }
        ]
      },
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#review",
        "itemReviewed": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness" },
        "author": { "@type": "Person", "name": "Verified Chennai Customer" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Excellent reliable cab service in Chennai. Professional driver, clean vehicle, punctual pickup. Highly recommend for airport transfers and outstation trips.",
        "datePublished": "2024-11-15",
        "publisher": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#organization" }
      },
      {
        "@type": "AggregateRating",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#rating",
        "itemReviewed": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#localbusiness" },
        "ratingValue": "4.8",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "250"
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#webpage",
        "url": "https://cabschennai.in/book-reliable-cab-in-chennai",
        "name": "Book Reliable Cab in Chennai - City Cabs",
        "description": "Book reliable cabs in Chennai for all your travel needs. Airport transfers, outstation trips, and local rentals with professional drivers.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#taxiservice" }
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": { "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#logo" },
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
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#geo",
        "latitude": "13.0827",
        "longitude": "80.2707"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/book-reliable-cab-in-chennai#logo",
        "url": "https://cabschennai.in/logo.png",
        "width": "250",
        "height": "60"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Book Reliable Cab in Chennai | 24/7 Airport & Outstation Taxi Service</title>
        <meta name="description" content="Book reliable cabs in Chennai for airport transfers, outstation trips & local rentals. Professional drivers, clean vehicles, transparent pricing. Call +91 8428297982 for instant booking. Available 24/7." />
        <meta name="keywords" content="book cab Chennai, reliable taxi Chennai, Chennai airport cab booking, outstation cab Chennai, Chennai to Bangalore cab, Chennai taxi service, cab booking near me, airport transfer Chennai, one way cab Chennai" />
        <meta name="author" content="City Cabs Chennai" />
        <link rel="canonical" href="https://cabschennai.in/book-reliable-cab-in-chennai" />
        <meta property="og:title" content="Book Reliable Cab in Chennai - City Cabs" />
        <meta property="og:description" content="Professional cab booking service in Chennai. Airport transfers, outstation trips, and local rentals with verified drivers." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cabschennai.in/book-reliable-cab-in-chennai" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Book Reliable Cab in Chennai" />
        <meta name="twitter:description" content="24/7 cab booking service in Chennai with professional drivers and transparent pricing." />
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content="Chennai" />
        <meta name="geo.position" content="13.0827;80.2707" />
        <meta name="ICBM" content="13.0827, 80.2707" />
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center md:text-left mb-6">
                Book Reliable Cab in Chennai
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto md:mx-0 text-justify">
                Experience hassle-free travel with City Cabs Chennai. Whether you need an airport transfer, planning an outstation trip, or require a full-day rental, our reliable cab service ensures comfortable and safe journeys. Professional drivers, well-maintained vehicles, and transparent pricing make us Chennai's most trusted taxi service. Book now for instant confirmation and 24/7 availability.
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
                      Reliable 24/7 pickup and drop service from Chennai International Airport. Flight tracking, meet & greet service, and punctual arrivals guaranteed. Starting from ₹800 for airport transfers.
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
                      One-way and round-trip cabs to Bangalore, Pondicherry, Tirupati, Vellore, and more. Sedan from ₹14/km, SUV from ₹20/km. Clean vehicles and experienced drivers.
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
                      12 hours/120 km package for local Chennai trips. Ideal for business meetings, shopping, sightseeing, or family outings. Flexible itinerary with professional driver.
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
                      <h3 className="text-xl font-semibold">Verified Drivers</h3>
                      <p className="text-muted-foreground text-justify">
                        All our drivers are background-verified, trained, and experienced. Your safety and comfort are our top priorities on every journey.
                      </p>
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
                      <h3 className="text-xl font-semibold">24/7 Support</h3>
                      <p className="text-muted-foreground text-justify">
                        Round-the-clock booking and customer support. Call, WhatsApp, or email us anytime for immediate assistance.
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
                Choose from our range of well-maintained vehicles suitable for different group sizes and travel requirements. All vehicles are regularly serviced, sanitized, and equipped with GPS tracking for your safety.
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

        <Footer />
      </div>
    </>
  );
}