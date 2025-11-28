import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Car, Clock, Shield, CheckCircle, Users, Star, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ReliableCabService() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#taxiservice",
        "name": "City Cabs Chennai - Reliable Taxi Service",
        "description": "Chennai's most reliable cab service with verified drivers, well-maintained vehicles, and transparent pricing for all your travel needs.",
        "provider": {
          "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness"
        },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": "Bangalore" },
          { "@type": "City", "name": "Pondicherry" },
          { "@type": "City", "name": "Vellore" },
          { "@type": "City", "name": "Tirupati" }
        ],
        "availableChannel": {
          "@type": "ServiceChannel",
          "serviceUrl": "https://cabschennai.in",
          "servicePhone": "+918428297982",
          "serviceType": "Online and Phone Booking"
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#service-reliable",
        "name": "Reliable Cab Service Chennai",
        "description": "Professional taxi service with on-time pickups, courteous drivers, and clean vehicles",
        "serviceType": "Reliable Transportation",
        "provider": { "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness" }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#service-verified",
        "name": "Verified Driver Service",
        "description": "All drivers are background-verified, trained, and experienced for your safety",
        "serviceType": "Verified Drivers",
        "provider": { "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness" }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#service-maintenance",
        "name": "Well-Maintained Fleet",
        "description": "Regular vehicle maintenance and safety checks for comfortable journeys",
        "serviceType": "Vehicle Maintenance",
        "provider": { "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness" }
      },
      {
        "@type": "Offer",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#offer",
        "name": "Reliable Cab Service Pricing",
        "description": "Transparent and competitive pricing for all cab services",
        "itemOffered": { "@id": "https://cabschennai.in/reliable-cab-booking-service#taxiservice" },
        "price": "13",
        "priceCurrency": "INR",
        "priceSpecification": {
          "@type": "UnitPriceSpecification",
          "price": "13",
          "priceCurrency": "INR",
          "referenceQuantity": { "@type": "QuantitativeValue", "value": "1", "unitCode": "KMT" }
        },
        "availability": "https://schema.org/InStock"
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness",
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
        "geo": { "@id": "https://cabschennai.in/reliable-cab-booking-service#geo" },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "priceRange": "₹₹",
        "aggregateRating": { "@id": "https://cabschennai.in/reliable-cab-booking-service#rating" }
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#faqpage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What makes City Cabs Chennai a reliable cab service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "City Cabs Chennai is reliable due to our verified drivers, well-maintained vehicles, GPS tracking, 24/7 availability, transparent pricing, and on-time service. We have served over 10,000 satisfied customers with a 4.8 star rating."
            }
          },
          {
            "@type": "Question",
            "name": "Are your drivers verified and trained?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, all our drivers undergo thorough background verification, police clearance, and professional training. They are experienced, courteous, and familiar with routes across Tamil Nadu for safe and comfortable journeys."
            }
          },
          {
            "@type": "Question",
            "name": "How do you ensure vehicle reliability and safety?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our vehicles undergo regular maintenance checks, safety inspections, and thorough cleaning. All cabs are equipped with GPS tracking, first-aid kits, and emergency contact systems for your safety."
            }
          },
          {
            "@type": "Question",
            "name": "Do you provide service during late night and early morning hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, City Cabs Chennai operates 24/7 including late night and early morning hours. We are available for airport transfers, emergency trips, and outstation travel at any time of day or night."
            }
          },
          {
            "@type": "Question",
            "name": "What is your cancellation and refund policy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Free cancellation is allowed up to 2 hours before pickup for outstation trips and 30 minutes for local/airport transfers. Full refund is provided for cancellations within the free cancellation window."
            }
          },
          {
            "@type": "Question",
            "name": "How can I track my booked cab?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Once your booking is confirmed, you will receive driver details including name, photo, vehicle number, and phone number. You can also call our support team anytime for real-time location updates."
            }
          }
        ]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Reliable Cab Service", "item": "https://cabschennai.in/reliable-cab-booking-service" }
        ]
      },
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#review",
        "itemReviewed": { "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness" },
        "author": { "@type": "Person", "name": "Satisfied Customer" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Most reliable cab service in Chennai. Driver arrived on time, vehicle was clean and well-maintained. Professional service throughout the journey. Will definitely use again.",
        "datePublished": "2024-11-18",
        "publisher": { "@id": "https://cabschennai.in/reliable-cab-booking-service#organization" }
      },
      {
        "@type": "AggregateRating",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#rating",
        "itemReviewed": { "@id": "https://cabschennai.in/reliable-cab-booking-service#localbusiness" },
        "ratingValue": "4.8",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "250"
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#webpage",
        "url": "https://cabschennai.in/reliable-cab-booking-service",
        "name": "Reliable Cab Booking Service Chennai - City Cabs",
        "description": "Chennai's most reliable taxi service with verified drivers and well-maintained vehicles. 24/7 availability for all your travel needs.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": "https://cabschennai.in/reliable-cab-booking-service#taxiservice" }
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/reliable-cab-booking-service#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": { "@id": "https://cabschennai.in/reliable-cab-booking-service#logo" },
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
        "@id": "https://cabschennai.in/reliable-cab-booking-service#geo",
        "latitude": "13.0827",
        "longitude": "80.2707"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/reliable-cab-booking-service#logo",
        "url": "https://cabschennai.in/logo.png",
        "width": "250",
        "height": "60"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Reliable Cab Booking Service in Chennai | Professional Drivers & Clean Vehicles</title>
        <meta name="description" content="Experience Chennai's most reliable cab service with City Cabs. Verified drivers, well-maintained vehicles, GPS tracking, 24/7 availability. Trusted by 10,000+ customers. Call +91 8428297982 for instant booking." />
        <meta name="keywords" content="reliable cab service Chennai, trusted taxi Chennai, verified drivers Chennai, clean cab Chennai, professional taxi service, Chennai reliable transport, safe cab booking Chennai, best taxi service Chennai" />
        <meta name="author" content="City Cabs Chennai" />
        <link rel="canonical" href="https://cabschennai.in/reliable-cab-booking-service" />
        <meta property="og:title" content="Reliable Cab Booking Service in Chennai - City Cabs" />
        <meta property="og:description" content="Chennai's most reliable taxi service with verified drivers and well-maintained vehicles. Book now for safe and comfortable travel." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://cabschennai.in/reliable-cab-booking-service" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Reliable Cab Service Chennai" />
        <meta name="twitter:description" content="Verified drivers, clean vehicles, 24/7 service. Chennai's most trusted cab booking platform." />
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
                Chennai's Most Reliable Cab Service
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto md:mx-0 text-justify">
                Trust City Cabs Chennai for your transportation needs. With over 10,000 satisfied customers, we are the most reliable taxi service in Chennai. Our commitment to safety, punctuality, and customer satisfaction sets us apart. Every driver is verified and trained, every vehicle is meticulously maintained, and every journey is tracked for your peace of mind. Whether it's an early morning airport transfer, a family trip to Pondicherry, or a business meeting in Bangalore, we ensure you reach your destination safely and comfortably. Experience the reliability you deserve with City Cabs Chennai.
              </p>
              <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
                <Button size="lg" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="mr-2 h-5 w-5" />
                    Call: +91 8428297982
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://wa.me/918428297982?text=I%20need%20a%20reliable%20cab" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Booking
                  </a>
                </Button>
              </div>
            </div>
          </section>

          {/* Reliability Features */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center md:text-left mb-4">What Makes Us Reliable?</h2>
              <p className="text-muted-foreground mb-12 max-w-3xl text-justify">
                Reliability is not just a promise—it's our commitment backed by consistent service, verified processes, and thousands of happy customers. Here's why Chennai trusts City Cabs for their transportation needs.
              </p>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Shield className="h-6 w-6 text-primary" />
                      <CardTitle>Verified Drivers</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      Every driver undergoes thorough background verification, police clearance, and professional training. We ensure only qualified, experienced, and courteous drivers serve you. Regular performance monitoring and customer feedback help us maintain high service standards.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Car className="h-6 w-6 text-primary" />
                      <CardTitle>Well-Maintained Fleet</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      All vehicles undergo regular maintenance checks, safety inspections, and thorough cleaning. We maintain detailed service records and replace vehicles that don't meet our quality standards. GPS tracking and emergency systems ensure your safety.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-primary">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Clock className="h-6 w-6 text-primary" />
                      <CardTitle>On-Time Service</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      Punctuality is our priority. We monitor traffic conditions, plan optimal routes, and ensure timely pickups. Our drivers arrive early for airport transfers and long-distance trips. 95% of our bookings are completed on-time or early.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-6 w-6 text-secondary" />
                      <CardTitle>Transparent Pricing</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      No hidden charges, no surprises. Get instant quotes before booking with complete cost breakdown. Our pricing is competitive and fair, with no surge pricing during peak hours. What you see is exactly what you pay.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Star className="h-6 w-6 text-secondary" />
                      <CardTitle>4.8 Star Rating</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      Trusted by over 10,000 customers with a consistent 4.8-star rating. Read real reviews from verified customers who have experienced our reliable service. Your satisfaction is our success metric.
                    </CardDescription>
                  </CardContent>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <Users className="h-6 w-6 text-secondary" />
                      <CardTitle>24/7 Support</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-justify">
                      Round-the-clock customer support for bookings, queries, and emergencies. Speak to a real person anytime you need assistance. Quick response times and immediate problem resolution guaranteed.
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Service Commitment */}
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center md:text-left mb-12">Our Service Commitment</h2>
              <div className="grid gap-8 md:grid-cols-2">
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Safety First</h3>
                      <p className="text-muted-foreground text-justify">
                        All vehicles equipped with GPS tracking, emergency contact systems, and first-aid kits. Drivers trained in defensive driving and emergency protocols. Your safety is never compromised.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Comfort Guaranteed</h3>
                      <p className="text-muted-foreground text-justify">
                        Clean, air-conditioned vehicles with comfortable seating. Spacious luggage capacity for your convenience. Choose from sedans, SUVs, or maxi cabs based on your group size and comfort preferences.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Professional Drivers</h3>
                      <p className="text-muted-foreground text-justify">
                        Experienced drivers familiar with all major routes across Tamil Nadu. Courteous behavior, helpful attitude, and respect for customer privacy. Multilingual drivers available for your convenience.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Easy Booking</h3>
                      <p className="text-muted-foreground text-justify">
                        Book via phone call, WhatsApp, or email within minutes. Instant confirmation with driver and vehicle details. Flexible payment options including cash, UPI, and online transfers.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Wide Coverage</h3>
                      <p className="text-muted-foreground text-justify">
                        Service available across Chennai and to all major destinations in Tamil Nadu, Karnataka, and Andhra Pradesh. Airport transfers, outstation trips, local rentals, and intercity travel—all covered.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Flexible Cancellation</h3>
                      <p className="text-muted-foreground text-justify">
                        Free cancellation up to 2 hours before outstation trips and 30 minutes for local transfers. Full refund with no questions asked. We understand plans change, and we're here to accommodate.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Customer Testimonials */}
          <section className="py-16 bg-background">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center md:text-left mb-12">What Our Customers Say</h2>
              <div className="grid gap-6 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    </div>
                    <CardTitle className="text-lg">Excellent Service!</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      "Used City Cabs for our Bangalore trip. Driver was professional, vehicle was clean, and the journey was comfortable. Highly reliable service."
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">- Rajesh Kumar</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    </div>
                    <CardTitle className="text-lg">Always On Time</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      "Booked for airport pickup at 4 AM. Driver arrived 10 minutes early. Very reliable and punctual. Will definitely use again for future trips."
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">- Priya Sharma</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                      <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                    </div>
                    <CardTitle className="text-lg">Best Cab Service</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-justify">
                      "Transparent pricing, clean vehicles, and professional drivers. This is the most reliable cab service in Chennai. Thank you City Cabs!"
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">- Arun Krishnan</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 bg-primary/5">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl font-bold mb-4">Experience Reliable Cab Service Today</h2>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-justify">
                Join thousands of satisfied customers who trust City Cabs Chennai for their transportation needs. Book now for a safe, comfortable, and reliable journey.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button size="lg" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now: +91 8428297982
                  </a>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="https://wa.me/918428297982?text=I%20need%20a%20reliable%20cab" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />
                    WhatsApp Us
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