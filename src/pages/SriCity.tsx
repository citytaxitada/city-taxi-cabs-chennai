import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MapPin, Clock, Car, Building2, GraduationCap, Phone, MessageCircle } from "lucide-react";
const Footer = lazy(() => import("@/components/Footer"));

const SriCity = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/sri-city#webpage",
        "url": "https://cabschennai.in/sri-city",
        "name": "Chennai to Sri City Cab Service | Krea University Taxi | Tada Drop Taxi",
        "description": "Affordable Chennai to Sri City cab service. Direct taxi from Chennai Airport to Sri City, Krea University, Tada.",
        "isPartOf": { "@id": "https://cabschennai.in/sri-city#website" },
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18"
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/sri-city#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/sri-city#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/sri-city#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/logo.png",
          "width": "250",
          "height": "60"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-8428297982",
          "contactType": "Customer Service",
          "availableLanguage": ["English", "Tamil", "Hindi"]
        }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/sri-city#localbusiness",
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
          { "@type": "Review", "author": { "@type": "Person", "name": "Krea Student - Aishwarya" }, "datePublished": "2025-10-08", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Regular cab from Chennai Airport to Krea University. Driver always tracks my flight. Reliable Sri City cab service for students. The student discount is a bonus." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Rajendra Prasad" }, "datePublished": "2025-08-18", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Daily commute from Chennai to Sri City industrial park. Monthly package saves a lot. Driver is experienced with NH16 route. Very punctual service." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Dr. Yamini S" }, "datePublished": "2025-06-30", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Airport transfer to Sri City for university seminar. Clean car, professional driver, reached Tada campus on time despite traffic. Excellent Chennai to Sri City taxi." }
        ]
      },
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/sri-city#taxiservice",
        "name": "Chennai to Sri City Cab Service",
        "description": "Reliable cab service from Chennai Airport to Sri City, Tada, Krea University. Affordable one-way and round trip taxi service.",
        "provider": { "@id": "https://cabschennai.in/sri-city#localbusiness" },
        "areaServed": ["Chennai", "Sri City", "Tada", "Andhra Pradesh"]
      },
      {
        "@type": "Place",
        "@id": "https://cabschennai.in/sri-city#sricityplace",
        "name": "Sri City",
        "description": "Integrated business city located at Tada in Tirupati district of Andhra Pradesh, featuring industrial parks and educational institutions.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Tada",
          "addressRegion": "Andhra Pradesh",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "13.6167",
          "longitude": "80.0333"
        }
      },
      {
        "@type": "EducationalOrganization",
        "@id": "https://cabschennai.in/sri-city#kreauniversity",
        "name": "Krea University",
        "description": "World-class university in Sri City offering undergraduate and postgraduate programs in liberal arts, sciences, business, and public policy.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Sri City",
          "addressLocality": "Tada",
          "addressRegion": "Andhra Pradesh",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/sri-city#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Sri City", "item": "https://cabschennai.in/sri-city" }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/sri-city#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How far is Sri City from Chennai Airport?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sri City is approximately 90-100 km from Chennai International Airport (MAA). The journey takes about 2.5-3 hours depending on traffic conditions via NH16."
            }
          },
          {
            "@type": "Question",
            "name": "What is the cab fare from Chennai Airport to Krea University?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Sedan one-way fare is ₹3,000-3,300 and SUV one-way fare is ₹5,500-5,800. Round trip: Sedan ₹4,500, SUV ₹6,600. Toll charges are additional."
            }
          },
          {
            "@type": "Question",
            "name": "Do you offer student discounts for Krea University trips?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we offer discounted rates for Krea University students and can accommodate academic schedules, semester breaks, and group bookings."
            }
          },
          {
            "@type": "Question",
            "name": "Is 24/7 cab service available for Sri City airport transfers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, our service is available round-the-clock including early morning and late night pickups from Chennai Airport for Sri City travelers."
            }
          },
          {
            "@type": "Question",
            "name": "What route is taken from Chennai Airport to Sri City?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The journey follows NH16 (National Highway 16) via Chennai Outer Ring Road, passing through Ponneri, Minjur, and Gummidipoondi before reaching Tada where Sri City is located."
            }
          }
        ]
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/sri-city#service",
        "name": "Chennai Airport to Sri City Transfer",
        "description": "Direct cab service from Chennai International Airport to Sri City Industrial Park and Krea University",
        "provider": { "@id": "https://cabschennai.in/sri-city#organization" },
        "areaServed": ["Chennai Airport", "Sri City", "Tada", "Krea University"],
        "offers": {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "3000",
            "priceCurrency": "INR",
            "minPrice": "3000",
            "maxPrice": "6600"
          }
        }
      },
    ]
  };

  const faqs = [
    {
      question: "How far is Sri City from Chennai Airport?",
      answer: "Sri City is approximately 90-100 km from Chennai International Airport (MAA). The journey takes about 2.5-3 hours depending on traffic conditions via NH16."
    },
    {
      question: "What is the cab fare from Chennai Airport to Krea University?",
      answer: "Sedan one-way fare is ₹3,000-3,300 and SUV one-way fare is ₹5,500-5,800. Round trip fares: Sedan ₹4,500, SUV ₹6,600. Toll charges (approximately ₹150-200) are additional."
    },
    {
      question: "Do you offer student discounts for Krea University trips?",
      answer: "Yes, we offer discounted rates for Krea University students and can accommodate academic schedules, semester breaks, and group bookings. Contact us for special student packages."
    },
    {
      question: "Is 24/7 cab service available for Sri City airport transfers?",
      answer: "Yes, our service is available round-the-clock including early morning and late night pickups from Chennai Airport for Sri City travelers. We track flight timings for punctual service."
    },
    {
      question: "What route is taken from Chennai Airport to Sri City?",
      answer: "The journey follows NH16 (National Highway 16) via Chennai Outer Ring Road, passing through Ponneri, Minjur, and Gummidipoondi before reaching Tada where Sri City is located. It's a well-maintained four-lane highway."
    }
  ];

  return (
    <>
      <SEOHead path="/sri-city" noIndex />
      <Helmet>
        <title>Chennai to Sri City Cab Service | Krea University Taxi | Tada Drop Taxi</title>
        <meta name="description" content="Affordable Chennai to Sri City cab service. Direct taxi from Chennai Airport to Sri City, Krea University, Tada. One-way from ₹3000, Round trip ₹4500. Book 24/7." />
        <meta name="keywords" content="Chennai to Sri City cab, Chennai Airport to Sri City taxi, Krea University cab service, Tada taxi Chennai, Sri City drop taxi, Chennai to Andhra Pradesh cab" />
        
        <meta property="og:title" content="Chennai to Sri City Cab Service | Krea University Taxi" />
        <meta property="og:description" content="Affordable Chennai to Sri City cab service. Direct taxi from Chennai Airport to Sri City, Krea University, Tada." />
        <meta property="og:url" content="https://cabschennai.in/sri-city" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Chennai to Sri City Cab Service" />
        <meta name="twitter:description" content="Direct taxi from Chennai Airport to Sri City, Krea University, Tada. One-way from ₹3000." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        <PageStickyNav 
          breadcrumbs={[{ label: "Sri City" }]}
          shareUrl="https://cabschennai.in/sri-city"
          shareTitle="Chennai to Sri City Cab Service | Krea University Taxi"
          shareDescription="Direct taxi from Chennai Airport to Sri City, Krea University, Tada. One-way from ₹3000. Book 24/7."
        />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
          <div className="container px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Chennai to <span className="text-primary">Sri City</span> Cab Service
            </h1>
            <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto" style={{ textAlign: 'justify' }}>
              City Cab Outstation provides reliable, comfortable, and affordable cab service from Chennai to Sri City (Tada, Andhra Pradesh). Whether you're traveling to Sri City Industrial Park, Krea University, or residential areas, we ensure safe and timely transportation 24/7.
            </p>
          </div>
        </section>

        {/* Main Content */}
        <section className="container px-4 py-12">
          {/* About Sri City */}
          <Card className="mb-8" id="about-sri-city">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-6 w-6 text-primary" />
                About Sri City, Tada - Andhra Pradesh
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Sri City is a rapidly growing integrated business city located at Tada in the Tirupati district of Andhra Pradesh, near the Tamil Nadu border. Strategically positioned approximately 90-100 kilometers from Chennai International Airport, Sri City has emerged as a major industrial and educational hub in South India. The city spans over 7,200 acres and hosts more than 180 manufacturing companies across diverse sectors including automotive, electronics, pharmaceuticals, food processing, textiles, and consumer goods.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Sri City is home to several prestigious educational institutions, most notably Krea University, which offers world-class undergraduate and postgraduate programs in liberal arts, sciences, business, and public policy. The township features modern residential complexes, commercial establishments, healthcare facilities, and recreational amenities, making it a self-sustained city. Major companies with operations in Sri City include Isuzu Motors, Colgate-Palmolive, Pepsi, Cadbury, Alstom, and many other multinational corporations. The city's excellent connectivity to Chennai, Tirupati, and other major cities through well-maintained highways makes it an attractive destination for business and education.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                For students, professionals, and business travelers, Sri City represents an important destination that requires reliable transportation services. City Cab Outstation specializes in providing seamless connectivity between Chennai (including the airport) and Sri City, catering to the needs of corporate employees, students, faculty members, and visitors to the industrial park.
              </p>
            </CardContent>
          </Card>

          {/* How to Reach Sri City from Chennai Airport */}
          <Card className="mb-8" id="how-to-reach">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                How to Reach Sri City / Krea University from Chennai Airport?
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="bg-primary/10 p-4 rounded-lg mb-4">
                <h3 className="font-semibold text-lg mb-2">Quick Facts:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Distance:</strong> Approximately 90-100 km from Chennai Airport</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Travel Time:</strong> 02:30-03:00 hours (depending on traffic)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Car className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Best Route:</strong> Via Chennai Bypass Road / Grand Northern Trunk Road (NH16)</span>
                  </li>
                </ul>
              </div>

              <h3 className="font-semibold text-lg text-primary">Route Description:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                The journey from Chennai International Airport to Sri City is straightforward and well-connected via NH16 (National Highway 16), formerly known as Grand Northern Trunk Road. Upon exiting Chennai Airport, you take the airport approach road and connect to the Chennai Outer Ring Road. From there, you head north towards Ponneri, following the NH16 highway. The route passes through areas like Minjur and Gummidipoondi before reaching Tada, where Sri City is located. The highway is a four-lane divided carriageway in excellent condition, ensuring a smooth and comfortable drive.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                For travelers heading specifically to Krea University, the campus is located within the Sri City township. After entering Sri City from the main entrance on NH16, you follow the internal roads to reach the university campus. The entire route is well-signposted with clear directions to Sri City and its various zones. Most of the journey is on well-maintained national highway, making it suitable for comfortable sedan and SUV travel at any time of day or night.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">Transportation Options:</h3>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                While there are limited public transportation options available from Chennai Airport to Sri City, the most convenient and reliable method is to book a private cab service. City Cab Outstation offers dedicated airport-to-Sri-City transfer services with professional drivers who are familiar with the route and Sri City campus locations. Unlike buses or trains, which may require multiple transfers and significantly longer travel time, a direct cab service provides door-to-door convenience, especially valuable for students with luggage, business travelers with tight schedules, or families visiting the area.
              </p>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Our cab service is particularly beneficial for Krea University students and parents during admission season, semester breaks, and academic year beginnings. We offer flexible pickup and drop-off options, can accommodate excess baggage, and provide comfortable seating for long journeys. For corporate employees working in Sri City's industrial parks, we offer both one-way and round-trip options, as well as daily commute packages for regular travelers.
              </p>

              <h3 className="font-semibold text-lg text-primary mt-4">Why Choose City Cab Outstation?</h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Car className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Route Expertise:</strong> Our drivers are thoroughly familiar with the Chennai-Sri City route, alternative paths during heavy traffic, and exact locations within Sri City including all company zones and Krea University campus gates.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>24/7 Availability:</strong> We understand that flights arrive at all hours. Our service is available round-the-clock, including early morning and late night pickups from the airport.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Car className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Comfortable Fleet:</strong> Choose from sedans for solo travelers or small groups, SUVs for families with luggage, or spacious vehicles for student groups.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <Building2 className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Corporate Packages:</strong> Special rates for corporate clients, industrial park employees, and regular commuters between Chennai and Sri City.</span>
                </li>
                <li className="flex items-start gap-2" style={{ textAlign: 'justify' }}>
                  <GraduationCap className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span><strong>Student-Friendly Service:</strong> We offer discounted rates for Krea University students and can accommodate academic schedules, semester breaks, and group bookings.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card className="mb-8" id="pricing">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Chennai to Sri City Cab Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan (One-Way)</h3>
                  <p className="text-2xl font-bold mb-2">₹3,000 - ₹3,300</p>
                  <p className="text-sm text-muted-foreground">Swift Dzire, Etios, Aura</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV (One-Way)</h3>
                  <p className="text-2xl font-bold mb-2">₹5,500 - ₹5,800</p>
                  <p className="text-sm text-muted-foreground">Innova, Ertiga, XUV</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan (Round Trip)</h3>
                  <p className="text-2xl font-bold mb-2">₹4,500</p>
                  <p className="text-sm text-muted-foreground">Same day return</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV (Round Trip)</h3>
                  <p className="text-2xl font-bold mb-2">₹6,600</p>
                  <p className="text-sm text-muted-foreground">Same day return</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground" style={{ textAlign: 'justify' }}>
                <strong>Note:</strong> Toll charges (approximately ₹100-150) are additional. Night surcharge may apply for bookings between 10 PM and 6 AM. Prices may vary during peak seasons or festive periods.
              </p>
            </CardContent>
          </Card>

          {/* Popular Pickup Points */}
          <Card className="mb-8" id="pickup-points">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle>Popular Pickup & Drop Points</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Chennai Pickup Points:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Chennai International Airport (Domestic & International Terminals)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Chennai Central MGR Railway Station</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Tambaram Railway Station</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>All areas in Chennai city</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-3 text-primary">Sri City Drop Points:</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Krea University Campus</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Sri City Industrial Park (all zones)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Sri City Residential Areas</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                      <span>Tada Town</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mb-8" id="sri-city-faq">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle>Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center space-y-6 py-8">
            <h2 className="text-2xl md:text-3xl font-bold">
              Book Your Chennai to Sri City Cab Now
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto" style={{ textAlign: 'justify' }}>
              Experience hassle-free travel from Chennai Airport to Sri City, Krea University, or anywhere in Tada. Available 24/7 with instant booking confirmation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Phone className="mr-2 h-5 w-5" />
                Call: +91 84282 97982
              </Button>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Booking
              </Button>
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default SriCity;
