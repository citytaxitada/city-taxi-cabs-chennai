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
  ShieldCheck,
  Train,
  Hotel,
  Landmark,
  Fuel,
  ShoppingBag,
  Banknote,
  Baby,
} from "lucide-react";
const Footer = lazy(() => import("@/components/Footer"));

const today = new Date().toISOString().split("T")[0];

const SriCity = () => {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/sri-city#webpage",
        url: "https://cabschennai.in/sri-city",
        name: "Sri City Cabs | Tada Taxi | Chennai → Sri City 24×7",
        description:
          "Cabs in Sri City & Tada — drop taxi, one way taxi, full day cabs, outstation cabs, local car rental & safe MGR Central transfers for kids & families.",
        isPartOf: { "@id": "https://cabschennai.in/sri-city#website" },
        inLanguage: "en-IN",
        datePublished: "2024-01-15",
        dateModified: today,
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/sri-city#website",
        url: "https://cabschennai.in",
        name: "City Cabs Chennai",
        publisher: { "@id": "https://cabschennai.in/sri-city#organization" },
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/sri-city#organization",
        name: "City Cabs Chennai",
        url: "https://cabschennai.in",
        logo: {
          "@type": "ImageObject",
          url: "https://cabschennai.in/logo.png",
          width: "250",
          height: "60",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-8428297982",
          contactType: "Customer Service",
          availableLanguage: ["English", "Tamil", "Hindi", "Telugu"],
        },
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/sri-city#localbusiness",
        name: "City Cabs Chennai — Sri City & Tada",
        image: "https://cabschennai.in/city-cabs-logo-new.webp",
        telephone: "+918428297982",
        url: "https://cabschennai.in/sri-city",
        address: {
          "@type": "PostalAddress",
          streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          postalCode: "600101",
          addressCountry: "IN",
        },
        areaServed: ["Sri City", "Tada", "Sullurpet", "Chennai", "Tirupati"],
        priceRange: "₹₹",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "4.8",
          bestRating: "5",
          worstRating: "1",
          ratingCount: "2450",
          reviewCount: "1850",
        },
        review: [
          {
            "@type": "Review",
            author: { "@type": "Person", "name": "Krea Student - Aishwarya" },
            datePublished: "2025-10-08",
            reviewRating: { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            reviewBody:
              "Regular cab from Chennai Airport to Krea University. Driver always tracks my flight. Reliable Sri City cab service for students.",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", "name": "Rajendra Prasad" },
            datePublished: "2025-08-18",
            reviewRating: { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            reviewBody:
              "Daily commute from Chennai to Sri City industrial park. Monthly package saves a lot. Driver experienced with NH16 route.",
          },
          {
            "@type": "Review",
            author: { "@type": "Person", "name": "Dr. Yamini S" },
            datePublished: "2025-06-30",
            reviewRating: { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            reviewBody:
              "Airport transfer to Sri City for university seminar. Clean car, professional driver, reached Tada campus on time.",
          },
        ],
        potentialAction: {
          "@type": "ReserveAction",
          target: [
            {
              "@type": "EntryPoint",
              urlTemplate: "tel:+918428297982",
              actionPlatform: ["https://schema.org/MobileWebPlatform"],
            },
            {
              "@type": "EntryPoint",
              urlTemplate: "https://wa.me/918428297982",
              actionPlatform: ["https://schema.org/MobileWebPlatform"],
            },
          ],
          result: { "@type": "Reservation", "name": "Sri City / Tada Cab Booking" },
        },
      },
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/sri-city#taxiservice",
        name: "Cabs in Sri City & Tada — Drop Taxi, One Way & Outstation",
        description:
          "Taxi service in Sri City covering cabs in Tada, drop taxi, one way taxi, full day cabs, outstation cabs and local car rental with airport & MGR Central transfers.",
        provider: { "@id": "https://cabschennai.in/sri-city#localbusiness" },
        areaServed: ["Sri City", "Tada", "Sullurpet", "Chennai", "Tirupati", "Andhra Pradesh"],
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: "2800",
            maxPrice: "6600",
            priceCurrency: "INR",
          },
        },
      },
      {
        "@type": "Service",
        "@id": "https://cabschennai.in/sri-city#safefamily",
        name: "Safe Family & Student Transfer — Chennai MGR Central ↔ Sri City",
        description:
          "Dedicated safe-travel service for kids, senior parents and female travellers between Chennai Central (MGR) station and Sri City / Krea University with verified driver, OTP pickup, live trip share and 24×7 family helpline.",
        provider: { "@id": "https://cabschennai.in/sri-city#localbusiness" },
        audience: {
          "@type": "PeopleAudience",
          suggestedMinAge: 5,
          audienceType: "Students, unaccompanied minors, senior citizens, female travellers",
        },
        areaServed: ["Chennai Central Station", "Sri City", "Krea University", "Tada"],
      },
      {
        "@type": "Place",
        "@id": "https://cabschennai.in/sri-city#sricityplace",
        name: "Sri City",
        description:
          "Integrated business city at Tada in Tirupati district of Andhra Pradesh with 200+ industries and Krea University.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Tada",
          addressRegion: "Andhra Pradesh",
          postalCode: "517646",
          addressCountry: "IN",
        },
        geo: { "@type": "GeoCoordinates", latitude: "13.6167", longitude: "80.0333" },
      },
      {
        "@type": "EducationalOrganization",
        "@id": "https://cabschennai.in/sri-city#kreauniversity",
        name: "Krea University",
        url: "https://krea.edu.in",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sri City",
          addressLocality: "Tada",
          addressRegion: "Andhra Pradesh",
          addressCountry: "IN",
        },
      },
      {
        "@type": "TrainStation",
        "@id": "https://cabschennai.in/sri-city#mgrcentral",
        name: "MGR Chennai Central Railway Station",
        address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "TN", addressCountry: "IN" },
        geo: { "@type": "GeoCoordinates", latitude: "13.0827", longitude: "80.2750" },
      },
      {
        "@type": "TrainStation",
        "@id": "https://cabschennai.in/sri-city#sullurpetstation",
        name: "Sullurupeta Railway Station",
        geo: { "@type": "GeoCoordinates", latitude: "13.6969", longitude: "80.0186" },
      },
      {
        "@type": "TouristAttraction",
        name: "Pulicat Lake Bird Sanctuary",
        geo: { "@type": "GeoCoordinates", latitude: "13.6667", longitude: "80.1833" },
      },
      {
        "@type": "TouristAttraction",
        name: "Nelapattu Bird Sanctuary",
        geo: { "@type": "GeoCoordinates", latitude: "13.8083", longitude: "79.9167" },
      },
      {
        "@type": "TouristAttraction",
        name: "Sri Kalahasti Temple",
        geo: { "@type": "GeoCoordinates", latitude: "13.7494", longitude: "79.6989" },
      },
      {
        "@type": "TouristAttraction",
        name: "Sriharikota (ISRO SHAR) Viewpoint",
        geo: { "@type": "GeoCoordinates", latitude: "13.7199", longitude: "80.2304" },
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/sri-city#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Locations", item: "https://cabschennai.in/locations" },
          { "@type": "ListItem", position: 3, name: "Sri City", item: "https://cabschennai.in/sri-city" },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/sri-city#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I book cabs in Sri City or cabs near me in Tada?",
            acceptedAnswer: { "@type": "Answer", text: "Call or WhatsApp +91 84282 97982 24×7 — we dispatch the nearest cab in Sri City, Tada or Sullurpet within minutes for drop taxi, one way taxi or full day local car rental." },
          },
          {
            "@type": "Question",
            name: "What is the fare for cabs from Sri City to Chennai?",
            acceptedAnswer: { "@type": "Answer", text: "One-way drop taxi from Sri City to Chennai starts at ₹2,800 (sedan) and ₹4,800 (SUV). Round-trip outstation cabs start at ₹4,500 sedan / ₹6,600 SUV. Tolls extra." },
          },
          {
            "@type": "Question",
            name: "Do you offer local car rental and full day cabs in Sri City?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Local car rental packages of 4hr/40km, 8hr/80km and 12hr/120km are available for Sri City, Tada and Sullurpet — ideal for industrial visits, Krea events and temple tours." },
          },
          {
            "@type": "Question",
            name: "Is the MGR Chennai Central to Sri City transfer safe for kids and female travellers?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Our Safe Family Transfer includes verified driver photo, OTP-verified pickup at Platform 1 with name placard, live trip share to family, child seat on request, SOS button and a 24×7 family helpline. Female drivers available on advance request." },
          },
          {
            "@type": "Question",
            name: "How far is Sri City from Chennai Airport (MAA)?",
            acceptedAnswer: { "@type": "Answer", text: "Sri City is approximately 70–95 km from Chennai International Airport via NH16. Travel time is 2 hr to 2 hr 30 min depending on traffic." },
          },
          {
            "@type": "Question",
            name: "How far is Sri City from Chennai MGR Central Railway Station?",
            acceptedAnswer: { "@type": "Answer", text: "MGR Chennai Central is about 70 km from Sri City via NH16. Our airport-style meet-and-greet at Platform 1 takes 2 hr 15 min door-to-door." },
          },
          {
            "@type": "Question",
            name: "Are CNG and diesel pumps available on the Chennai–Sri City route?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. THINK Gas CNG station is inside Sri City; additional CNG outlets exist at Ponneri and Gummidipoondi. HP, IOC and BPCL diesel/petrol pumps are spaced every 8–10 km along NH16." },
          },
          {
            "@type": "Question",
            name: "Which hotels and lodges in Sri City / Tada do you pick up from?",
            acceptedAnswer: { "@type": "Answer", text: "We pick up from Sri City Mango Resort, ILARA Hotels & Spa Tada, Monarch Express, AP Tourism Hotel, Hotel SRM Grandeurs, KVR Residency, Hotel Maurya Sullurpet, OYO lodges and Krea University Guest House." },
          },
          {
            "@type": "Question",
            name: "Do you offer monthly corporate packages for Sri City industrial park?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Monthly sedan / SUV packages with GST invoice are available for Isuzu, Colgate, Pepsi, Cadbury, Alstom and other Sri City SEZ employees commuting from Chennai." },
          },
          {
            "@type": "Question",
            name: "Can I book a drop taxi during an ISRO launch day at Sriharikota?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. We run launch-day shuttle packages from Chennai to the Sriharikota viewing gallery; advance booking is recommended as demand is high." },
          },
          {
            "@type": "Question",
            name: "What payment modes are accepted for Sri City taxi bookings?",
            acceptedAnswer: { "@type": "Answer", text: "Cash, UPI (GPay/PhonePe/Paytm), credit/debit cards and net banking. GST invoices are issued for corporate trips." },
          },
          {
            "@type": "Question",
            name: "What is your cancellation policy for Sri City cabs?",
            acceptedAnswer: { "@type": "Answer", text: "Free cancellation up to 6 hours before pickup. 25% charge between 3–6 hours, 50% within 3 hours, 100% for no-shows." },
          },
          {
            "@type": "Question",
            name: "Is night cab service available from Tada to Chennai?",
            acceptedAnswer: { "@type": "Answer", text: "Yes — 24×7 night taxi service is available from Sri City and Tada to Chennai Airport and city. A 10–20% night surcharge applies between 10 PM and 6 AM." },
          },
          {
            "@type": "Question",
            name: "Do you provide pickup from Sullurpet Railway Station?",
            acceptedAnswer: { "@type": "Answer", text: "Yes. Sullurpet station is only 10 km from Sri City. Our cab waits at the station with a name placard for passengers arriving by Tirupati / Howrah-bound trains." },
          },
        ],
      },
    ],
  };

  const faqNode = schemaGraph["@graph"].find(
    (n: Record<string, unknown>) => n["@type"] === "FAQPage",
  ) as { mainEntity: Array<{ name: string; acceptedAnswer: { text: string } }> };
  const faqs = faqNode.mainEntity.map((q) => ({
    question: q.name,
    answer: q.acceptedAnswer.text,
  }));

  const stations = [
    { name: "MGR Chennai Central", distance: "70 km", time: "2 hr 15 min", note: "Meet & greet at Platform 1" },
    { name: "Tambaram Railway Station", distance: "115 km", time: "3 hr", note: "Via GST Road + ORR" },
    { name: "Sullurupeta Railway Station", distance: "10 km", time: "20 min", note: "Closest station to Sri City" },
    { name: "Gummidipoondi Station", distance: "38 km", time: "55 min", note: "EMU connectivity to Chennai" },
    { name: "Renigunta Junction (Tirupati)", distance: "115 km", time: "2 hr 30 min", note: "Via NH16 + NH71" },
  ];

  const attractions = [
    { name: "Pulicat Lake Bird Sanctuary", distance: "22 km", best: "Nov–Feb (flamingos)" },
    { name: "Nelapattu Bird Sanctuary", distance: "20 km", best: "Oct–Mar" },
    { name: "Sri Kalahasti Temple", distance: "55 km", best: "Rahu-Ketu pooja, year-round" },
    { name: "Sriharikota (ISRO SHAR)", distance: "18 km", best: "Launch days with passes" },
    { name: "Tada Falls (Ubbalamadugu)", distance: "30 km", best: "Aug–Jan trekking" },
  ];

  const hotels = [
    { name: "Sri City Mango Resort", band: "₹3,500–₹6,000" },
    { name: "ILARA Hotels & Spa, Tada", band: "₹3,800–₹7,500" },
    { name: "Monarch Express Sri City", band: "₹2,800–₹4,500" },
    { name: "AP Tourism Hotel, Tada", band: "₹1,800–₹3,200" },
    { name: "Big Stay Tada", band: "₹1,500–₹2,800" },
    { name: "Swathi Residency, Tada", band: "₹1,400–₹2,500" },
    { name: "Hotel SRM Grandeurs, Tada", band: "₹2,200–₹3,800" },
    { name: "Hotel Smart City Park Inn", band: "₹2,500–₹4,000" },
    { name: "Hotel Yoon Stay, Tada", band: "₹1,600–₹2,800" },
    { name: "Hotel Courtyard By Yuhi", band: "₹2,800–₹4,500" },
    { name: "Hotel KVR Residency", band: "₹1,500–₹2,600" },
    { name: "Hotel Maurya, Sullurpet", band: "₹1,200–₹2,200" },
    { name: "OYO Tada Lodges (multiple)", band: "₹900–₹1,800" },
    { name: "Krea University Guest House", band: "On-campus invite only" },
  ];

  const fuel = [
    { name: "THINK Gas CNG Station — Sri City", type: "CNG", km: "Inside SEZ" },
    { name: "HPCL Pump — Gummidipoondi", type: "Petrol/Diesel", km: "NH16, 38 km from Sri City" },
    { name: "IOC Pump — Tada Toll", type: "Petrol/Diesel", km: "NH16, 5 km" },
    { name: "BPCL Pump — Sullurpet Bypass", type: "Petrol/Diesel", km: "12 km" },
    { name: "IOC CNG — Ponneri", type: "CNG", km: "NH16, 55 km towards Chennai" },
  ];

  return (
    <>
      <SEOHead path="/sri-city" dateModified={today} />
      <Helmet>
        <title>Sri City Cabs | Tada Taxi | Chennai → Sri City 24×7</title>
        <meta
          name="description"
          content="Cabs in Sri City & Tada near you — drop taxi, one way taxi, outstation cabs, full day local car rental & safe MGR Central transfers for kids & families. Book 24×7."
        />
        <meta
          name="keywords"
          content="cabs in sri city, cabs in tada, taxi service in sri city, cabs from sri city to chennai, cabs near me sri city, local car rental sri city, car travels in sri city, drop taxi sri city, full day cabs tada, outstation cabs sri city, one way taxi sri city, krea university cab, chennai mgr central to sri city taxi"
        />
        <meta property="og:title" content="Sri City Cabs | Tada Taxi | Chennai → Sri City 24×7" />
        <meta
          property="og:description"
          content="Drop taxi, one way & outstation cabs in Sri City & Tada. Safe MGR Central transfers for families. 24×7 booking."
        />
        <meta property="og:url" content="https://cabschennai.in/sri-city" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sri City Cabs | Tada Taxi | Chennai → Sri City" />
        <meta
          name="twitter:description"
          content="Drop taxi, local car rental & MGR Central safe-family transfers. From ₹2,800."
        />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(schemaGraph)}</script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <PageStickyNav
          breadcrumbs={[{ label: "Sri City" }]}
          shareUrl="https://cabschennai.in/sri-city"
          shareTitle="Sri City Cabs | Tada Taxi | Chennai → Sri City"
          shareDescription="Drop taxi, one way & outstation cabs in Sri City & Tada. Safe MGR Central transfers."
        />

        <main>
          {/* Hero */}
          <section className="bg-gradient-to-r from-primary/10 to-secondary/10 py-12">
            <div className="container px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
                Cabs in <span className="text-primary">Sri City &amp; Tada</span> — Chennai ↔ Sri City Taxi
              </h1>
              <p className="text-center text-lg text-muted-foreground max-w-3xl mx-auto" style={{ textAlign: "justify" }}>
                City Cabs Chennai operates a full taxi service in Sri City covering cabs in Tada, drop taxi, one way taxi, full day
                cabs, outstation cabs and local car rental. From Krea University students to Sri City SEZ employees and families
                visiting Sriharikota, our verified fleet of sedans, SUVs and tempo travellers is dispatched 24×7 — including a
                dedicated safe-family transfer between <strong>MGR Chennai Central</strong> and Sri City for kids, senior parents
                and female travellers. For fixed Chennai → Sri City route fares, see our&nbsp;
                <Link to="/chennai-to-sri-city-taxi" className="text-primary underline">
                  Chennai to Sri City taxi
                </Link>{" "}
                page.
              </p>
            </div>
          </section>

          <section className="container px-4 py-10 space-y-8">
            {/* Top services — keyword cluster */}
            <Card id="services">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-6 w-6 text-primary" /> Top Cab Services in Sri City &amp; Tada
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-3 text-muted-foreground" style={{ textAlign: "justify" }}>
                <p>
                  Looking for <strong>cabs near me in Sri City</strong>? We are the most trusted <strong>taxi service in Sri City</strong>
                  with quick dispatch across Tada, Sullurpet and the Sri City SEZ. Our drivers know every gate of the industrial park,
                  every Krea University residence and the safest detours around the Pulicat backwaters.
                </p>
                <p>
                  Choose from <strong>drop taxi</strong> and <strong>one way taxi</strong> for budget-friendly travel,{" "}
                  <strong>full day cabs</strong> for industrial audits and temple circuits, or <strong>outstation cabs</strong> to
                  Tirupati, Bangalore and Vijayawada. Need a chauffeur for a day? Our <strong>local car rental</strong> packages
                  (4hr/40km, 8hr/80km, 12hr/120km) cover all of Tada and Sri City. For visitors arriving from abroad, our{" "}
                  <strong>car travels in Sri City</strong> covers MAA airport pickup with multilingual drivers (English, Hindi, Tamil, Telugu).
                </p>
              </CardContent>
            </Card>

            {/* Safe family transfer — highlight */}
            <Card id="safe-family" className="border-2 border-primary/40">
              <CardHeader className="bg-gradient-to-r from-primary/15 to-secondary/10">
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-6 w-6 text-primary" /> Chennai MGR Central ↔ Sri City — Safe Family Transfer
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground" style={{ textAlign: "justify" }}>
                  Sending your child to Krea University, picking up senior parents arriving on the Howrah Mail, or coordinating a solo
                  female traveller's late-night arrival at MGR Chennai Central? Our <strong>Safe Family Transfer</strong> is purpose-built
                  for it — every booking is shadowed by a 24×7 family helpline and live trip share so you can watch the journey from
                  pickup at Platform 1 all the way to the Sri City gate.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <ul className="space-y-2">
                    <li className="flex gap-2"><ShieldCheck className="h-4 w-4 text-primary mt-1" /><span><strong>Verified driver photo &amp; ID</strong> shared 30 min before pickup</span></li>
                    <li className="flex gap-2"><Baby className="h-4 w-4 text-primary mt-1" /><span>Free <strong>child safety seat</strong> on request; booster for ages 5–12</span></li>
                    <li className="flex gap-2"><Phone className="h-4 w-4 text-primary mt-1" /><span><strong>OTP-verified pickup</strong> at Chennai Central Platform 1 with name placard</span></li>
                    <li className="flex gap-2"><MapPin className="h-4 w-4 text-primary mt-1" /><span><strong>Live GPS trip share</strong> link auto-sent to up to 3 family contacts</span></li>
                  </ul>
                  <ul className="space-y-2">
                    <li className="flex gap-2"><ShieldCheck className="h-4 w-4 text-primary mt-1" /><span><strong>Female driver available</strong> on 24-hr advance booking</span></li>
                    <li className="flex gap-2"><ShieldCheck className="h-4 w-4 text-primary mt-1" /><span>In-app <strong>SOS button</strong> dialling 112 + our control room</span></li>
                    <li className="flex gap-2"><Clock className="h-4 w-4 text-primary mt-1" /><span><strong>24×7 family helpline</strong> +91 84282 97982</span></li>
                    <li className="flex gap-2"><Car className="h-4 w-4 text-primary mt-1" /><span>Door-step drop at Krea hostel / Sri City SEZ gate</span></li>
                  </ul>
                </div>
                <div className="bg-muted p-3 rounded text-sm">
                  <strong>Fixed fare from MGR Chennai Central:</strong> Sedan ₹3,000 · SUV ₹4,800 · Tempo Traveller ₹7,500 (one-way, tolls extra).
                </div>
              </CardContent>
            </Card>

            {/* Railway station connectivity */}
            <Card id="stations">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Train className="h-6 w-6 text-primary" /> Railway Station Connectivity to Sri City
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-2">Station</th>
                      <th className="text-left p-2">Distance</th>
                      <th className="text-left p-2">Drive Time</th>
                      <th className="text-left p-2">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stations.map((s) => (
                      <tr key={s.name} className="border-b">
                        <td className="p-2 font-medium">{s.name}</td>
                        <td className="p-2">{s.distance}</td>
                        <td className="p-2">{s.time}</td>
                        <td className="p-2 text-muted-foreground">{s.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>

            {/* About Sri City */}
            <Card id="about-sri-city">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-6 w-6 text-primary" /> About Sri City, Tada — Andhra Pradesh
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <p className="text-muted-foreground" style={{ textAlign: "justify" }}>
                  Sri City is a 7,200-acre integrated business city at Tada in the Tirupati district of Andhra Pradesh, just across
                  the Tamil Nadu border. With 200+ multinational manufacturers (Isuzu, Colgate-Palmolive, PepsiCo, Cadbury, Alstom,
                  Kobelco) and Krea University as its academic anchor, Sri City has become one of South India's most important
                  industrial-education clusters. Reference:{" "}
                  <a href="https://www.sricity.in" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    sricity.in
                  </a>{" "}
                  and{" "}
                  <a href="https://en.wikipedia.org/wiki/Sri_City" target="_blank" rel="noopener noreferrer" className="text-primary underline">
                    Wikipedia
                  </a>.
                </p>
                <p className="text-muted-foreground" style={{ textAlign: "justify" }}>
                  The township is well-connected via <strong>NH16 (Grand Northern Trunk Road)</strong> — 70 km to Chennai MGR Central,
                  10 km to Sullurpet station, and 18 km to ISRO's Sriharikota launch range. City Cabs Chennai runs structured shuttles,
                  drop taxis and corporate packages along this corridor every single day.
                </p>
              </CardContent>
            </Card>

            {/* Local attractions */}
            <Card id="attractions">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Landmark className="h-6 w-6 text-primary" /> Local Attractions near Sri City
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {attractions.map((a) => (
                    <div key={a.name} className="border rounded-lg p-4">
                      <h3 className="font-semibold">{a.name}</h3>
                      <p className="text-sm text-muted-foreground">{a.distance} from Sri City</p>
                      <p className="text-xs text-muted-foreground mt-1">Best time: {a.best}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Hotels & Lodges */}
            <Card id="hotels">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Hotel className="h-6 w-6 text-primary" /> Hotels &amp; Lodges in Sri City / Tada (Pickup &amp; Drop)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                  {hotels.map((h) => (
                    <div key={h.name} className="border rounded p-3">
                      <p className="font-medium">{h.name}</p>
                      <p className="text-muted-foreground text-xs">{h.band}/night</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-4">
                  All listed properties are regular pickup points. Compare more options on our{" "}
                  <Link to="/hotel-comparison" className="text-primary underline">hotel comparison</Link> page.
                </p>
              </CardContent>
            </Card>

            {/* Shopping, Banks & ATMs */}
            <Card id="shopping-banks">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <ShoppingBag className="h-6 w-6 text-primary" /> Shopping, Banks &amp; ATMs
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><ShoppingBag className="h-4 w-4 text-primary" /> Shopping &amp; Malls</h3>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Sri City Plaza (in-SEZ retail)</li>
                    <li>• Tada Weekly Market (Sundays)</li>
                    <li>• Sullurpet Main Bazaar</li>
                    <li>• Reliance Smart Bazaar — Sullurpet</li>
                    <li>• D-Mart Ponneri (en-route to Chennai)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 flex items-center gap-2"><Banknote className="h-4 w-4 text-primary" /> Banks &amp; ATMs</h3>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• SBI — Tada &amp; Sullurpet branches</li>
                    <li>• ICICI Bank — Sullurpet</li>
                    <li>• HDFC Bank — Tada</li>
                    <li>• Axis Bank ATM — Sri City North Gate</li>
                    <li>• Andhra Bank / Union Bank — Sullurpet</li>
                    <li>• Indian Bank ATM — inside Krea campus</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Fuel & CNG */}
            <Card id="fuel">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Fuel className="h-6 w-6 text-primary" /> Fuel, Diesel &amp; CNG Stations en-route
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-3 text-sm">
                  {fuel.map((f) => (
                    <div key={f.name} className="border rounded p-3">
                      <p className="font-medium">{f.name}</p>
                      <p className="text-xs text-muted-foreground">{f.type} · {f.km}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Pricing */}
            <Card id="pricing">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Car className="h-6 w-6 text-primary" /> Sri City &amp; Tada Cab Tariff
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">Sedan One-Way</h3><p className="text-2xl font-bold">₹2,800–₹3,300</p><p className="text-xs text-muted-foreground">Dzire, Etios, Aura</p></div>
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">SUV One-Way</h3><p className="text-2xl font-bold">₹4,800–₹5,800</p><p className="text-xs text-muted-foreground">Innova, Ertiga, XUV</p></div>
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">Sedan Round Trip</h3><p className="text-2xl font-bold">₹4,500</p><p className="text-xs text-muted-foreground">Same-day return</p></div>
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">SUV Round Trip</h3><p className="text-2xl font-bold">₹6,600</p><p className="text-xs text-muted-foreground">Same-day return</p></div>
                </div>
                <p className="text-xs text-muted-foreground">Tolls (~₹150) extra. Night surcharge 10–20% between 10 PM–6 AM. GST invoice on request.</p>
              </CardContent>
            </Card>

            {/* Pickup points */}
            <Card id="pickup-points">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle>Popular Pickup &amp; Drop Points</CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid md:grid-cols-2 gap-6 text-sm text-muted-foreground">
                <div>
                  <h3 className="font-semibold mb-2 text-primary">Chennai Pickup</h3>
                  <ul className="space-y-1">
                    <li>• Chennai International Airport (T1/T4)</li>
                    <li>• MGR Chennai Central Railway Station</li>
                    <li>• Tambaram &amp; Egmore stations</li>
                    <li>• All Chennai localities</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold mb-2 text-primary">Sri City Drop</h3>
                  <ul className="space-y-1">
                    <li>• Krea University campus &amp; hostels</li>
                    <li>• Sri City SEZ (North, South &amp; DTA zones)</li>
                    <li>• Tada town &amp; Sullurpet bus stand</li>
                    <li>• Sriharikota viewing gallery</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* FAQ */}
            <Card id="sri-city-faq">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle>Frequently Asked Questions — Sri City Cabs</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq: { question: string; answer: string }, i: number) => (
                    <AccordionItem key={i} value={`faq-${i}`}>
                      <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            {/* CTA */}
            <div className="text-center space-y-4 py-6">
              <h2 className="text-2xl md:text-3xl font-bold">Book your Sri City cab in 30 seconds</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto" style={{ textAlign: "justify" }}>
                From a quick drop taxi to a monthly corporate package — call, WhatsApp or book online. Safe, GPS-tracked and available
                across Sri City, Tada and Sullurpet 24×7.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Button asChild size="lg" className="bg-gradient-to-r from-primary to-secondary min-h-12">
                  <a href="tel:+918428297982"><Phone className="mr-2 h-5 w-5" />Call +91 84282 97982</a>
                </Button>
                <Button asChild size="lg" className="bg-green-600 hover:bg-green-700 min-h-12">
                  <a href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="mr-2 h-5 w-5" />WhatsApp Booking
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline" className="min-h-12">
                  <Link to="/chennai-to-sri-city-taxi"><Car className="mr-2 h-5 w-5" />See route fares</Link>
                </Button>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}><Footer /></Suspense>
      </div>
    </>
  );
};

export default SriCity;
