import { SRI_CITY_HERO } from "@/data/sriCityHero";
import { SRI_CITY_AIRPORT_TIME_ANSWER } from "@/data/sriCityAirportFacts";
import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import { sriCityNelloreLeg } from "@/data/clusterLegFacts";
import PageStickyNav from "@/components/PageStickyNav";
import { InterstateNoticeBanner } from "@/components/InterstateNoticeBanner";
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
import QueryIntentBlock from "@/components/seo/QueryIntentBlock";
import CorridorLinkMesh from "@/components/seo/CorridorLinkMesh";
import { sriCityIntent } from "@/data/clusterQueryIntent";
import { serializeGraph } from "@/lib/schemaSerializer";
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
            minPrice: "3000",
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
            acceptedAnswer: { "@type": "Answer", text: "Fixed all-inclusive one-way fares (toll, permit, GST, parking and driver bata included) apply between Sri City and Chennai Airport, MGR Chennai Central or Koyambedu CMBT — Sedan ₹3,000, SUV ₹4,500, Innova Crysta ₹5,500, Tempo Traveller ₹10,500 — and Kilambakkam Bus Stand — Sedan ₹3,500, SUV ₹5,500, Innova Crysta ₹6,000, Tempo Traveller ₹11,500. Other Chennai pickups are priced per km with toll and permit at actuals. Round-trip outstation cabs start at ₹4,500 sedan / ₹6,600 SUV." },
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
            acceptedAnswer: { "@type": "Answer", text: `${SRI_CITY_AIRPORT_TIME_ANSWER} Fixed all-inclusive fares: sedan ₹3,000, SUV ₹4,500 and Innova Crysta ₹5,500.` },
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
            acceptedAnswer: { "@type": "Answer", text: "Yes. Sullurpet station is only 25 km from Sri City. Our cab waits at the station with a name placard for passengers arriving by Tirupati / Howrah-bound trains." },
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
    { name: "Tambaram Railway Station", distance: "115 km", time: "2 hr 45 min", note: "Via GST Road + ORR" },
    { name: "Sullurupeta Railway Station", distance: "25 km", time: "45 min", note: "Closest station to Sri City" },
    { name: "Gummidipoondi Station", distance: "32 km", time: "45 min", note: "EMU connectivity to Chennai" },
    { name: "Renigunta Junction (Tirupati)", distance: "115 km", time: "2 hr 30 min", note: "Via NH16 + NH71" },
  ];

  const attractions = [
    { name: "Pulicat Lake Bird Sanctuary", distance: "35 km", best: "Nov–Feb (flamingos)" },
    { name: "Nelapattu Bird Sanctuary", distance: "40 km", best: "Oct–Mar" },
    { name: "Sri Kalahasti Temple", distance: "55 km", best: "Rahu-Ketu pooja, year-round" },
    { name: "Sriharikota (ISRO SHAR)", distance: "45 km", best: "Launch days with passes" },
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
        <title>Chennai to Sri City Taxi ₹15/km | 24/7 Cab · Krea, Tada</title>
        <meta
          name="description"
          content="Sri City cab: Sedan ₹15/km, SUV ₹22/km. MAA transfer: 90 km, about 2 hours 30 minutes via NH16; sedan ₹3,000 all-inclusive."
        />
        <meta
          name="keywords"
          content="chennai to sri city taxi, chennai to sri city cab, sri city corporate cab, sri city to chennai airport taxi, krea university cab, cabs in tada, tada to chennai taxi, sri city cab service, drop taxi sri city, chennai sri city distance"
        />
        <meta property="og:title" content="Chennai to Sri City Taxi ₹15/km | 24/7 Cab · Krea, Tada" />
        <meta
          property="og:description"
          content="Sri City cab: Sedan ₹15/km, SUV ₹22/km. MAA transfer: 90 km, about 2 hours 30 minutes via NH16; sedan ₹3,000 all-inclusive."
        />
        <meta property="og:url" content="https://cabschennai.in/sri-city" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Chennai to Sri City Taxi ₹15/km | 24/7 Cab" />
        <meta
          name="twitter:description"
          content="Drop taxi, local car rental & MGR Central safe-family transfers. From ₹3,000."
        />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        <script type="application/ld+json">{serializeGraph(schemaGraph)}</script>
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
                {SRI_CITY_HERO.introBefore}
                <strong>{SRI_CITY_HERO.introStrong}</strong>
                {SRI_CITY_HERO.introMiddle}
                <Link to={SRI_CITY_HERO.linkHref} className="text-primary underline">
                  {SRI_CITY_HERO.linkText}
                </Link>
                {SRI_CITY_HERO.introAfter}
              </p>
            </div>
          </section>

          <div className="container px-4 pt-4">
            <InterstateNoticeBanner pickup="Chennai Airport" drop="Sri City" />
          </div>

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
                <p data-gummidipoondi-distance>
                  <Link to="/gummidipoondi" className="text-primary hover:underline">Gummidipoondi</Link> ↔ Sri City: 32 km.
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
                  <strong>Fixed fare from MGR Chennai Central (MAS):</strong> Sedan ₹3,000 · SUV ₹4,500 · Innova Crysta ₹5,500 · Tempo Traveller ₹10,500 (one-way, all-inclusive of toll, permit, GST, parking and driver bata).<br /><strong>Koyambedu CMBT:</strong> Sedan ₹3,000 · SUV ₹4,500 · Innova Crysta ₹5,500 · Tempo Traveller ₹10,500. <strong>Kilambakkam Bus Stand:</strong> Sedan ₹3,500 · SUV ₹5,500 · Innova Crysta ₹6,000 · Tempo Traveller ₹11,500. Same fares in both directions, all-inclusive.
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
                  25 km to Sullurpet station, and 18 km to ISRO's Sriharikota launch range. City Cabs Chennai runs structured shuttles,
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
                  <Car className="h-6 w-6 text-primary" /> Sri City &amp; Tada&nbsp; to Chennai Cab Tariff
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">Sedan One-Way</h3><p className="text-2xl font-bold">₹3,000</p><p className="text-xs text-muted-foreground">Dzire, Etios, Aura</p></div>
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">SUV One-Way</h3><p className="text-2xl font-bold">₹4,500</p><p className="text-xs text-muted-foreground">Innova, Ertiga, XUV</p></div>
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">Sedan Round Trip</h3><p className="text-2xl font-bold">₹4,500</p><p className="text-xs text-muted-foreground">Same-day return</p></div>
                  <div className="border rounded-lg p-4"><h3 className="font-semibold text-primary mb-1">SUV Round Trip</h3><p className="text-2xl font-bold">₹6,600</p><p className="text-xs text-muted-foreground">Same-day return</p></div>
                </div>
                <p className="text-xs text-muted-foreground">One-way airport/Chennai transfer fares are inclusive of all charges — no hidden charges. Night surcharge 10–20% between 10 PM–6 AM. GST invoice on request.</p>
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

            {/* Currently Active Industries — GSC "sri city companies list" cluster */}
            <Card id="active-industries">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-6 w-6 text-primary" /> Currently Active Sri City Employers We Serve
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-3">
                <p className="text-sm text-muted-foreground" style={{ textAlign: "justify" }}>
                  Sri City hosts 200+ operational manufacturers across electronics, personal-care, FMCG, auto, building materials and pharma. Below are the currently operational employers we handle regular corporate, shift, vendor and visitor transport for. For the authoritative live tenant list, refer to <a href="https://www.sricity.in" target="_blank" rel="noopener noreferrer" className="text-primary underline">sricity.in</a>.
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 text-sm">
                  {[
                    { c: "Kimberly-Clark", g: "North Gate", pk: "Sri City Business Centre", note: "General & 2-shift · SUV recommended" },
                    { c: "Daikin", g: "North Gate", pk: "Daikin visitor lobby", note: "Vendor visits · Innova Crysta" },
                    { c: "Daikin Aluminium", g: "North Gate", pk: "Plant-2 gate", note: "Supplier drops · Sedan" },
                    { c: "LG Electronics", g: "North Gate", pk: "LG main lobby", note: "Executive visits · Crysta" },
                    { c: "PepsiCo", g: "South Gate", pk: "PepsiCo bottling visitor bay", note: "Shift transport · Tempo Traveller" },
                    { c: "Kellogg's", g: "South Gate", pk: "Kellogg's plant lobby", note: "Vendor & audit · Sedan/SUV" },
                    { c: "Panasonic", g: "North Gate", pk: "Panasonic gate 2", note: "Shift & vendor · SUV" },
                    { c: "Havells", g: "North Gate", pk: "Havells cable-plant lobby", note: "Vendor visits · Sedan" },
                    { c: "Blue Star", g: "North Gate", pk: "Blue Star plant", note: "Executive · Crysta" },
                    { c: "Thermax Limited", g: "North Gate", pk: "Thermax plant lobby", note: "Vendor audits · SUV" },
                    { c: "PG Technoplast", g: "South Gate", pk: "PG Technoplast lobby", note: "Shift transport · Tempo" },
                    { c: "Solum India Hightech", g: "South Gate", pk: "Solum plant lobby", note: "Vendor · Sedan" },
                    { c: "Isuzu Motors", g: "North Gate", pk: "Isuzu main lobby", note: "Expat leadership · Crysta" },
                    { c: "Colgate-Palmolive", g: "South Gate", pk: "Colgate plant gate", note: "Shift transport · SUV" },
                    { c: "Mondelez / Cadbury", g: "South Gate", pk: "Mondelez lobby", note: "Vendor & visitor · Sedan" },
                    { c: "Hero MotoCorp", g: "North Gate", pk: "Hero plant lobby", note: "Executive · Crysta" },
                    { c: "Alstom", g: "North Gate", pk: "Alstom rolling-stock lobby", note: "Expat & vendor · Crysta" },
                    { c: "Kobelco", g: "North Gate", pk: "Kobelco plant", note: "Japanese expat leadership · Crysta" },
                    { c: "Armwest", g: "South Gate", pk: "Armwest plant", note: "Vendor · Sedan" },
                  ].map((i) => (
                    <div key={i.c} className="border rounded p-3">
                      <p className="font-semibold">{i.c}</p>
                      <p className="text-xs text-muted-foreground">{i.g} · Pickup: {i.pk}</p>
                      <p className="text-xs text-muted-foreground mt-1">{i.note}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground">
                  Sector mix: Electronics &amp; appliances (LG, Panasonic, Havells, Blue Star, Solum), Auto (Isuzu, Hero MotoCorp, Kobelco, Alstom), FMCG &amp; personal care (Kimberly-Clark, Colgate, PepsiCo, Kellogg's, Mondelez, Cadbury), HVAC &amp; industrial (Daikin, Daikin Aluminium, Thermax), Plastics &amp; components (PG Technoplast, Armwest).
                </p>
              </CardContent>
            </Card>

            {/* Educational Institutions — Krea, IIIT, IFMR, Accord, Chinmaya */}
            <Card id="education">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="h-6 w-6 text-primary" /> Educational Institutions inside &amp; around Sri City
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4 text-sm">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border rounded p-4">
                    <p className="font-semibold">KREA University, Sri City</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Liberal-arts &amp; interwoven MBA university, Sri City campus (PIN 517646). Chennai admin/head office: <strong>KREA University, Alwarpet, Chennai</strong>. We handle regular Sri City ↔ Alwarpet HO shuttles (90 km · 2 hr 20 min · Sedan ₹3,000), MAA airport transfers for parents &amp; international students, and safe MGR Central pickups for first-year arrivals.
                    </p>
                  </div>
                  <div className="border rounded p-4">
                    <p className="font-semibold">IIIT Sri City, Chittoor</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Indian Institute of Information Technology Sri City — IIIT-DM institute of national importance. Located inside Sri City near the Business Centre. Weekend Chennai runs (₹3,000 sedan), Tirupati Airport transfers (115 km · ₹3,200) and campus placement fleet on request.
                    </p>
                  </div>
                  <div className="border rounded p-4">
                    <p className="font-semibold">IFMR (Institute for Financial Management and Research)</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      IFMR Graduate School of Business, part of KREA University, on the Sri City campus. Faculty and visiting-industry transfers between Chennai (Nungambakkam / Alwarpet) and Sri City are handled with Crysta or SUV; MAA airport pickup for visiting professors on flight-tracked bookings.
                    </p>
                  </div>
                  <div className="border rounded p-4">
                    <p className="font-semibold">Chinmaya Vidyalaya, Sri City</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      CBSE school serving Sri City families and employees' children. Verified-driver school-run transport on request, plus safe weekend Chennai / Tirupati family cabs. Child seat available.
                    </p>
                  </div>
                  <div className="border rounded p-4">
                    <p className="font-semibold">Accord School, Sri City</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      International-curriculum school inside Sri City. Parent-teacher meeting cabs, school-event Tempo Traveller (12-seat) and after-school Chennai / airport transfers.
                    </p>
                  </div>
                  <div className="border rounded p-4">
                    <p className="font-semibold">MMA (Madras Management Association) — Sri City chapter</p>
                    <p className="text-muted-foreground text-xs mt-1">
                      Executive-education and industry-connect programmes between Chennai and Sri City. Delegate transport in SUV / Tempo for MMA events, corporate speaker pickups from MAA and Chennai Egmore.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Reverse-Intent Matrix — Sri City → Chennai destinations (GSC 3.8k impr cluster) */}
            <Card id="sri-city-to-chennai">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" /> Sri City to Chennai — Distance, Drive Time &amp; Recommended Vehicle
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 overflow-x-auto">
                <p className="text-sm text-muted-foreground mb-3" style={{ textAlign: "justify" }}>
                  The reverse leg — Sri City → Chennai city, metros, bus terminals and airports — is one of our most booked corridors. Distances are from Sri City Main Gate via NH-16; add 10–15 min from KREA University or from Sri City South Gate.
                </p>
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-2">Sri City → Destination</th>
                      <th className="text-left p-2">Distance</th>
                      <th className="text-left p-2">Drive Time</th>
                      <th className="text-left p-2">Recommended</th>
                      <th className="text-left p-2">Ideal Pickup</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["MGR Chennai Central", "70 km", "2 hr", "Sedan / SUV", "3 hr before train"],
                      ["Chennai Egmore", "75 km", "2 hr 10 min", "Sedan", "3 hr before train"],
                      ["Chennai Airport (MAA)", "90 km", "about 2 hours 30 minutes", "Sedan / SUV", "4 hr before flight"],
                      ["Tirupati (Renigunta) Airport", "115 km", "2 hr 30 min", "Sedan / SUV", "3 hr before flight"],
                      ["Tambaram", "115 km", "2 hr 45 min", "SUV", "3 hr before train"],
                      ["Kilambakkam Bus Terminus", "120 km", "2 hr 45 min", "SUV", "2.5 hr before bus"],
                      ["Koyambedu CMBT", "75 km", "2 hr 15 min", "Sedan", "2.5 hr before bus"],
                      ["Madhavaram Bus Hub", "60 km", "1 hr 40 min", "Sedan", "2 hr before bus"],
                      ["Perambur", "70 km", "1 hr 55 min", "Sedan", "As required"],
                      ["Anna Nagar", "70 km", "2 hr", "Sedan", "As required"],
                      ["Alandur Metro", "85 km", "2 hr 20 min", "Sedan", "Off-peak"],
                      ["Wimco Nagar Metro", "75 km", "1 hr 45 min", "Sedan", "Off-peak"],
                      ["KREA HO — Alwarpet, Chennai", "78 km", "2 hr 20 min", "Sedan / Crysta", "Off-peak"],
                    ].map((r) => (
                      <tr key={r[0]} className="border-b">
                        <td className="p-2 font-medium">{r[0]}</td>
                        <td className="p-2">{r[1]}</td>
                        <td className="p-2">{r[2]}</td>
                        <td className="p-2">{r[3]}</td>
                        <td className="p-2 text-muted-foreground">{r[4]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="text-xs text-muted-foreground mt-3">
                  Tip: For 4–8 AM MAA international departures, book the Sri City pickup by 12:00–3:00 AM so you reach Terminal 4 with a 2.5 hr pre-flight buffer.
                </p>
              </CardContent>
            </Card>

            {/* Airport options — MAA vs Tirupati (TIR/Renigunta) */}
            <Card id="airport-options">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" /> Nearest Airports to Sri City — MAA vs Tirupati (Renigunta)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 grid md:grid-cols-2 gap-4 text-sm">
                <div className="border rounded p-4">
                  <p className="font-semibold">Chennai International Airport (MAA)</p>
                  <p className="text-xs text-muted-foreground mt-1">90 km · 2 hr 15 min via NH-16 + ORR</p>
                  <p className="text-xs text-muted-foreground mt-2">Widest domestic &amp; international connectivity, best for long-haul, Middle East, South-East Asia and metro flights. Sedan ₹3,000 / SUV ₹4,500 all-inclusive.</p>
                </div>
                <div className="border rounded p-4">
                  <p className="font-semibold">Tirupati International Airport (TIR / Renigunta)</p>
                  <p className="text-xs text-muted-foreground mt-1">115 km · 2 hr 30 min via the new Naidupeta–Tirupati National Highway</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    The Naidupeta–Tirupati NH is a modern, grade-separated corridor with minimal traffic signals and largely uninterrupted driving, which shortens the practical travel time versus the older route. Good option for domestic connections to Hyderabad, Bengaluru, Delhi, Mumbai and select international flights. Sedan ₹3,200 / SUV ₹5,000.
                  </p>
                </div>
                <p className="md:col-span-2 text-xs text-muted-foreground">
                  When to choose which: pick <strong>MAA</strong> for international, wide-body, red-eye or unusual carrier routing; pick <strong>TIR</strong> for domestic itineraries where the highway drive time and fare advantage outweigh flight-frequency differences.
                </p>
              </CardContent>
            </Card>

            {/* Port & Logistics connectivity */}
            <Card id="ports">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="h-6 w-6 text-primary" /> Sri City → Ports (Kattupalli, Krishnapatnam, Chennai Port)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-2">Port</th>
                      <th className="text-left p-2">Distance</th>
                      <th className="text-left p-2">Drive Time</th>
                      <th className="text-left p-2">Typical Use</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b"><td className="p-2 font-medium">Kattupalli Port</td><td className="p-2">65 km</td><td className="p-2">1 hr 15 min</td><td className="p-2 text-muted-foreground">Auto &amp; electronics exports, shipping-line supervisor visits</td></tr>
                    <tr className="border-b"><td className="p-2 font-medium">Krishnapatnam Port</td><td className="p-2">95 km</td><td className="p-2">1 hr 45 min</td><td className="p-2 text-muted-foreground">Bulk cargo, coking coal, granite; vendor / expat surveyor runs</td></tr>
                    <tr className="border-b"><td className="p-2 font-medium">Chennai Port</td><td className="p-2">85 km</td><td className="p-2">2 hr 10 min</td><td className="p-2 text-muted-foreground">Containerised electronics/FMCG exports, CHA &amp; freight-forwarder visits</td></tr>
                  </tbody>
                </table>
              </CardContent>
            </Card>

            {/* Regional connectivity — Tada, Sullurupeta, Naidupeta, Gudur, Nellore, Gummidipoondi */}
            <Card id="regional">
              <CardHeader className="bg-gradient-to-r from-primary/5 to-secondary/5">
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-6 w-6 text-primary" /> Regional Connectivity — Tada, Sullurupeta, Nellore, Gummidipoondi
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-2">Route</th>
                      <th className="text-left p-2">Distance</th>
                      <th className="text-left p-2">Drive Time</th>
                      <th className="text-left p-2">Rail / Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ["Sri City ↔ Tada", "12 km", "20 min", "Tada station on Chennai–Vijayawada line"],
                      ["Sri City ↔ Sullurupeta", "25 km", "45 min", "Sullurupeta station; ISRO SHAR gateway"],
                      ["Sri City ↔ Naidupeta", "55 km", "1 hr 35 min", "Naidupeta industrial belt"],
                      ["Sri City ↔ Gudur", "80 km", "2 hr", "Gudur Junction — major SCR hub"],
                      ["Sri City ↔ Nellore", sriCityNelloreLeg.distance, sriCityNelloreLeg.drive, "Nellore Junction; frequent Chennai/Vijayawada trains"],
                      ["Sri City ↔ Gummidipoondi", "32 km", "45 min", "Chennai EMU terminus"],
                    ].map((r) => (
                      <tr key={r[0]} className="border-b">
                        <td className="p-2 font-medium">{r[0]}</td>
                        <td className="p-2">{r[1]}</td>
                        <td className="p-2">{r[2]}</td>
                        <td className="p-2 text-muted-foreground">{r[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>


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

          <CorridorLinkMesh place="Sri City" anchorId="sri-city-corridor-network" />
          <QueryIntentBlock cluster={sriCityIntent} anchorId="sri-city-distance-fare" />
        </main>

        <Suspense fallback={<div className="h-64 bg-card" />}><Footer /></Suspense>
      </div>
    </>
  );
};

export default SriCity;
