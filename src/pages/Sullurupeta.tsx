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
import {
  MapPin,
  Clock,
  Car,
  Building2,
  GraduationCap,
  Phone,
  MessageCircle,
  Plane,
  Train,
  Bus,
  Ship,
  Hospital,
  Hotel,
  ShoppingBag,
  Landmark,
  Bird,
  Rocket,
  ShieldCheck,
  Users,
} from "lucide-react";
const Footer = lazy(() => import("@/components/Footer"));

const PAGE_URL = "https://cabschennai.in/sullurupeta";
const PHONE_TEL = "+918428297982";
const PHONE_DISPLAY = "+91 84282 97982";
const WHATSAPP = "https://wa.me/918428297982?text=Hi,%20I%20need%20a%20cab%20from%20Sullurupeta";

const Sullurupeta = () => {
  const today = new Date().toISOString().split("T")[0];

  const faqs = [
    {
      q: "How far is Chennai Airport from Sullurupeta and how long does the cab take?",
      a: "Sullurupeta (524121) is approximately 85 km from Chennai International Airport (MAA) via NH-16. A City Cabs sedan or SUV typically completes the airport drop in 1 hour 45 minutes to 2 hours 15 minutes depending on Tada toll, Gummidipoondi, Redhills and ORR traffic. For early-morning flights we recommend leaving Sullurpet 3 hours before departure.",
    },
    {
      q: "What is the cab fare from Sullurupeta to Chennai Airport?",
      a: "Indicative one-way drop taxi fare from Sullurupeta to Chennai Airport: Sedan (Swift Dzire / Etios / Aura) ₹2,400–₹2,700, SUV (Innova / Crysta / Hycross) ₹3,800–₹4,500, Maxi Cab (Tempo Traveller) on request. Round trip rates start at ₹13/km (sedan) with driver bata. Toll plazas at Tada, Nallur and Vanagaram are billed separately.",
    },
    {
      q: "Can City Cabs pick me up immediately from Chennai Airport if I land in Sullurupeta urgently?",
      a: "Yes. City Cabs Chennai operates a 24×7 standby fleet at Chennai Airport Terminals T1, T2, T3 and T4. If your guest, family member or executive lands at MAA and needs an urgent cab to Sullurupeta, Sri City, Tada or Naidupet, call +91 84282 97982 and a verified sedan or SUV is dispatched within 10–15 minutes.",
    },
    {
      q: "Which route is fastest from Sullurupeta to Chennai – via Outer Ring Road or via inner city?",
      a: "The fastest route from Sullurupeta to Chennai Airport is NH-16 South → Tada → Gummidipoondi → Redhills → Chennai Outer Ring Road (CORR) → Nemilichery → Airport. This avoids inner-city Chennai congestion. For Egmore, Central Railway Station or T. Nagar drops we use NH-16 → Inner Ring Road via Anna Nagar.",
    },
    {
      q: "How far is Sullurupeta from Sri City, Tirupati and Nellore?",
      a: "From Sullurpet: Sri City ~18 km (30 min), Tada ~12 km (20 min), Naidupet ~24 km (35 min), Gudur ~50 km (1 hr), Nellore ~95 km (1 hr 45 min), Tirupati ~75 km (1 hr 30 min via Sri Kalahasti), Sri Kalahasti ~60 km (1 hr 15 min), Chennai Central ~95 km (2 hr 15 min).",
    },
    {
      q: "Do you provide cabs for the Pulicat Flamingo Festival and Satish Dhawan Space Centre (ISRO SHAR) visits?",
      a: "Yes. We run dedicated full-day rental packages (8 hr / 80 km and 12 hr / 120 km) for Pulicat Lake Bird Sanctuary, Nelapattu Bird Sanctuary, the annual Flamingo Festival in January, and visitor trips to the Satish Dhawan Space Centre SHAR at Sriharikota. Advance booking is recommended during launch windows.",
    },
    {
      q: "Are City Cabs safe for family travel — wife, parents, children — from Sullurupeta?",
      a: "Absolutely. Every City Cabs vehicle on the Sullurupeta route is GPS-tracked, sanitised after each trip, and driven by police-verified chauffeurs trained in defensive driving. Child-seat requests, female co-passenger preference and senior-citizen assistance are honoured at no extra cost. Live trip-sharing with family is enabled by default.",
    },
    {
      q: "Which cab models are available for Sullurupeta to Chennai Airport transfers?",
      a: "Sedans (4 passengers + 2 bags): Maruti Swift Dzire, Toyota Etios, Hyundai Aura, Hyundai Xcent, Maruti Ciaz, Tata Zest. SUVs (6–7 passengers + 4 bags): Toyota Innova, Mahindra Xylo, Mahindra Marazzo, Innova Crysta, Toyota Hycross. Tempo Travellers (12 / 17 seater) for group transfers.",
    },
    {
      q: "Do you offer outstation cabs from Sullurupeta to Bangalore, Vellore or Pondicherry?",
      a: "Yes. We offer one-way and round-trip outstation cabs from Sullurupeta to Bangalore (~380 km), Vellore (~180 km), Pondicherry (~250 km), Madurai (~520 km) and across South India. Pay only for the outbound leg on one-way drops — no return-empty charge.",
    },
    {
      q: "How do I book a cab from Sullurupeta near me?",
      a: "Three ways: (1) Call +91 84282 97982 — instant confirmation, (2) WhatsApp the same number, (3) Book online at cabschennai.in. Cash, UPI, card and corporate billing accepted. Reference IDs follow the CC-YYMMDD-XXXX format for easy tracking.",
    },
    {
      q: "Is there a Sullurupeta railway station and where do intercity buses halt?",
      a: "Yes, Sullurupet (SPE) railway station is on the Chennai–Vijayawada Howrah main line. Major halts include Sapthagiri Express, Charminar Express, Pinakini Express, and several Chennai–Tirupati passengers. APSRTC and TNSTC intercity buses halt on NH-16 at the Sullurupet bus stand opposite the RTC depot.",
    },
    {
      q: "Can I get a full-day cab in Sullurupeta for local sightseeing and shopping?",
      a: "Yes. Local full-day packages start at 4 hr / 40 km (₹1,200 sedan) and scale up to 12 hr / 120 km (₹2,800 sedan / ₹4,500 SUV). Ideal for ISRO SHAR visit + Pulicat lake + lunch + Sri City retail combos in a single day.",
    },
  ];

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${PAGE_URL}#webpage`,
        "url": PAGE_URL,
        "name": "Sullurupeta Taxi & Chennai Airport Cab | City Cabs",
        "description":
          "Sullurupeta cab service: Chennai Airport drop taxi ₹2,400, Sri City, Tirupati, Pulicat & ISRO SHAR. 24/7 sedan & SUV. Call +91 84282 97982.",
        "isPartOf": { "@id": `${PAGE_URL}#website` },
        "datePublished": "2025-05-18",
        "dateModified": today,
        "inLanguage": "en-IN",
        "primaryImageOfPage": { "@id": `${PAGE_URL}#logo` },
      },
      {
        "@type": "WebSite",
        "@id": `${PAGE_URL}#website`,
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": `${PAGE_URL}#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${PAGE_URL}#organization`,
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "@id": `${PAGE_URL}#logo`,
          "url": "https://cabschennai.in/logo.png",
          "width": "250",
          "height": "60",
        },
        "sameAs": [
          "https://www.facebook.com/citycabschennai",
          "https://twitter.com/citycabschennai",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/company/city-cabs-chennai",
          "https://www.youtube.com/@citycabschennai",
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": PHONE_TEL,
          "contactType": "Customer Service",
          "availableLanguage": ["English", "Tamil", "Telugu", "Hindi"],
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": `${PAGE_URL}#localbusiness`,
        "name": "City Cabs Chennai – Sullurupeta Service",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": PHONE_TEL,
        "url": PAGE_URL,
        "priceRange": "₹₹",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN",
        },
        "areaServed": [
          { "@type": "Place", "name": "Sullurupeta" },
          { "@type": "Place", "name": "Sri City" },
          { "@type": "Place", "name": "Tada" },
          { "@type": "Place", "name": "Naidupet" },
          { "@type": "Place", "name": "Chennai Airport" },
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850",
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Ramesh Kumar – ISRO SHAR" },
            "datePublished": "2025-04-12",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody":
              "Regular Sullurpet to Chennai Airport drops for our visiting scientists. City Cabs sedan arrives 15 minutes early every time. Driver knows the SHAR gate entry and NH-16 toll lanes perfectly.",
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Lakshmi Devi – Family Trip" },
            "datePublished": "2025-03-02",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody":
              "Booked an Innova for Sullurupeta to Tirupati darshan with elderly parents. Safe driver, clean AC SUV, child seat provided on request. Best cab service in Nellore district.",
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Karthik – Sri City Corporate" },
            "datePublished": "2025-02-20",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody":
              "Daily commute from Sullurpet to Sri City industrial park. Punctual, transparent fare, GST invoice for company reimbursement. Highly recommend City Cabs.",
          },
        ],
      },
      {
        "@type": "TaxiService",
        "@id": `${PAGE_URL}#taxiservice`,
        "name": "Sullurupeta to Chennai Airport Cab Service",
        "description":
          "Door-to-door drop taxi, outstation cabs, airport transfers and full-day rentals from Sullurupeta (Nellore district, AP) covering Sri City, Tada, Tirupati and Chennai.",
        "provider": { "@id": `${PAGE_URL}#localbusiness` },
        "areaServed": ["Sullurupeta", "Sri City", "Tada", "Naidupet", "Chennai Airport", "Tirupati"],
        "offers": {
          "@type": "Offer",
          "priceSpecification": {
            "@type": "PriceSpecification",
            "priceCurrency": "INR",
            "minPrice": "2400",
            "maxPrice": "4500",
          },
        },
      },
      {
        "@type": "Place",
        "@id": `${PAGE_URL}#sullurpetplace`,
        "name": "Sullurupeta",
        "alternateName": ["Sullurpet", "Sullurpeta", "Sullurpet Mandal"],
        "description":
          "Sullurupeta is a municipal town and mandal headquarters in Tirupati district (formerly SPSR Nellore district), Andhra Pradesh, India. It is the gateway to the Satish Dhawan Space Centre SHAR and Pulicat Lake.",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Sullurupeta",
          "addressRegion": "Andhra Pradesh",
          "postalCode": "524121",
          "addressCountry": "IN",
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "13.6969", "longitude": "80.0186" },
        "containedInPlace": {
          "@type": "AdministrativeArea",
          "name": "Tirupati District, Andhra Pradesh",
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${PAGE_URL}#breadcrumb`,
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Locations", "item": "https://cabschennai.in/locations" },
          { "@type": "ListItem", "position": 3, "name": "Sullurupeta", "item": PAGE_URL },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE_URL}#faq`,
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      },
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#dropservice`,
        "name": "Sullurupeta to Chennai Airport Drop Taxi",
        "serviceType": "Airport Transfer",
        "provider": { "@id": `${PAGE_URL}#organization` },
        "areaServed": "Sullurupeta",
        "offers": {
          "@type": "Offer",
          "price": "2400",
          "priceCurrency": "INR",
        },
      },
    ],
  };

  const distances: Array<[string, string, string]> = [
    ["Chennai International Airport (MAA)", "85 km", "1h 45m"],
    ["Chennai Central Railway Station", "95 km", "2h 15m"],
    ["Sri City Industrial Park", "18 km", "30 min"],
    ["Tada", "12 km", "20 min"],
    ["Naidupet", "24 km", "35 min"],
    ["Gummidipoondi", "32 km", "45 min"],
    ["Gudur Junction", "50 km", "1h"],
    ["Sri Kalahasti Temple", "60 km", "1h 15m"],
    ["Tirupati (TTD)", "75 km", "1h 30m"],
    ["Nellore City", "95 km", "1h 45m"],
    ["Krishnapatnam Port", "60 km", "1h 20m"],
    ["Pulicat Bird Sanctuary", "20 km", "30 min"],
  ];

  const sedans = ["Maruti Swift Dzire", "Toyota Etios", "Hyundai Aura", "Hyundai Xcent", "Maruti Ciaz", "Tata Zest"];
  const suvs = ["Toyota Innova", "Mahindra Xylo", "Mahindra Marazzo", "Innova Crysta", "Toyota Hycross"];

  return (
    <>
      <SEOHead path="/sullurupeta" dateModified={today} />
      <Helmet>
        <title>Sullurupeta Taxi ₹2,400 | Chennai Airport, Sri City Cab 24/7</title>
        <meta
          name="description"
          content="Sullurupeta cab: Chennai Airport drop ₹2,400, Sri City, Tirupati, Pulicat & ISRO SHAR. 24/7 sedan & SUV. WhatsApp 84282 97982. Fixed fare, verified drivers."
        />
        <meta
          name="keywords"
          content="Sullurupeta cabs, Sullurpet to Chennai airport taxi, Sullurupeta drop taxi, Sullurupeta cab near me, Sri City to Chennai airport cab, outstation cabs from Sullurpet, full day cab Sullurupeta, airport taxi Sullurpet, Sullurpet to Tirupati taxi, Pulicat flamingo cab"
        />

        <meta property="og:title" content="Sullurupeta Taxi ₹2,400 | Chennai Airport, Sri City Cab 24/7" />
        <meta
          property="og:description"
          content="Sullurupeta cab to Chennai Airport ₹2,400, Sri City, Tirupati, Pulicat, ISRO SHAR. 24/7 sedan/SUV. WhatsApp instant book."
        />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sullurupeta Taxi ₹2,400 | Chennai Airport Cab 24/7" />
        <meta name="twitter:description" content="24/7 drop taxi from Sullurupeta to Chennai Airport ₹2,400. WhatsApp 84282 97982." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />

        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <PageStickyNav
          breadcrumbs={[{ label: "Locations", href: "/locations" }, { label: "Sullurupeta" }]}
          shareUrl={PAGE_URL}
          shareTitle="Sullurupeta Taxi & Chennai Airport Cab"
          shareDescription="Trusted Sullurupeta cab service for Chennai Airport, Sri City, Tirupati & ISRO SHAR. 24/7."
        />

        <main>
          {/* Hero */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-10">
            <div className="container px-4">
              <h1 className="text-3xl md:text-5xl font-bold text-center mb-3">
                Sullurupeta Cab Service – <span className="text-primary">Chennai Airport</span>, Sri City & Outstation Taxi
              </h1>
              <p className="text-center text-base md:text-lg text-muted-foreground max-w-3xl mx-auto" style={{ textAlign: "justify" }}>
                City Cabs Chennai is the most reliable taxi service for Sullurupeta (524121), the gateway town to the Satish Dhawan Space Centre SHAR and Pulicat Lake. We operate 24×7 drop taxis, airport transfers, outstation cabs, full-day rentals and "near me" local pickups across Sullurpet, Sri City, Tada, Naidupet, Gummidipoondi and Tirupati — with transparent fares, GPS-tracked sedans and SUVs, and police-verified chauffeurs. Booking a one-way Chennai → Sullurpet drop? See our dedicated <Link to="/chennai-to-sullurupeta-taxi" className="text-primary underline">Chennai to Sullurupeta taxi route page</Link> for fixed fares and the ISRO launch-day package.
              </p>
              <div className="flex flex-wrap gap-3 justify-center mt-5">
                <Button asChild size="lg" className="min-h-12 min-w-12">
                  <a href={`tel:${PHONE_TEL}`} aria-label="Call City Cabs Chennai">
                    <Phone className="h-5 w-5 mr-2" /> Call {PHONE_DISPLAY}
                  </a>
                </Button>
                <Button asChild size="lg" variant="secondary" className="min-h-12 min-w-12">
                  <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp City Cabs">
                    <MessageCircle className="h-5 w-5 mr-2" /> WhatsApp
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="min-h-12 min-w-12">
                  <Link to="/#book">
                    <Car className="h-5 w-5 mr-2" /> Book Online
                  </Link>
                </Button>
              </div>
            </div>
          </section>

          <section className="container px-4 py-10 space-y-8">
            {/* About */}
            <Card id="about">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-6 w-6 text-primary" /> About Sullurupeta, Andhra Pradesh
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p style={{ textAlign: "justify" }}>
                  Sullurupeta — also spelt <strong>Sullurpet</strong> or <strong>Sullurpeta</strong> — is a municipal town and the headquarters of Sullurpet mandal in the Tirupati district (carved out of the former Sri Potti Sriramulu Nellore district) of Andhra Pradesh. Located at coordinates <strong>13.6969° N, 80.0186° E</strong> with pincode <strong>524121</strong>, the town sits on the historic Grand Northern Trunk Road (now NH-16), exactly midway on the Chennai–Vijayawada–Howrah rail and road corridor.
                </p>
                <p style={{ textAlign: "justify" }}>
                  The town has an estimated population of around 28,000 with Telugu as the mother tongue. Tamil, English and Hindi are widely spoken because of the proximity to Tamil Nadu (the state border at Tada is just 12 km south) and the cosmopolitan workforce at neighbouring Sri City. Sullurpet's strategic location has transformed it into the principal logistics, hospitality and transit hub for visitors to the <strong>Satish Dhawan Space Centre SHAR</strong> at Sriharikota — India's premier rocket launch facility operated by ISRO.
                </p>
                <p style={{ textAlign: "justify" }}>
                  Useful references and authoritative sources:{" "}
                  <a href="https://en.wikipedia.org/wiki/Sullurpet_mandal" target="_blank" rel="noopener noreferrer external" className="text-primary underline">Wikipedia – Sullurpet mandal</a>,{" "}
                  <a href="https://spsnellore.ap.gov.in/sullurpet-municipality/" target="_blank" rel="noopener noreferrer external" className="text-primary underline">SPSR Nellore District Portal</a>,{" "}
                  <a href="https://www.tripadvisor.in/Tourism-g17532170-Sullurupeta_Nellore_District_Andhra_Pradesh-Vacations.html" target="_blank" rel="noopener noreferrer external" className="text-primary underline">TripAdvisor – Sullurupeta Tourism</a>.
                </p>
              </CardContent>
            </Card>

            {/* Distance Table */}
            <Card id="distances">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" /> Distance & Travel Time from Sullurupeta
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-primary/10">
                      <tr>
                        <th className="text-left p-3">Destination</th>
                        <th className="text-left p-3">Distance</th>
                        <th className="text-left p-3">Cab Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {distances.map(([place, km, time]) => (
                        <tr key={place} className="border-b">
                          <td className="p-3 font-medium">{place}</td>
                          <td className="p-3">{km}</td>
                          <td className="p-3">{time}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            {/* Chennai Airport Transfer Deep Dive */}
            <Card id="airport-transfer">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Plane className="h-6 w-6 text-primary" /> Sullurupeta to Chennai Airport (MAA) – Complete Guide
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-primary/10 p-4 rounded-lg">
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2"><MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" /><span><strong>Distance:</strong> 85 km via NH-16 South</span></li>
                    <li className="flex items-start gap-2"><Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" /><span><strong>Travel time:</strong> 1h 45m – 2h 15m</span></li>
                    <li className="flex items-start gap-2"><Car className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" /><span><strong>Drop fare:</strong> Sedan ₹2,400 · SUV ₹3,800 · Innova Crysta ₹4,500</span></li>
                  </ul>
                </div>

                <h3 className="font-semibold text-lg text-primary">Route Option 1 – NH-16 + Chennai Outer Ring Road (ORR) – Recommended</h3>
                <p style={{ textAlign: "justify" }}>
                  This is the fastest and most-used route. From Sullurpet town we enter NH-16 South, cross the AP–TN border at Tada (12 km), pay the <strong>Tada toll plaza</strong> (~₹110 sedan), continue through Gummidipoondi, Ponneri and Periyapalayam. At Tiruvallur Junction we take the Chennai <strong>Outer Ring Road (ORR)</strong> via Nemilichery and exit at the Airport Approach Road. This avoids inner-city Chennai traffic entirely and is preferred for early-morning and late-night flights.
                </p>

                <h3 className="font-semibold text-lg text-primary">Route Option 2 – NH-16 + Inner Ring Road / Anna Nagar</h3>
                <p style={{ textAlign: "justify" }}>
                  Recommended when the passenger also needs a drop in Chennai Central, Egmore, T. Nagar or Anna Nagar before the airport. Same NH-16 corridor until Redhills, then Inner Ring Road via Padi → Anna Nagar → Vadapalani → 100-Feet Road → Airport. Adds approximately 25 minutes vs ORR but eliminates a separate inner-city leg.
                </p>

                <h3 className="font-semibold text-lg text-primary">Toll plazas en route</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Surutapalli / Tada toll plaza – NH-16</li>
                  <li>Nallur toll plaza – Periyapalayam stretch</li>
                  <li>Vanagaram toll plaza – Chennai ORR (only on Option 1)</li>
                </ul>

                <h3 className="font-semibold text-lg text-primary">Sedan options (4 passengers + 2 bags)</h3>
                <p>{sedans.join(" · ")}</p>

                <h3 className="font-semibold text-lg text-primary">SUV options (6–7 passengers + 4 bags)</h3>
                <p>{suvs.join(" · ")}</p>

                <div className="bg-secondary/10 p-4 rounded-lg border-l-4 border-primary">
                  <p className="font-semibold flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-primary" /> Urgent cab from Chennai Airport to Sullurupeta?</p>
                  <p className="mt-2" style={{ textAlign: "justify" }}>
                    If your guest, family member or executive lands at MAA and needs an immediate cab to Sullurupeta, Sri City or Tada, City Cabs maintains a 24×7 standby fleet at Terminals T1, T2, T3 and T4. Call <a className="text-primary font-semibold" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a> and a verified sedan or SUV is dispatched within 10–15 minutes — even at 2 AM.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Attractions */}
            <Card id="attractions">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bird className="h-6 w-6 text-primary" /> Tourist Attractions, ISRO SHAR & Flamingo Festival
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p style={{ textAlign: "justify" }}>
                  <Rocket className="inline h-4 w-4 mr-1 text-primary" />
                  <strong>Satish Dhawan Space Centre (SHAR), Sriharikota</strong> – India's premier spaceport is just 18 km east of Sullurpet. Public viewing for select PSLV / GSLV / LVM3 launches is hosted at the SHAR viewing gallery; passes are issued by ISRO. We arrange dedicated viewing-launch packages with early-morning pickup, parking pass coordination and return drop.
                </p>
                <p style={{ textAlign: "justify" }}>
                  <strong>Pulicat Lake Bird Sanctuary</strong> – Asia's second-largest brackish water lagoon, just 20 km from Sullurpet. From November to February tens of thousands of greater flamingos, pelicans, painted storks and spot-billed pelicans congregate here. The annual <strong>Flamingo Festival</strong> (January) is a flagship event of the AP Tourism department.
                </p>
                <p style={{ textAlign: "justify" }}>
                  <strong>Nelapattu Bird Sanctuary</strong> (20 km north) and <strong>Pulicat lake beach</strong> are perfect half-day trips. <strong>Sri Ranganatha Swamy temple</strong> in Sullurpet town and the historic <strong>Chengalamma temple</strong> at Kalahasti road are popular worship places.
                </p>
              </CardContent>
            </Card>

            {/* Education */}
            <Card id="education">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-primary" /> Education – Schools, Colleges & Polytechnics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Government Polytechnic College, Sullurpet</li>
                  <li>Zilla Parishad High School, Sullurpet</li>
                  <li>Sri Saraswathi Vidya Mandir & Bhashyam High School</li>
                  <li>Government Junior College, Sullurpet</li>
                  <li><Link to="/sri-city" className="text-primary underline">Krea University</Link>, IIIT Sri City, Indian Institute of Information Technology Sri City (18 km)</li>
                  <li>Madanapalle Institute of Technology – Sri City campus</li>
                </ul>
              </CardContent>
            </Card>

            {/* Healthcare & Essentials */}
            <Card id="essentials">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Hospital className="h-6 w-6 text-primary" /> Hospitals, Pharmacies, Markets & Government Offices
                </CardTitle>
              </CardHeader>
              <CardContent className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-1">Major Hospitals & Pharmacies</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>Government Area Hospital, Sullurpet</li>
                    <li>Sri Sai Multi Specialty Hospital</li>
                    <li>Sri City – Apollo Clinic & ESI</li>
                    <li>MedPlus, Apollo Pharmacy outlets</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 flex items-center gap-1"><ShoppingBag className="h-4 w-4" /> Markets & Supermarkets</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>RTC bus-stand sea-food market</li>
                    <li>Daily vegetable rythu bazaar</li>
                    <li>Reliance Smart, Vishal Mega Mart</li>
                    <li>Sri City retail boulevard</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 flex items-center gap-1"><Landmark className="h-4 w-4" /> Government Offices</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>Sullurpet Municipality Office</li>
                    <li>Sullurpet Mandal Revenue Office</li>
                    <li>Junior Civil Judge Court</li>
                    <li>Sub-Registrar, Sullurpet</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-1 flex items-center gap-1"><Hotel className="h-4 w-4" /> Hotels, Lodges & Restaurants</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm">
                    <li>Haritha Pulicat Resort (APTDC)</li>
                    <li>Hotel Sri Vinayaka, Hotel Vasantha Bhavan</li>
                    <li>Aloft Sri City (4★, 18 km)</li>
                    <li>Holiday Inn Express Sri City (4★)</li>
                    <li>Compare more on our <Link to="/hotel-comparison" className="text-primary underline">hotel comparison page</Link></li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Connectivity */}
            <Card id="connectivity">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Train className="h-6 w-6 text-primary" /> Rail, Road & Sea Connectivity
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p><Train className="inline h-4 w-4 mr-1" /><strong>Railway:</strong> Sullurpet (SPE) is on the Chennai–Vijayawada Howrah main line. Important trains: Sapthagiri Express (06:25), Charminar Express (18:30), Pinakini Express (16:15), Tirumala Express, and several Chennai–Tirupati Memu services.</p>
                <p><Bus className="inline h-4 w-4 mr-1" /><strong>Road:</strong> APSRTC and TNSTC intercity buses halt at the Sullurpet RTC bus stand on NH-16. Direct buses to Chennai (CMBT), Tirupati, Nellore, Vijayawada, Bangalore and Hyderabad.</p>
                <p><Ship className="inline h-4 w-4 mr-1" /><strong>Sea:</strong> Nearest port is Krishnapatnam Port (60 km north) — a major deep-water cargo port. Chennai Port and Kamarajar Port (Ennore) are 95–105 km south.</p>
                <p><Plane className="inline h-4 w-4 mr-1" /><strong>Air:</strong> Chennai International Airport (MAA) at 85 km is the primary international gateway. Tirupati Airport (TIR) is 75 km away with daily flights to Bangalore, Hyderabad and Delhi.</p>
              </CardContent>
            </Card>

            {/* Industries & Surrounding villages */}
            <Card id="region">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-6 w-6 text-primary" /> Industries, Surrounding Villages & Agriculture
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p style={{ textAlign: "justify" }}>
                  Sullurpet's economy is anchored by the <strong>Sri City SEZ</strong> (Isuzu, Foxconn, Colgate, Pepsi, Kobelco, Alstom, Kellogg's), ISRO SHAR ancillary services, aquaculture, salt pans along the Pulicat lagoon, and the bustling sea-food trade. The town is the trading hub for surrounding villages like Tada, Doravarisatram, Pellakuru, Vakadu, Ojili and Naidupet.
                </p>
                <p style={{ textAlign: "justify" }}>
                  Major agricultural activities in the mandal include paddy, sugarcane, groundnut and pulses. Coastal villages run extensive <strong>shrimp and prawn aquaculture farms</strong>. The Pulicat lagoon ecosystem supports artisanal fishing communities and the famed Pulicat dry-fish market.
                </p>
              </CardContent>
            </Card>

            {/* Family safety */}
            <Card id="safety" className="bg-primary/5">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-primary" /> Safe, Secure & Comfortable for Your Whole Family
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p style={{ textAlign: "justify" }}>
                  Every Sullurupeta City Cabs ride is engineered for family travel. Whether you are travelling with your wife, son, daughter, mother, father, in-laws or young children, our drivers are police-verified, our cars are sanitised after every trip, child seats are provided on request, and live trip-sharing keeps your loved ones updated in real time. Women co-passengers can request a senior chauffeur; senior citizens receive door-to-seat assistance at no extra cost.
                </p>
              </CardContent>
            </Card>

            {/* Internal links cluster */}
            <Card id="related">
              <CardHeader>
                <CardTitle>Related City Cabs Services</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2 text-sm">
                {[
                  ["/chennai-to-sullurupeta-taxi", "Chennai → Sullurupeta Taxi (Fares)"],
                  ["/sri-city", "Sri City Cab"],
                  ["/airport-transfers", "Chennai Airport Taxi"],
                  ["/chennai-to-tirupati-cab", "Chennai to Tirupati"],
                  ["/outstation-taxi-chennai", "Outstation Cabs"],
                  ["/one-way-cab-chennai", "One Way Drop Taxi"],
                  ["/round-trip-taxi-chennai", "Round Trip Taxi"],
                  ["/luxury-car-rental", "Luxury Car Rental"],
                  ["/tempo-traveller-chennai", "Tempo Traveller"],
                  ["/corporate-cab-chennai", "Corporate Cabs"],
                  ["/night-taxi-chennai", "Night Taxi"],
                  ["/tariff", "Tariff & Rates"],
                  ["/contact", "Contact"],
                  ["/locations", "All Locations"],
                  ["/routes", "All Routes"],
                  ["/hotel-comparison", "Hotel Comparison"],
                ].map(([href, label]) => (
                  <Link
                    key={href}
                    to={href}
                    className="px-3 py-2 rounded-md border bg-card hover:bg-primary/10 transition-colors min-h-12 inline-flex items-center"
                  >
                    {label}
                  </Link>
                ))}
              </CardContent>
            </Card>

            {/* FAQs */}
            <Card id="faqs">
              <CardHeader>
                <CardTitle>Sullurupeta Cab Service – Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((f, i) => (
                    <AccordionItem key={i} value={`item-${i}`}>
                      <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                      <AccordionContent style={{ textAlign: "justify" }}>{f.a}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* Final CTA */}
            <Card className="bg-gradient-to-r from-primary/10 to-secondary/10">
              <CardContent className="py-6 text-center space-y-3">
                <h2 className="text-2xl font-bold">Book Your Sullurupeta Cab Now</h2>
                <p className="text-muted-foreground">Drop taxi · Airport transfer · Outstation · Full-day rental — 24/7</p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <Button asChild size="lg" className="min-h-12">
                    <a href={`tel:${PHONE_TEL}`}><Phone className="h-5 w-5 mr-2" /> Call {PHONE_DISPLAY}</a>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="min-h-12">
                    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-5 w-5 mr-2" /> WhatsApp</a>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="min-h-12">
                    <Link to="/#book"><Car className="h-5 w-5 mr-2" /> Book Online</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </section>
        </main>

        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default Sullurupeta;
