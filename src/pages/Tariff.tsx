import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import SocialShare from "@/components/SocialShare";
import TimestampBadge from "@/components/TimestampBadge";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { Phone, MessageCircle, Car, MapPin, Clock, IndianRupee, Home } from "lucide-react";

const Tariff = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/tariff#webpage",
        "url": "https://cabschennai.in/tariff",
        "name": "Chennai Outstation Cab Tariff 2025 | One Way & Round Trip Taxi Rates",
        "description": "City Cab Outstation Chennai tariff for one-way drop, round trip, airport transfer, local packages, tour & pilgrim services.",
        "isPartOf": { "@id": "https://cabschennai.in/tariff#website" },
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18"
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/tariff#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/tariff#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/tariff#organization",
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
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/tariff#taxiservice",
        "name": "City Cab Outstation Chennai",
        "description": "Affordable outstation cab tariff from Chennai - One way drop, Round trip, Airport transfer, Local packages",
        "provider": { "@id": "https://cabschennai.in/tariff#organization" },
        "areaServed": ["Chennai", "Tamil Nadu", "South India"]
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#airport-transfer",
        "name": "Airport/Railway Transfer Service",
        "description": "Pick-up and drop service to Chennai Airport and major railway stations",
        "provider": { "@id": "https://cabschennai.in/tariff#organization" },
        "offers": {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "600",
            "priceCurrency": "INR",
            "minPrice": "600",
            "maxPrice": "2500"
          }
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#local-chennai",
        "name": "Local Chennai Package",
        "description": "8 hours / 80 km local Chennai cab package for city travel",
        "provider": { "@id": "https://cabschennai.in/tariff#organization" },
        "offers": {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "price": "2200",
            "priceCurrency": "INR",
            "minPrice": "2200",
            "maxPrice": "3800"
          }
        }
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#outstation-oneway",
        "name": "Outstation One-Way Drop",
        "description": "One-way drop taxi service from Chennai to outstation destinations",
        "provider": { "@id": "https://cabschennai.in/tariff#organization" },
        "offers": {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "UnitPriceSpecification",
            "price": "14",
            "priceCurrency": "INR",
            "unitText": "per kilometer"
          }
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/tariff#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Tariff", "item": "https://cabschennai.in/tariff" }
        ]
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/tariff#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is the per km rate for outstation one-way drop from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our outstation one-way drop rates are: Sedan ₹14-15/km, Premium Sedan ₹15/km, SUV/MUV/Innova ₹20-21/km. Minimum 140 km billing applies."
            }
          },
          {
            "@type": "Question",
            "name": "What is included in the Local Chennai 8-hour package?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The Local Chennai package includes 8 hours and 80 km of travel within Chennai. Sedan costs ₹2,200-2,500 and SUV/MUV costs ₹3,200-3,800. Extra km and hours charged separately."
            }
          },
          {
            "@type": "Question",
            "name": "Are toll charges included in the cab fare?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, toll charges, parking fees, interstate permit charges, and hill station entry fees are additional and charged as per actuals during the journey."
            }
          },
          {
            "@type": "Question",
            "name": "What is the driver bata (allowance) for outstation trips?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Driver bata is charged at ₹400-500 per day for outstation trips. If travelling 500km in the same day, a flat ₹600 applies."
            }
          },
          {
            "@type": "Question",
            "name": "What payment methods do you accept?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We accept cash, UPI, credit/debit/international/AMEX cards, and all major digital wallets. A 3.5% payment gateway charge applies for card payments."
            }
          }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/tariff#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/og-image.jpg",
        "url": "https://cabschennai.in",
        "telephone": "+91-8428297982",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      }
    ]
  };

  const faqs = [
    {
      question: "What is the per km rate for outstation one-way drop from Chennai?",
      answer: "Our outstation one-way drop rates are: Sedan ₹14-15/km, Premium Sedan ₹15/km, SUV/MUV/Innova ₹20-21/km. Minimum 140 km billing applies to cover return fuel costs."
    },
    {
      question: "What is included in the Local Chennai 8-hour package?",
      answer: "The Local Chennai package includes 8 hours and 80 km of travel within Chennai. Sedan costs ₹2,200-2,500 and SUV/MUV costs ₹3,200-3,800. Extra km and hours are charged separately."
    },
    {
      question: "Are toll charges included in the cab fare?",
      answer: "No, toll charges, parking fees, interstate permit charges, and hill station entry fees are additional and charged as per actuals during the journey."
    },
    {
      question: "What is the driver bata (allowance) for outstation trips?",
      answer: "Driver bata is charged at ₹400-500 per day for outstation trips. If travelling 500km in the same day, a flat ₹600 applies."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept cash, UPI, credit/debit/international/AMEX cards, and all major digital wallets. A 3.5% payment gateway charge applies for card payments."
    }
  ];

  return (
    <>
      <Helmet>
        <title>Chennai Outstation Cab Tariff 2025 | One Way & Round Trip Taxi Rates</title>
        <meta name="description" content="City Cab Outstation Chennai tariff for one-way drop, round trip, airport transfer, local packages, tour & pilgrim services. Affordable rates starting ₹13/km." />
        <meta name="keywords" content="Chennai one way cab tariff, outstation taxi rates Chennai, Chennai to outstation cab price, affordable drop taxi Chennai, Chennai airport taxi fare, round trip cab tariff" />
        <link rel="canonical" href="https://cabschennai.in/tariff" />
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <SEOHead path="/tariff" />
      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Timestamp Badge */}
        <div className="container px-4 pt-20 pb-2 flex justify-center">
          <TimestampBadge />
        </div>

        {/* Breadcrumb */}
        <div className="container px-4 pt-2 pb-4">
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
                <BreadcrumbPage>Tariff</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
          <div className="container px-4">
            <Link to="/">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                City Cab Outstation <span className="text-primary">Tariff</span>
              </h1>
            </Link>
            <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto text-justify">
              Welcome to City Cab Outstation Chennai's comprehensive tariff page. We offer transparent, competitive pricing for all types of cab services including airport transfers, local Chennai packages, outstation one-way drops, round trip services, tour packages, and pilgrim packages. Our rates are designed to provide maximum value while maintaining premium service quality.
            </p>
          </div>
        </section>

        {/* Social Share */}
        <div className="container px-4">
          <SocialShare 
            url="https://cabschennai.in/tariff"
            title="Chennai Outstation Cab Tariff 2025 | City Cabs Chennai"
            description="Check our transparent pricing for airport transfers, local packages, outstation one-way & round trips. Starting ₹13/km."
          />
        </div>

        {/* Main Content */}
        <section className="container px-4 py-12">
          {/* Airport / Railway Transfer */}
          <Card className="mb-8" id="airport-transfer">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Airport / Railway Station Transfer
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹600 - ₹1,200</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Premium Sedan</h3>
                  <p className="text-2xl font-bold">₹1,300 - ₹1,500</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV/Crysta</h3>
                  <p className="text-2xl font-bold">₹1,200 - ₹2,500</p>
                </div>
              </div>
              <p className="text-muted-foreground" style={{ textAlign: 'justify' }}>
                Our airport and railway station transfer services are specifically designed for travelers who need urgent, on-time pick-ups and drops. We monitor flight and train schedules to ensure punctual service. This tariff includes pick-up from any location in Chennai to Chennai Airport (MAA) or major railway stations like Chennai Central, Chennai Egmore, and Tambaram. The service is ideal for business travelers, families, and individuals who value time and reliability. Our professional drivers ensure safe handling of luggage and provide meet-and-greet services at airports.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Business travelers, families with luggage, tourists arriving in Chennai, and anyone needing reliable point-to-point airport or railway station transfers.
              </p>
            </CardContent>
          </Card>

          {/* Local Chennai */}
          <Card className="mb-8" id="local-chennai">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2 text-center md:text-left">
                <Clock className="h-6 w-6 text-primary" />
                Local Chennai (8 Hours / 80 Km)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹2,200 - ₹2,500</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV</h3>
                  <p className="text-2xl font-bold">₹3,200 - ₹3,800</p>
                </div>
              </div>
              <p className="text-muted-foreground text-justify">
                The local Chennai package is perfect for a full day of city use spanning 8 hours and covering up to 80 kilometers. This package is ideal for attending multiple business meetings across the city, running errands at various locations, shopping trips to different malls and markets, or comprehensive Chennai city sightseeing covering temples, beaches, museums, and historical monuments. The driver will be at your disposal for the entire duration, allowing you to plan your itinerary flexibly. Multiple stops are included within the package limits, and our experienced drivers can also suggest popular local attractions if you're new to Chennai.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Business professionals with multiple meetings, families on shopping trips, tourists exploring Chennai, corporate delegates, and anyone needing flexible city transportation for a full day.
              </p>
            </CardContent>
          </Card>

          {/* Outstation One-Way */}
          <Card className="mb-8" id="outstation-oneway">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation One-Way Drop
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹14 - ₹15/km</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Premium Sedan</h3>
                  <p className="text-2xl font-bold">₹15/km</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV/Innova</h3>
                  <p className="text-2xl font-bold">₹20 - ₹21/km</p>
                </div>
              </div>
              <p className="text-muted-foreground text-justify">
                Our outstation one-way drop service is the most economical option for intercity travel when you don't need a return journey. Pay only for the distance you travel from Chennai to your destination city without any mandatory return charges. This service is best suited for one-way relocations, single-direction business trips, students traveling to educational institutions, or tourists continuing their journey to another city. The fare is calculated per kilometer with minimum kilometer charges based on the specific route. Driver bata (daily allowance), toll charges, state permit fees, and parking charges are additional and will be calculated based on actual expenses incurred during the journey.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Solo travelers, small families, students relocating, professionals on one-way business trips, and budget-conscious travelers who need point-to-point intercity drop service.
              </p>
            </CardContent>
          </Card>

          {/* Outstation Round Trip */}
          <Card className="mb-8" id="outstation-roundtrip">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation Round Trip
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-2 gap-6 mb-4">
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">Sedan</h3>
                  <p className="text-2xl font-bold">₹13/km</p>
                </div>
                <div className="border rounded-lg p-4 bg-card">
                  <h3 className="font-semibold text-primary mb-2">SUV/MUV</h3>
                  <p className="text-2xl font-bold">₹17/km</p>
                </div>
              </div>
              <p className="text-muted-foreground mb-2 text-justify">
                <strong>Minimum: 250 km per day</strong>
              </p>
              <p className="text-muted-foreground text-justify">
                The outstation round trip service is perfect for families and business travelers who want to use the same cab for both onward and return journeys. This package offers better value compared to one-way trips when you need return transportation. Ideal for 2-day or 3-day family vacation trips, weekend getaways, business visits with return on the same day or next day, and multi-city tours covering several destinations before returning to Chennai. The same driver stays with you throughout the trip, providing consistency and building familiarity. The minimum billing is 250 kilometers per day, which typically covers most round trip scenarios. Driver bata (overnight stay and food allowance) is included for multi-day trips. Additional charges apply for toll, parking, and interstate permits.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Families planning weekend trips, business travelers with return journeys, groups visiting multiple cities, tourists on 2-3 day tours, and anyone preferring the same cab and driver for round trip convenience.
              </p>
            </CardContent>
          </Card>

          {/* Tour Packages */}
          <Card className="mb-8" id="tour-packages">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Tour Packages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                We offer specialized tour packages to popular tourist destinations around Chennai and Tamil Nadu. Our tour packages are designed to cover the most scenic and culturally rich locations, providing you with a comprehensive travel experience. Popular destinations include:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Mahabalipuram:</strong> Ancient rock-cut temples and beach</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Pondicherry:</strong> French colonial architecture and beaches</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Vellore:</strong> Vellore Fort and Golden Temple</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Kanchipuram:</strong> City of thousand temples</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Yelagiri:</strong> Hill station and trekking</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Kodaikanal:</strong> Princess of Hill Stations</span>
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground text-justify">
                Tour packages can be customized based on your preferences and can be charged either on a per-kilometer basis or as a fixed package rate depending on the itinerary. These packages are perfect for family outings, group tours, school or college educational trips, and photography enthusiasts. Our drivers are familiar with the routes and can guide you to the best viewpoints, local eateries, and hidden gems at each destination.
              </p>
              <p className="text-sm text-muted-foreground mt-2 italic">
                <strong>Who is this suitable for?</strong> Families seeking sightseeing experiences, groups of friends on adventure trips, photographers, history enthusiasts, and tourists wanting comprehensive guided tours.
              </p>
            </CardContent>
          </Card>

          {/* Pilgrim Packages */}
          <Card className="mb-8" id="pilgrim-packages">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Pilgrim Packages
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                City Cab Outstation offers dedicated pilgrim packages to major religious destinations across South India. We understand the spiritual significance of these journeys and ensure comfortable, respectful, and punctual service. Our pilgrim packages include visits to:
              </p>
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Tirupati:</strong> Lord Venkateswara Temple</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Rameswaram:</strong> Ramanathaswamy Temple</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Madurai:</strong> Meenakshi Amman Temple</span>
                  </li>
                </ul>
                <ul className="space-y-2">
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Velankanni:</strong> Basilica of Our Lady of Good Health</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Palani:</strong> Murugan Temple</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                    <span><strong>Kumbakonam:</strong> Temple town</span>
                  </li>
                </ul>
              </div>
              <p className="text-muted-foreground mb-4 text-justify">
                Our pilgrim packages are designed keeping in mind the needs of devotees, including early morning departures for temple visits, waiting time at temples, and accommodation of multiple family members or groups. We offer spacious vehicles suitable for elderly passengers and ensure respectful, patient service throughout the journey. Packages can be customized for single-day, two-day, or multi-day pilgrim tours covering multiple temples.
              </p>
              <div className="bg-primary/10 p-4 rounded-lg">
                <p className="text-center font-semibold text-primary mb-2">
                  For exact fare and customized pilgrim packages:
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                    <Phone className="mr-2 h-4 w-4" />
                    Call +91 84282 97982
                  </Button>
                  <Button className="bg-green-600 hover:bg-green-700">
                    <MessageCircle className="mr-2 h-4 w-4" />
                    WhatsApp Now
                  </Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-4 italic">
                <strong>Who is this suitable for?</strong> Devotees visiting temples, elderly pilgrims needing comfortable transport, families on spiritual journeys, and groups organizing religious tours.
              </p>
            </CardContent>
          </Card>

          {/* Important Notes */}
          <Card className="mb-8 border-primary/30" id="terms-conditions">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardTitle className="text-primary text-center md:text-left">Important Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>All fares mentioned are base rates. Additional charges apply for toll gates, parking fees, interstate permit charges, and hill station entry fees wherever applicable.</span>
                </li>
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Driver bata (daily allowance) is charged at ₹400-500 per day for outstation trips. If travelled 500km in same day ₹600 flat.</span>
                </li>
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>For one-way trips, minimum 140 kilometer charges may apply based on the destination to cover return fuel costs.</span>
                </li>
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>GST (Goods and Services Tax) is applicable as per government regulations and will be added to the final billing amount.</span>
                </li>
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Night surcharge (10-20%) may apply for bookings between 10 PM to 6 AM depending on the service type.</span>
                </li>
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>We accept multiple payment methods including cash, UPI, credit/debit/international/AMEX cards, and all major digital wallets for your convenience. Payment gateway charges 3.5% applicable for card payments.</span>
                </li>
                <li className="flex items-start gap-2 text-justify">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>For accurate quotations tailored to your specific requirements, please contact our customer service team with your journey details.</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* FAQ Section */}
          <Card className="mb-8" id="tariff-faq">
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
              Ready to Book Your Cab?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-justify">
              Get in touch with us for personalized quotes and immediate booking confirmation. Our customer service team is available 24/7 to assist you with all your transportation needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                <Phone className="mr-2 h-5 w-5" />
                Call Now: +91 84282 97982
              </Button>
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </Button>
            </div>
            <div className="flex gap-4 justify-center mt-6">
              <Link to="/#home" className="text-primary hover:underline font-medium">
                Book Online →
              </Link>
              <Link to="/contact" className="text-primary hover:underline font-medium">
                Contact Us →
              </Link>
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="h-64 bg-card"></div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Tariff;
