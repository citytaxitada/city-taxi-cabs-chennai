import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import PageStickyNav from "@/components/PageStickyNav";
import SocialShare from "@/components/SocialShare";
import SEOHead from "@/components/SEOHead";
import { buildFleetItemList } from "@/data/fleetSchemas";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Phone,
  MessageCircle,
  Car,
  MapPin,
  Clock,
  IndianRupee,
  Users,
  Briefcase,
  Info,
  CheckCircle,
} from "lucide-react";

// Pricing data for tables
const airportTransferSlabs = [
  { distance: "0-10 km", sedan: "₹700", suv: "₹1,500", maxiCab: "₹3,500" },
  { distance: "0-15 km", sedan: "₹800", suv: "₹1,500", maxiCab: "₹3,500" },
  { distance: "0-20 km", sedan: "₹1,000", suv: "₹1,700", maxiCab: "₹3,500" },
  { distance: "0-25 km", sedan: "₹1,200", suv: "₹1,700", maxiCab: "₹3,500" },
  { distance: "0-30 km", sedan: "₹1,300", suv: "₹1,700", maxiCab: "₹3,500" },
  { distance: "0-35 km", sedan: "₹1,500", suv: "₹1,800", maxiCab: "₹3,500" },
  { distance: "0-40 km", sedan: "₹1,500", suv: "₹1,900", maxiCab: "₹4,000" },
  { distance: "0-45 km", sedan: "₹1,600", suv: "₹2,100", maxiCab: "₹4,500" },
  { distance: "0-50 km", sedan: "₹1,700", suv: "₹2,300", maxiCab: "₹5,000" },
  { distance: "0-55 km", sedan: "₹1,800", suv: "₹2,500", maxiCab: "₹5,200" },
  { distance: "0-60 km", sedan: "₹1,900", suv: "₹2,900", maxiCab: "₹5,500" },
  { distance: "0-75-120 km", sedan: "₹2,300", suv: "₹5,100", maxiCab: "₹7,700" },
];

const outstationOnewayPricing = [
  {
    vehicle: "Sedan (Swift Dzire, Aura, Verna)",
    baseKm: "130 km",
    basePrice: "₹2,450",
    extraKm: "₹15/km",
    driverBata: "₹500/day",
    pax: "4",
    formula: "130×15 + 500",
  },
  {
    vehicle: "SUV (Innova, Crysta, Hycross)",
    baseKm: "130 km",
    basePrice: "₹3,300",
    extraKm: "₹22/km",
    driverBata: "₹700/day",
    pax: "6/7",
    formula: "130×22 + 700",
  },
  {
    vehicle: "Maxi Cab (Tempo Traveller, Urbania)",
    baseKm: "250 km",
    basePrice: "₹6,000",
    extraKm: "₹24/km",
    driverBata: "₹1,000/day",
    pax: "12",
    formula: "250×24 + 1000",
  },
];

const outstationRoundtripPricing = [
  {
    vehicle: "Sedan (Swift Dzire, Aura, Verna)",
    baseKmDay: "250 km/day",
    basePrice: "₹3,500",
    extraKm: "₹14/km",
    driverBata: "₹500/day",
    pax: "4",
    formula: "250×14 + 500",
  },
  {
    vehicle: "SUV (Innova, Crysta, Hycross)",
    baseKmDay: "250 km/day",
    basePrice: "₹4,500",
    extraKm: "₹18/km",
    driverBata: "₹700/day",
    pax: "6/7",
    formula: "250×18 + 700",
  },
  {
    vehicle: "Maxi Cab (Tempo Traveller, Urbania)",
    baseKmDay: "250 km/day",
    basePrice: "₹6,000",
    extraKm: "₹24/km",
    driverBata: "₹1,000/day",
    pax: "12",
    formula: "250×24 + 1000",
  },
];

const localPackagePricing = [
  { package: "4 Hours 40KM", sedan: "₹1,300", suv: "₹2,000", maxiCab: "₹3,500" },
  { package: "5 Hours 50KM", sedan: "₹1,550", suv: "₹2,700", maxiCab: "₹3,500" },
  { package: "6 Hours 60KM", sedan: "₹1,800", suv: "₹2,700", maxiCab: "₹4,000" },
  { package: "7 Hours 70KM", sedan: "₹2,050", suv: "₹3,400", maxiCab: "₹4,500" },
  { package: "8 Hours 80KM", sedan: "₹2,300", suv: "₹3,400", maxiCab: "₹5,000" },
  { package: "9 Hours 90KM", sedan: "₹2,550", suv: "₹3,800", maxiCab: "₹5,500" },
  { package: "10 Hours 100KM", sedan: "₹2,800", suv: "₹3,800", maxiCab: "₹6,000" },
  { package: "11 Hours 110KM", sedan: "₹3,050", suv: "₹4,150", maxiCab: "₹6,500" },
  { package: "12 Hours 120KM", sedan: "₹3,300", suv: "₹4,700", maxiCab: "₹6,000" },
];

const popularRoutesPricing = [
  { route: "Chennai to Pondicherry", distance: "150 km", sedan: "₹3,000+", suv: "₹4,500+", maxiCab: "₹11,600+" },
  { route: "Chennai to Tirupati", distance: "135 km", sedan: "₹3,500+", suv: "₹6,700+", maxiCab: "₹15,700+" },
  { route: "Chennai to Bangalore", distance: "350 km", sedan: "₹6,500+", suv: "₹8,600+", maxiCab: "₹21,500+" },
  { route: "Chennai to Vellore", distance: "140 km", sedan: "₹2,600+", suv: "₹4,000+", maxiCab: "₹10,500+" },
  {
    route: "Chennai to Sri City, Krea University",
    distance: "90 km",
    sedan: "₹3,000+",
    suv: "₹5,500+",
    maxiCab: "₹12,500+",
  },
  { route: "Chennai to Madurai", distance: "460 km", sedan: "₹8,500+", suv: "₹12,000+", maxiCab: "₹28,000+" },
  { route: "Chennai to Coimbatore", distance: "510 km", sedan: "₹9,000+", suv: "₹13,000+", maxiCab: "₹30,000+" },
  { route: "Chennai to Trichy", distance: "330 km", sedan: "₹5,600+", suv: "₹8,000+", maxiCab: "₹18,500+" },
  { route: "Chennai to Nellore", distance: "180 km", sedan: "₹4,000+", suv: "₹6,500+", maxiCab: "₹15,700+" },
  { route: "Chennai to Kanchipuram", distance: "75 km", sedan: "₹1,800+", suv: "₹2,800+", maxiCab: "₹7,600+" },
  { route: "Chennai to Mahabalipuram", distance: "60 km", sedan: "₹1,500+", suv: "₹2,400+", maxiCab: "₹6,500+" },
  { route: "Chennai to Salem", distance: "340 km", sedan: "₹5,800+", suv: "₹8,200+", maxiCab: "₹19,000+" },
  { route: "Chennai to Ooty", distance: "560 km", sedan: "₹9,500+", suv: "₹13,500+", maxiCab: "₹32,000+" },
  { route: "Chennai to Kodaikanal", distance: "470 km", sedan: "₹8,200+", suv: "₹11,800+", maxiCab: "₹27,500+" },
  { route: "Chennai to Rameswaram", distance: "580 km", sedan: "₹10,000+", suv: "₹14,500+", maxiCab: "₹33,000+" },
  { route: "Chennai to Yercaud", distance: "360 km", sedan: "₹6,200+", suv: "₹9,000+", maxiCab: "₹20,000+" },
];

const Tariff = () => {
  // Expanded FAQs for Google Q&A and Voice Search (AEO)
  const faqs = [
    {
      question: "What is the per km rate for outstation one-way drop from Chennai?",
      answer:
        "Our outstation one-way drop rates are: Sedan ₹15/km (min 130 km = ₹2,450), SUV ₹22/km (min 130 km = ₹3,300), Maxi Cab ₹24/km (min 250 km = ₹6,000). Driver bata ₹500/day for Sedan, ₹700/day for SUV is included.",
    },
    {
      question: "How much does a cab from Chennai Airport to city cost?",
      answer:
        "Chennai Airport sedan transfer starts at ₹800 (0-15 km) and goes up to ₹1,900 (0-60 km). SUV ranges ₹1,500-₹2,900 for the same distances. Night surcharge (10%) applies between 10 PM - 6 AM.",
    },
    {
      question: "What is included in the Local Chennai 8-hour package?",
      answer:
        "Half Day: 6 hours / 60 km at ₹1,800 (Sedan/SUV). Full Day: 12 hours / 120 km at ₹3,300. Extra hours ₹150/hr, extra km ₹15-22/km. Toll, parking, and driver bata are included.",
    },
    {
      question: "Are toll charges included in the cab fare?",
      answer:
        "No, toll charges, parking fees, interstate permit charges (₹500-1,500), and hill station entry fees are additional and charged as per actuals during the journey.",
    },
    {
      question: "What is the driver bata (allowance) for outstation trips?",
      answer:
        "Driver bata is ₹500/day for Sedan, ₹700/day for SUV, and ₹1,000/day for Maxi Cab. For single-day trips exceeding 500 km, a flat ₹700 applies. This covers driver's food and night stay.",
    },
    {
      question: "What is the minimum fare for an outstation one-way trip?",
      answer:
        "Minimum billing: Sedan ₹2,450 (130 km), SUV ₹3,300 (130 km), Maxi Cab ₹6,000 (250 km). This covers return fuel costs for the driver's empty return journey.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept Cash, UPI (Google Pay, PhonePe, Paytm), Credit/Debit cards, International cards, AMEX, and digital wallets. A 3.5% payment gateway charge applies for card payments.",
    },
    {
      question: "Do you provide baby seats or child safety seats?",
      answer:
        "Yes! Child safety seats and infant carriers are available on request at no extra charge. Please mention your requirement while booking to ensure availability.",
    },
    {
      question: "What is the cancellation policy for cab bookings?",
      answer:
        "Free cancellation up to 6 hours before pickup. 25% charge for 3-6 hours, 50% within 3 hours. No-show is charged 100%. Modifications are free up to 24 hours before pickup.",
    },
    {
      question: "Can I book a round trip cab for multiple days?",
      answer:
        "Yes! Multi-day round trips are charged at ₹14/km (Sedan), ₹18/km (SUV), ₹24/km (Maxi Cab) with 250 km/day minimum. Driver bata ₹500-700/day is additional.",
    },
    {
      question: "What vehicles are available for outstation trips?",
      answer:
        "Sedan: Maruti Ciaz, Swift Dzire, Hyundai Aura, Xcent, Toyota Etios (4 pax, 3 bags). SUV: Toyota Innova, Crysta, Rumion, Mahindra Xylo, Maruti Ertiga (5 pax, 4 bags). Maxi Cab: Tempo Traveller (12-14 pax, 12 bags). All are AC, well-maintained vehicles.",
    },
    {
      question: "Is night surcharge applicable and how much?",
      answer:
        "Yes, 10-15% night surcharge applies for pickups between 10 PM - 6 AM. This is displayed upfront during booking. Airport transfers show exact fare including night surcharge.",
    },
    {
      question: "Do you provide AC cabs only or non-AC also?",
      answer:
        "All our cabs are fully air-conditioned. We do not operate non-AC vehicles. Climate-controlled comfort is guaranteed for all journeys, including summer travel.",
    },
    {
      question: "What is the fare from Chennai to Tirupati?",
      answer:
        "Chennai to Tirupati (135 km, 2.5 hrs): Sedan ₹3,500+, SUV ₹6,700+, Maxi Cab ₹15,700+. Toll ₹500-700, permit ₹500 extra. Same-day return and VIP darshan packages available.",
    },
    {
      question: "Do you provide Tempo Traveller or Maxi Cab for groups?",
      answer:
        "Yes! 12-seater and 14-seater Tempo Travellers available for groups, weddings, corporate events, and pilgrim tours. Rates: ₹24/km, ₹6,000 base (250 km minimum).",
    },
  ];

  // Comprehensive JSON-LD Schema for Rich Results
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/tariff#webpage",
        url: "https://cabschennai.in/tariff",
        name: "Chennai Cab Tariff 2026 | Outstation & Airport Taxi Rates | City Cabs",
        description:
          "Chennai outstation cab tariff: Sedan ₹15/km, SUV ₹22/km. Airport transfer from ₹800. Local package ₹1,800. Book 24/7 at +91 84282 97982.",
        isPartOf: { "@id": "https://cabschennai.in#website" },
        datePublished: "2024-01-15",
        dateModified: new Date().toISOString().split('T')[0],
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: [".price-summary", ".faq-answer", ".route-price"],
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in#website",
        url: "https://cabschennai.in",
        name: "City Cabs Chennai",
        publisher: { "@id": "https://cabschennai.in#organization" },
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in#organization",
        name: "City Cabs Chennai",
        url: "https://cabschennai.in",
        logo: {
          "@type": "ImageObject",
          url: "https://cabschennai.in/city-cabs-logo-512.png",
          width: "512",
          height: "512",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8428297982",
          contactType: "Customer Service",
          availableLanguage: ["English", "Tamil", "Hindi"],
        },
        sameAs: [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ],
      },
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/tariff#taxiservice",
        name: "City Cab Outstation Chennai",
        description:
          "Affordable outstation cab tariff from Chennai - One way drop, Round trip, Airport transfer, Local packages",
        provider: { "@id": "https://cabschennai.in#organization" },
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 13.0827,
            longitude: 80.2707,
          },
          geoRadius: "600",
        },
        serviceType: "Outstation Cab Service",
      },
      // Vehicle-class Service entries (replaced legacy Product schema — Google was
      // flagging "Improve item appearance" with offerCount/aggregateRating/author/review
      // because Product expects those fields and a taxi ride is not a Product).
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#sedan",
        name: "Sedan Outstation Cab - Chennai",
        description: "Comfortable sedan cab (Maruti Ciaz, Swift Dzire, Hyundai Aura, Xcent, Toyota Etios) for 4 passengers with 3 bags capacity",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "14",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "14",
            priceCurrency: "INR",
            unitText: "per kilometer",
            referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "KMT" },
          },
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#suv",
        name: "SUV Outstation Cab - Chennai",
        description: "Spacious SUV cab (Toyota Innova, Crysta, Rumion, Mahindra Xylo, Maruti Ertiga) for 5 passengers with 4 bags capacity",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "17",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "17",
            priceCurrency: "INR",
            unitText: "per kilometer",
            referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "KMT" },
          },
          availability: "https://schema.org/InStock",
        },
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#tempo",
        name: "Tempo Traveller / Maxi Cab - Chennai",
        description: "12-14 seater Tempo Traveller for group travel, weddings, and corporate events",
        provider: { "@id": "https://cabschennai.in/#organization" },
        serviceType: "Taxi Service",
        areaServed: { "@type": "State", "name": "Tamil Nadu" },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: "20",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: "20",
            priceCurrency: "INR",
            unitText: "per kilometer",
            referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: "KMT" },
          },
          availability: "https://schema.org/InStock",
        },
      },
      // Service offerings
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#airport-transfer",
        name: "Chennai Airport Transfer Service",
        description: "Pick-up and drop service to Chennai Airport (MAA) and major railway stations. Starting ₹600.",
        provider: { "@id": "https://cabschennai.in#organization" },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "600",
            priceCurrency: "INR",
            minPrice: "600",
            maxPrice: "4300",
          },
        },
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/tariff#local-chennai",
        name: "Local Chennai Cab Package",
        description: "Half day (6 hrs / 60 km) and Full day (12 hrs / 120 km) packages for city travel",
        provider: { "@id": "https://cabschennai.in#organization" },
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "PriceSpecification",
            price: "1800",
            priceCurrency: "INR",
            minPrice: "1800",
            maxPrice: "3300",
          },
        },
      },
      // BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/tariff#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Tariff", item: "https://cabschennai.in/tariff" },
        ],
      },
      // FAQPage schema — merged into a single node (Google requires one FAQPage per URL)
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/tariff#faq",
        mainEntity: [
          ...faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
          {
            "@type": "Question",
            name: "How do I book a Chennai outstation cab?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Visit cabschennai.in or call +91 84282 97982, enter pickup, drop and travel date, choose Sedan, SUV or Maxi Cab, review the fare and confirm — you receive a WhatsApp confirmation with driver details within minutes.",
            },
          },
        ],
      },
      // ItemList for routes
      {
        "@type": "ItemList",
        name: "Chennai Outstation Cab Routes & Fares",
        numberOfItems: popularRoutesPricing.length,
        itemListElement: popularRoutesPricing.map((route, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TaxiReservation",
            name: route.route,
            description: `${route.route} - ${route.distance} - Sedan ${route.sedan}, SUV ${route.suv}`,
            pickupLocation: {
              "@type": "Place",
              name: "Chennai",
            },
            dropoffLocation: {
              "@type": "Place",
              name: route.route.replace("Chennai to ", ""),
            },
          },
        })),
      },
      // LocalBusiness
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/tariff#localbusiness",
        name: "City Cabs Chennai",
        image: "https://cabschennai.in/og-image.jpg",
        url: "https://cabschennai.in",
        telephone: "+91-8428297982",
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          postalCode: "600101",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 13.0827,
          longitude: 80.2707,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "00:00",
          closes: "23:59",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          bestRating: "5",
          worstRating: "1",
          ratingCount: "2450",
          reviewCount: "1850",
        },
        review: [
          { "@type": "Review", author: { "@type": "Person", name: "Murugan K" }, datePublished: "2025-11-20", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Transparent cab tariff with no hidden charges. Sedan rate of ₹15/km is the best in Chennai. The fare shown during booking was exactly what I paid." },
          { "@type": "Review", author: { "@type": "Person", name: "Divya Raghavan" }, datePublished: "2025-09-12", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Airport transfer pricing is very fair. Paid ₹800 for sedan from Chennai Airport to Velachery. No surge pricing even at midnight. Highly recommend." },
          { "@type": "Review", author: { "@type": "Person", name: "Peter Samuel" }, datePublished: "2025-08-08", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Local package at ₹1,800 for half day was great value. Used it for hospital visits and shopping. Driver was patient and helpful throughout." }
        ],
      },
    ],
  };

  const seo = {
    title: "Chennai Cab Tariff 2026 | ₹15/km Sedan, ₹22/km SUV · Fixed",
    description:
      "Live Chennai cab fare: outstation sedan ₹15/km, SUV ₹22/km, airport from ₹800, local 8hr ₹1,800. No surge, no hidden toll. Instant quote on WhatsApp 84282 97982.",
    keywords: "Chennai cab tariff 2026, outstation taxi rates, Chennai airport taxi price, cab fare Chennai, drop taxi rate Chennai, drop taxi service, one way cab booking fare, drop cab service from Chennai airport, pre-book taxi India",
  };

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        

        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/tariff" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />

        {/* Twitter - matches title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />

        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
        <script type="application/ld+json">{JSON.stringify(buildFleetItemList(undefined, "City Cabs Chennai — Full Fleet & Tariff"))}</script>
      </Helmet>

      <SEOHead path="/tariff" />
      <div className="min-h-screen bg-background">
        <Header />

        {/* Sticky Navigation Bar */}
        <PageStickyNav
          breadcrumbs={[{ label: "Tariff" }]}
          shareUrl="https://cabschennai.in/tariff"
          shareTitle={seo.title}
          shareDescription={seo.description}
        />

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
          <div className="container px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
              Chennai Cab <span className="text-primary">Tariff 2026</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-6 text-justify">
              Transparent, competitive pricing for outstation cabs, airport transfers, local packages, and group travel.
              No hidden charges.
            </p>

            {/* Quick Pricing Summary - GEO Optimized */}
            <div className="price-summary bg-background rounded-xl p-6 max-w-4xl mx-auto shadow-lg border">
              <h2 className="text-xl font-semibold text-center mb-4 text-primary">Quick Pricing Summary (Sedan)</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">₹800</p>
                  <p className="text-sm text-muted-foreground">Airport Transfer (min)</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">₹15/km</p>
                  <p className="text-sm text-muted-foreground">Outstation One-Way</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">₹14/km</p>
                  <p className="text-sm text-muted-foreground">Round Trip</p>
                </div>
                <div className="p-3 bg-primary/5 rounded-lg">
                  <p className="text-2xl font-bold text-primary">₹1,800</p>
                  <p className="text-sm text-muted-foreground">Local Half Day</p>
                </div>
              </div>
              <p className="text-xs text-center text-muted-foreground mt-4">
                <Clock className="inline h-3 w-3 mr-1" />
                Prices last updated: June 2026
              </p>
            </div>
          </div>
        </section>


        {/* Drop Taxi & International Pricing Content */}
        <section className="container px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Drop Taxi Service Rates & One Way Cab Booking Fares</h2>
            <div className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-justify">
              <p className="text-muted-foreground leading-relaxed text-justify">
                Looking for transparent <strong>drop taxi service rates</strong> from Chennai? Our tariff is designed for clarity — what you see is what you pay. Whether you need a <strong>one way cab booking</strong> from Chennai Airport to Pondicherry or a round-trip package to Tirupati, every fare component is listed above with no hidden surcharges. International travelers and NRIs arriving at MAA can <strong>pre-book their taxi from overseas</strong> at these exact rates, locked in at the time of reservation.
              </p>
              <p className="text-muted-foreground leading-relaxed text-justify">
                Our <strong>Chennai airport drop cab pricing</strong> starts from just ₹800 for destinations within 15 km — covering key areas like Meenambakkam, Pallavaram, and Chrompet. For outstation destinations, the one-way <strong>drop taxi service</strong> charges ₹15/km (sedan) with a 130 km minimum, which translates to significant savings compared to round-trip fares. Toll charges and a ₹500 daily driver allowance are the only additions, clearly disclosed before you confirm.
              </p>
              <p className="text-muted-foreground leading-relaxed text-justify">
                We accept Visa, Mastercard, UPI, Google Pay, and cash — ensuring seamless payment for visitors from the USA, UK, UAE, Australia, and Singapore. Corporate clients benefit from consolidated monthly invoicing. Every fare includes a clean, air-conditioned vehicle with a verified, English-speaking driver and complimentary flight tracking for airport pickups.
              </p>
            </div>
          </div>
        </section>

        {/* Social Share */}
        <div className="container px-4 pt-6">
          <SocialShare
            url="https://cabschennai.in/tariff"
            title="Chennai Cab Tariff 2026 | City Cabs Chennai"
            description="Sedan ₹15/km, SUV ₹22/km. Airport transfer from ₹800. Transparent pricing."
          />
        </div>

        {/* Main Content */}
        <section className="container px-4 py-8">
          {/* Airport / Railway Transfer Table */}
          <Card className="mb-8" id="airport-transfer">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Airport / Railway Station Transfer Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Fixed fare slabs for Chennai Airport (MAA), Chennai Central, Egmore, and Tambaram railway stations. No
                hidden charges.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Airport Transfer Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Distance
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Sedan (4 Seats)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        SUV (6/7 Seats)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Maxi Cab (12 Seats)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {airportTransferSlabs.map((slab, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{slab.distance}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.sedan}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.suv}</TableCell>
                        <TableCell className="text-primary font-semibold">{slab.maxiCab}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 p-4 bg-muted/50 rounded-lg space-y-2">
                <p className="text-sm flex items-start gap-2">
                  <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Note:</strong> 10% night surcharge applies for pickups between 10 PM - 6 AM. Meet & greet
                    service included at airport arrivals.
                  </span>
                </p>
                <p className="text-sm flex items-start gap-2">
                  <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    <strong>Extra:</strong> Toll, Parking, Interstate Permit/Tax, Roof top Carrier and Hill Charges, Pet
                    charges, Additional luggage charges if any will be charged extra with prior information.
                  </span>
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Outstation One-Way Table */}
          <Card className="mb-8" id="outstation-oneway">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation One-Way Drop Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Pay only for the distance you travel. Ideal for one-way relocations, airport drops to other cities, and
                intercity travel.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Outstation One-Way Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Vehicle Type
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Distance
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Price
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Extra Per Km
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Driver Bata
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Capacity
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {outstationOnewayPricing.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.vehicle}</TableCell>
                        <TableCell>{item.baseKm}</TableCell>
                        <TableCell className="text-primary font-semibold">{item.basePrice}</TableCell>
                        <TableCell>{item.extraKm}</TableCell>
                        <TableCell>{item.driverBata}</TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {item.pax}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Included:</strong> Fuel, driver, AC, taxes
                    </span>
                  </p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm flex items-start gap-2">
                    <Info className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Extra:</strong> Toll, parking, interstate permit (₹500-1,500)
                    </span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Outstation Round Trip Table */}
          <Card className="mb-8" id="outstation-roundtrip">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Outstation Round Trip Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Best value for return journeys. Same driver stays with you. Perfect for weekend trips, multi-day tours,
                and family vacations.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Outstation Round Trip Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Vehicle Type
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Km/Day
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Base Price
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Extra Per Km
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Driver Bata
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Capacity
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {outstationRoundtripPricing.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.vehicle}</TableCell>
                        <TableCell>{item.baseKmDay}</TableCell>
                        <TableCell className="text-primary font-semibold">{item.basePrice}</TableCell>
                        <TableCell>{item.extraKm}</TableCell>
                        <TableCell>{item.driverBata}</TableCell>
                        <TableCell>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {item.pax}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          {/* Local Package Table */}
          <Card className="mb-8" id="local-chennai">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-6 w-6 text-primary" />
                Local Chennai Package Tariff
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                Flexible packages for city travel, shopping, business meetings, and Chennai sightseeing.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Local Package Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Package
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Sedan (4 Seats)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        SUV (6/7 Seats)
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Maxi Cab (12 Seats)
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {localPackagePricing.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{item.package}</TableCell>
                        <TableCell className="text-primary font-semibold">{item.sedan}</TableCell>
                        <TableCell className="text-primary font-semibold">{item.suv}</TableCell>
                        <TableCell>{item.maxiCab}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 p-4 bg-muted/50 rounded-lg">
                <p className="text-sm">
                  <strong>Extra charges:</strong> Extra hour ₹250/hr | Extra km ₹25 Sedan - Extra hour ₹350/hr | Extra km ₹35 SUV. Either extra hour/extra km any one will be consider for billing (whichever is higher)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Popular Routes Pricing Table */}
          <Card className="mb-8" id="popular-routes">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-6 w-6 text-primary" />
                Popular Routes from Chennai - Estimated Fares
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-muted-foreground mb-4 text-justify">
                One-way drop fares for popular destinations. Prices include base fare + minimum km charges. Toll,
                parking, permit extra.
              </p>

              <div className="overflow-x-auto">
                <Table aria-label="Popular Routes Pricing Table">
                  <TableHeader>
                    <TableRow>
                      <TableHead scope="col" className="font-semibold">
                        Route
                      </TableHead>
                      <TableHead scope="col" className="font-semibold">
                        Distance
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        Sedan
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        SUV
                      </TableHead>
                      <TableHead scope="col" className="font-semibold route-price">
                        Maxi Cab
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {popularRoutesPricing.map((route, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">
                          <Link to="/routes" className="hover:text-primary hover:underline">
                            {route.route}
                          </Link>
                        </TableCell>
                        <TableCell>{route.distance}</TableCell>
                        <TableCell className="route-price text-primary">{route.sedan}</TableCell>
                        <TableCell className="route-price">{route.suv}</TableCell>
                        <TableCell className="route-price">{route.maxiCab}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              <div className="mt-4 text-center">
                <Link to="/routes">
                  <Button variant="outline" className="gap-2">
                    <MapPin className="h-4 w-4" />
                    View All 35+ Routes with Detailed Info
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Comparison */}
          <Card className="mb-8" id="vehicle-comparison">
            <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
              <CardTitle className="flex items-center gap-2">
                <Car className="h-6 w-6 text-primary" />
                Choose Your One Way Drop Taxi Vehicle
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid md:grid-cols-3 gap-6">
                <div className="border rounded-lg p-5 bg-card text-center">
                  <Car className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Sedan</h3>
                  <p className="text-sm text-muted-foreground mb-3 text-justify">Maruti Ciaz,  Swift Dzire, Hyundai Aura, Xcent, Toyota Etios</p>
                  <ul className="text-sm space-y-1 text-left">
                    <li>✓ 4 passengers</li>
                    <li>✓ 3 large bags</li>
                    <li>✓ AC, music system</li>
                    <li>✓ Budget-friendly</li>
                  </ul>
                  <p className="mt-4 text-xl font-bold text-primary">From ₹15/km</p>
                </div>

                <div className="border-2 border-primary rounded-lg p-5 bg-primary/5 text-center relative">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-semibold">
                    POPULAR
                  </span>
                  <Car className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">SUV</h3>
                  <p className="text-sm text-muted-foreground mb-3 text-justify">Toyota Innova, Crysta, Rumion,  Mahindra Xylo, Maruti Ertiga</p>
                  <ul className="text-sm space-y-1 text-left">
                    <li>✓ 5 passengers</li>
                    <li>✓ 4 large bags</li>
                    <li>✓ Extra legroom</li>
                    <li>✓ Premium comfort</li>
                  </ul>
                  <p className="mt-4 text-xl font-bold text-primary">From ₹22/km</p>
                </div>

                <div className="border rounded-lg p-5 bg-card text-center">
                  <Briefcase className="h-12 w-12 mx-auto mb-3 text-primary" />
                  <h3 className="font-semibold text-lg mb-2">Maxi Cab</h3>
                  <p className="text-sm text-muted-foreground mb-3 text-justify">Tempo Traveller</p>
                  <ul className="text-sm space-y-1 text-left">
                    <li>✓ 12-14 passengers</li>
                    <li>✓ 12+ bags</li>
                    <li>✓ Group travel</li>
                    <li>✓ Weddings, events</li>
                  </ul>
                  <p className="mt-4 text-xl font-bold text-primary">From ₹20/km</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Important Notes */}
          <Card className="mb-8 border-primary/30" id="terms-conditions">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardTitle className="text-primary">Important Terms & Conditions</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>
                    All fares are base rates. Toll, parking, interstate permit (₹500-1,500), and hill station fees are
                    additional.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Driver bata: ₹400/day (Sedan/SUV), ₹500/day (Maxi Cab). ₹600 flat if 500+ km same day.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>One-way minimum: 130 km billing. Round trip minimum: 250 km/day.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Night surcharge 10-15% applies for 10 PM - 6 AM bookings.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>Payment: Cash, UPI, Cards (3.5% gateway fee), Digital wallets accepted.</span>
                </li>
                <li className="flex items-start gap-2">
                  <IndianRupee className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                  <span>GST applicable as per government regulations.</span>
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
                    <AccordionContent className="text-muted-foreground faq-answer">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* CTA Section */}
          <div className="text-center space-y-6 py-8 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-8">
            <h2 className="text-2xl md:text-3xl font-bold">Ready to Book Your Cab?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-justify">
              Get instant quotes and booking confirmation. Available 24/7 for all your transportation needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="tel:+918428297982">
                <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90">
                  <Phone className="mr-2 h-5 w-5" />
                  Call: +91 84282 97982
                </Button>
              </a>
              <a
                href="https://wa.me/918428297982?text=Hi%2C%20I%20need%20a%20cab%20booking.%20Please%20share%20the%20fare%20details."
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  WhatsApp Us
                </Button>
              </a>
            </div>
            <div className="flex gap-4 justify-center mt-6 flex-wrap">
              <Link to="/" className="text-primary hover:underline font-medium">
                Book Online →
              </Link>
              <Link to="/airport-transfers" className="text-primary hover:underline font-medium">
                Airport Transfers →
              </Link>
              <Link to="/routes" className="text-primary hover:underline font-medium">
                All Routes →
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
