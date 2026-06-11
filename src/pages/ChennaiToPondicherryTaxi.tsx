import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  MapPin,
  Clock,
  Car,
  Phone,
  IndianRupee,
  Navigation,
  CheckCircle,
  CreditCard,
  AlertTriangle,
  Globe,
  Utensils,
  ShoppingBag,
  Hotel,
  Wine,
  Flower2,
  Baby,
  TreePine,
  Landmark,
  Waves,
  MessageCircle,
} from "lucide-react";
import RelatedRoutes from "@/components/routes/RelatedRoutes";
import ServiceAreaDistricts from "@/components/routes/ServiceAreaDistricts";
import TrustStrip from "@/components/routes/TrustStrip";
import MobileStickyCTA from "@/components/routes/MobileStickyCTA";
import QuickEnquiryForm from "@/components/routes/QuickEnquiryForm";
import PondyHubNav from "@/components/routes/PondyHubNav";
import PondyGallery, { POND_PHOTOS } from "@/components/routes/PondyGallery";

const Footer = lazy(() => import("@/components/Footer"));

const from = "Chennai";
const to = "Pondicherry";
const distance = "150 km";
const duration = "3 - 3.5 hours";
const sedanFare = "3,200";
const suvFare = "4,500";
const maxiCabFare = "11,600";
const tollCharges = "Included (all-in)";
const slug = "chennai-to-pondicherry-taxi";

const ChennaiToPondicherryTaxi = () => {
  const navigate = useNavigate();
  const pageUrl = `https://cabschennai.in/${slug}`;
  const pageTitle = `Chennai to Pondicherry Taxi ₹3,200 | One Way Drop Cab`;
  const pageDescription = `Chennai to Pondicherry drop taxi from ₹3,200 (Sedan) / ₹4,500 (SUV), all-inclusive. 150 km ECR, ~3.5 hr. 10K+ trips, 4.8★. Book 24/7 — 84282 97982.`;
  const pageKeywords = [
    "Chennai to Pondicherry cab",
    "Chennai to Puducherry taxi",
    "Pondicherry drop taxi",
    "Chennai Pondicherry one way cab",
    "Pondicherry taxi for international travelers",
    "Auroville cab from Chennai",
    "Pichavaram day trip cab",
    "Chidambaram temple taxi from Pondy",
    "Cuddalore cab service",
    "Chennai to Pondicherry SUV fare",
    "Pondicherry tempo traveller",
    "ECR drop taxi Pondicherry",
    "NRI cab booking Pondicherry",
    "weekend taxi Chennai Pondicherry",
    "Chennai airport to Pondicherry taxi",
  ].join(", ");

  const touristSpots = [
    { name: "Promenade Beach (Rock Beach)", icon: Waves, desc: "1.5 km seafront with Gandhi statue, French War Memorial — vehicle-free 6 PM to 7:30 AM." },
    { name: "Auroville & Matrimandir", icon: Landmark, desc: "Universal township founded 1968. Golden Matrimandir meditation chamber — pass required, free entry." },
    { name: "Sri Aurobindo Ashram", icon: Landmark, desc: "Spiritual centre on Rue de la Marine. Open 8 AM – 12 PM, 2 PM – 6 PM. Silent meditation at samadhi." },
    { name: "Paradise Beach (Chunnambar)", icon: Waves, desc: "Reach via 20-min boat ride from Chunnambar boathouse. Boat ₹250 round-trip. Pristine sandy stretch." },
    { name: "French Quarter (White Town)", icon: Landmark, desc: "Mustard-yellow colonial villas, bougainvillea-lined Rue Romain Rolland, Rue Suffren — best for walking tours." },
    { name: "Manakula Vinayagar Temple", icon: Landmark, desc: "300+ year old Ganesha temple with the famous temple elephant Lakshmi. Open 5:45 AM – 12:30 PM, 4 PM – 9:30 PM." },
    { name: "Basilica of the Sacred Heart of Jesus", icon: Landmark, desc: "Gothic-revival church (1908) with 28 stained-glass panels depicting events from Christ's life." },
    { name: "Pondicherry Museum", icon: Landmark, desc: "French colonial artefacts, Chola bronzes, Roman-era pottery from Arikamedu. Closed Mondays." },
    { name: "Bharathi Park (Government Park)", icon: TreePine, desc: "Central park with Aayi Mandapam memorial. Great for evening walks and family picnics." },
    { name: "Serenity Beach", icon: Waves, desc: "10 km north of town — surfing hotspot. Surf schools rent boards from ₹500/hour." },
    { name: "Arikamedu", icon: Landmark, desc: "2,000-year-old Indo-Roman trading port ruins, 7 km south on the banks of Ariyankuppam river." },
    { name: "Botanical Garden", icon: TreePine, desc: "1826-established 22-acre garden with 1,500 plant species and a Japanese-style toy train ride." },
    { name: "Ousteri (Oussudu) Lake", icon: Waves, desc: "Bird sanctuary 10 km west — winter visitors include painted storks, herons, kingfishers." },
    { name: "Immaculate Conception Cathedral", icon: Landmark, desc: "Oldest cathedral (1791), Spanish-style facade, daily mass." },
    { name: "Chunnambar Boat House", icon: Waves, desc: "Backwater cruises, kayaking, jet-ski. Family packages from ₹400." },
  ];

  const nearbyAttractions = [
    {
      title: "Pichavaram Mangrove Forest",
      distance: "55 km from Pondicherry · 1 hr 15 min drive",
      desc: "World's second-largest mangrove forest spread over 1,100 hectares with 4,400+ canals. Boat rides operated by TTDC: rowboat ₹150 (2-person, 30 min), motor-boat ₹750 (8-person, 45 min), large mechanised boat ₹1,500 (15-person, 1 hr). Best season October to February. Ideal half-day side trip from Pondicherry — we offer dedicated Pichavaram cab packages.",
      icon: TreePine,
    },
    {
      title: "Chidambaram Nataraja Temple",
      distance: "65 km from Pondicherry · 1 hr 30 min drive",
      desc: "Ancient temple dedicated to Lord Shiva as Nataraja — the cosmic dancer. Houses one of the Pancha Bhoota Stalams (Akasha Lingam representing space/ether). Maintained by hereditary Dikshitar priests. Famous for the Chit Sabha (Hall of Consciousness) and the secret Chidambara Rahasyam. Timings: 6 AM – 12 PM, 5 PM – 10 PM. Strict dress code: traditional attire preferred, no shorts.",
      icon: Landmark,
    },
    {
      title: "Cuddalore — Agriculture & Silver Beach",
      distance: "22 km south of Pondicherry · 35 min drive",
      desc: "Known for its rich agricultural belt producing cashew, sugarcane, paddy, groundnut, jackfruit, betel leaves, gingelly oil and tender coconut. Silver Beach (one of Asia's longest beaches at 57 km) is perfect for sunrise visits. Stop at local cashew vendors on ECR for fresh nuts at wholesale prices.",
      icon: TreePine,
    },
    {
      title: "Tranquebar (Tharangambadi)",
      distance: "110 km from Pondicherry · 2 hr drive",
      desc: "Former Danish colony with the 17th-century Fort Dansborg, Masilamani Nathar Temple right by the sea, and quiet colonial bungalows. Less crowded alternative to Pondicherry's French Quarter.",
      icon: Landmark,
    },
    {
      title: "Mahabalipuram (Mamallapuram)",
      distance: "95 km from Pondicherry · 2 hr drive",
      desc: "UNESCO World Heritage Site — Shore Temple, Pancha Rathas, Arjuna's Penance bas-relief, Krishna's Butter Ball. Excellent stop on the return Chennai-bound journey.",
      icon: Landmark,
    },
    {
      title: "Gingee Fort (Senji)",
      distance: "70 km west · 1 hr 30 min drive",
      desc: "'Troy of the East' — 13th-century hill fortress complex on three hills. Steep climb rewarded with panoramic views. Carry water and start before 9 AM.",
      icon: Landmark,
    },
    {
      title: "Karaikal",
      distance: "135 km south · 2 hr 45 min drive",
      desc: "Other Puducherry UT enclave — Karaikal Ammaiyar temple, Karaikal beach, French heritage streets without the tourist crowd.",
      icon: Landmark,
    },
  ];

  const hotels = {
    luxury: [
      "Le Pondy Beach & Lake Resort — beachfront villas with private plunge pools",
      "Promenade Hotel — sea-facing rooftop infinity pool, French Quarter location",
      "Palais de Mahe (CGH Earth) — restored colonial mansion, heritage luxury",
      "Maison Perumal (CGH Earth) — 130-year-old Chettinad-style heritage stay",
      "The O Hotel — boutique hotel near Promenade",
    ],
    heritage: [
      "Hotel de l'Orient (Neemrana) — 18th-century French villa, antique-furnished rooms",
      "Villa Shanti — design hotel with celebrated French-Tamil restaurant",
      "La Villa — 5-room boutique heritage stay",
      "Maison Tara — quiet Tamil Quarter heritage home",
    ],
    resorts: [
      "Windflower Resort & Spa — sprawling property with cottages, kids' pool, Ayurveda spa",
      "Le Royal Park — large family-friendly resort with banquet facilities",
      "Dune Eco Village — eco cottages on the beach, organic farm, kids' activities",
      "Serenity Beach Resorts — surf-side cottages",
    ],
    family: [
      "Anandha Inn Convention Centre — central, kid-friendly, large rooms",
      "Atithi Pondicherry — value family hotel near beach",
      "Hotel Surguru (Mission Street) — clean, vegetarian, walking distance to Promenade",
      "Accord Pondicherry — modern amenities, indoor games",
    ],
    budget: [
      "JIPMER guest-house area hotels (₹1,200 – ₹2,500/night)",
      "Park Guest House (Sri Aurobindo Ashram) — book via ashram website",
      "International Guest House — ashram-managed budget option",
    ],
  };

  const faqs = [
    {
      question: "What is the cab fare from Chennai to Pondicherry?",
      answer:
        "Chennai to Pondicherry one-way drop taxi fare is ₹3,200 for Sedan (Maruti Ciaz, Swift Dzire, Hyundai Aura, Xcent, Toyota Etios) and ₹4,500 for SUV (Toyota Innova, Crysta, Rumion, Mahindra Xylo, Maruti Ertiga) — both fully inclusive of toll, GST and driver bata. Tempo Traveller (12–14 seater) is ₹11,600. Round-trip options: Sedan 1D ₹5,680 / 2D ₹8,900 / 3D ₹12,400 / 4D ₹16,200; SUV 1D ₹8,060 / 2D ₹11,900 / 3D ₹17,300 / 4D ₹22,600.",
    },
    {
      question: "Can international travelers pay by credit or debit card?",
      answer:
        "Yes. International guests (US, UK, EU, UAE, Singapore, Australia, Canada, Gulf countries) can pay using Visa, Mastercard, American Express or international debit cards through our secure payment gateway. A 4% additional charge is applied on the total bill amount to cover international payment-gateway processing fees. UPI, Google Pay, PhonePe and bank transfer (for INR-holders) are also accepted with no surcharge.",
    },
    {
      question: "Why does the weekend fare from Chennai to Pondicherry change?",
      answer:
        "Weekend trips (Friday evening through Sunday night) and long weekends/public holidays fluctuate based on real-time demand, vehicle availability and return-trip occupancy. We confirm the final fare at the time of booking — there are no hidden charges added later. Booking 48–72 hours in advance secures the best rate.",
    },
    {
      question: "How long does the Chennai to Pondicherry drive take?",
      answer:
        "The 150 km drive takes approximately 3 to 3.5 hours via the scenic East Coast Road (ECR / SH-49). The alternate NH-32 (GST Road via Tindivanam) is slightly longer at 165 km but slightly faster outside peak hours. Our drivers choose the optimal route based on live traffic.",
    },
    {
      question: "Is Pondicherry cab service available from Chennai International Airport (MAA)?",
      answer:
        "Yes. We offer direct airport pickup from Chennai International Airport (MAA) Terminal 1 (Domestic) and Terminal 4 (International). Our drivers track your flight, wait at the arrivals exit with a name placard, and assist with luggage. We recommend booking at least 4 hours in advance for international arrivals. Free 60-minute waiting time included for international flights.",
    },
    {
      question: "Do you offer Pichavaram mangrove day-trip packages from Pondicherry?",
      answer:
        "Yes. We arrange dedicated Pondicherry → Pichavaram → Chidambaram → Pondicherry day-trip packages (approx. 220 km round trip, 8–9 hours). Sedan from ₹4,500, SUV from ₹6,500. Boat ride charges at Pichavaram (rowboat ₹150 / motor-boat ₹750) are paid directly at TTDC counter.",
    },
    {
      question: "Are baby seats / child car seats available?",
      answer:
        "Yes, child safety seats are available on request at ₹250 per seat per trip. Please mention this while booking and confirm the child's age/weight so we can fit the appropriate seat (infant, toddler or booster).",
    },
    {
      question: "What about extra bed / cot in Pondicherry hotels?",
      answer:
        "Most Pondicherry resorts and hotels provide a baby cot free of charge on prior request. An extra bed (rollaway) typically costs ₹500 to ₹1,500 per night depending on the hotel category. We can help coordinate with your chosen hotel during booking.",
    },
    {
      question: "Which is better — drop taxi or round-trip cab?",
      answer:
        "If your stay in Pondicherry is more than 24 hours and you don't need a vehicle locally, a one-way drop taxi is the most cost-effective option — you only pay for the one-way journey, no return fare, no waiting bata. For same-day trips or multi-stop sightseeing including Auroville, Paradise Beach and nearby areas, a round-trip cab works out cheaper per kilometre.",
    },
    {
      question: "Do drivers speak English?",
      answer:
        "Yes. On request we assign English-speaking drivers experienced with international travelers. They are familiar with major hotels, French Quarter landmarks, Auroville, embassies and tourist circuits. Hindi-speaking drivers are also available.",
    },
    {
      question: "What is the cancellation policy?",
      answer:
        "Free cancellation up to 6 hours before pickup time. Within 6 hours, a 25% retention charge applies. No-shows are charged 50%. International bookings cancelled within 24 hours of arrival incur the full driver bata to compensate the assigned driver.",
    },
    {
      question: "Can I do a multi-day Pondicherry package with the same cab and driver?",
      answer:
        "Yes. We offer 2-day, 3-day and customised multi-day Pondicherry tour packages with the same vehicle and driver. Includes Pondicherry sightseeing, Auroville, Pichavaram, Chidambaram, Tranquebar, Karaikal. Get a custom quote on WhatsApp +91 84282 97982.",
    },
    {
      question: "Is liquor really cheaper in Pondicherry?",
      answer:
        "Yes. Pondicherry is a Union Territory with lower excise duty — premium spirits are typically 30–40% cheaper than Tamil Nadu, and beer ranges ₹80–₹150 in licensed bars. Tax-free liquor outlets are spread across the city. Note: Tamil Nadu prohibits transporting more than 1 sealed bottle across the border.",
    },
    {
      question: "Where can I order bouquets and flowers in Pondicherry for a birthday or wedding?",
      answer:
        "Reliable florists include Ferns N Petals (MG Road), Pondy Flowers (Mission Street), Floral Reflections and Auroville Flowers Studio. Most offer same-day delivery for birthday bouquets, anniversary décor, wedding floral arrangements, and meet-and-greet welcome bouquets at hotels. Pre-order 24 hours ahead for custom designs.",
    },
    {
      question: "Do you provide GST tax invoice for corporate / international expense claims?",
      answer:
        "Yes. A GST-compliant tax invoice is automatically emailed after trip completion. International travelers can use it for company expense reimbursement. PAN/GSTIN can be added on request.",
    },
  ];

  const schemaMarkup = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: pageTitle,
          description: pageDescription,
          isPartOf: { "@id": "https://cabschennai.in/#website" },
          datePublished: "2024-01-15",
          dateModified: new Date().toISOString().split("T")[0],
          breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
          inLanguage: "en-IN",
          speakable: { "@type": "SpeakableSpecification", cssSelector: [".speakable-answer", "h1"] },
          primaryImageOfPage: { "@id": `${pageUrl}#hero-image` },
        },
        {
          "@type": "ImageObject",
          "@id": `${pageUrl}#hero-image`,
          contentUrl: `https://cabschennai.in${POND_PHOTOS[0].src}`,
          url: `https://cabschennai.in${POND_PHOTOS[0].src}`,
          caption: POND_PHOTOS[0].alt,
          width: 1600,
          height: 1200,
          creditText: "City Cabs Chennai",
          license: "https://cabschennai.in/terms-conditions",
        },
        {
          "@type": "HowTo",
          "@id": `${pageUrl}#howto`,
          name: "How to book a Chennai to Pondicherry drop taxi",
          totalTime: "PT3M",
          estimatedCost: { "@type": "MonetaryAmount", currency: "INR", value: "3200" },
          step: [
            { "@type": "HowToStep", position: 1, name: "Open the booking form", text: "Tap Book Now on this page or visit the homepage booking widget." },
            { "@type": "HowToStep", position: 2, name: "Enter pickup and Pondicherry drop", text: "Pickup address in Chennai (home, hotel, or MAA airport) and drop address in Pondicherry." },
            { "@type": "HowToStep", position: 3, name: "Pick vehicle and date", text: "Choose Sedan ₹3,200 or SUV ₹4,500 (all-inclusive). Select date and time." },
            { "@type": "HowToStep", position: 4, name: "Confirm on WhatsApp", text: "Booking confirmation, driver photo and number arrive on WhatsApp within minutes." },
            { "@type": "HowToStep", position: 5, name: "Pay after the trip", text: "Pay by UPI, card or cash. International cards add 4% gateway fee. GST invoice auto-emailed." },
          ],
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
            { "@type": "ListItem", position: 2, name: "Routes", item: "https://cabschennai.in/routes" },
            { "@type": "ListItem", position: 3, name: "Chennai to Pondicherry", item: pageUrl },
          ],
        },
        {
          "@type": "LocalBusiness",
          "@id": `${pageUrl}#localbusiness`,
          name: "City Cabs Chennai",
          image: "https://cabschennai.in/city-cabs-logo-new.webp",
          telephone: "+918428297982",
          url: "https://cabschennai.in",
          address: {
            "@type": "PostalAddress",
            streetAddress: "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
            addressLocality: "Chennai",
            addressRegion: "Tamil Nadu",
            postalCode: "600101",
            addressCountry: "IN",
          },
          priceRange: "₹₹",
          paymentAccepted: "Cash, UPI, Credit Card, Debit Card, International Card (Visa, Mastercard, Amex), Bank Transfer",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.8",
            bestRating: "5",
            worstRating: "1",
            ratingCount: "2450",
            reviewCount: "1850",
          },
          review: [
            { "@type": "Review", author: { "@type": "Person", name: "Aravind S" }, datePublished: "2025-10-15", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Booked a sedan from Chennai to Pondicherry via ECR. Clean car, English-speaking driver who knew every hotel in the French Quarter. Reached in 3 hours flat. Best Pondy cab service." },
            { "@type": "Review", author: { "@type": "Person", name: "Sarah Müller (Germany)" }, datePublished: "2025-09-20", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "German family of four. Paid by international Visa card with 4% gateway fee — fully transparent. Driver picked us at Chennai Airport, drove safely to Le Pondy. Highly recommended for international tourists." },
            { "@type": "Review", author: { "@type": "Person", name: "Lakshmi P" }, datePublished: "2025-08-22", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "One-way drop Chennai to Pondicherry at just ₹3,200, fully inclusive. No surprise toll or driver bata. Did a Pichavaram side trip the next day with the same operator. Great service." },
            { "@type": "Review", author: { "@type": "Person", name: "Rajesh Kumar" }, datePublished: "2025-11-04", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Took the Innova for our 6-member family. Driver Vinoth was patient with kids, made stops at Mahabalipuram and Marakkanam. Reached Le Royal Park safely. Fair pricing, excellent vehicle." },
            { "@type": "Review", author: { "@type": "Person", name: "Priya Ranganathan" }, datePublished: "2025-12-12", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Booked at 11 PM for a 5 AM MAA airport pickup to Pondicherry. Driver arrived 10 min early with name placard. Reached Promenade hotel by 9 AM. Smooth WhatsApp coordination throughout." },
            { "@type": "Review", author: { "@type": "Person", name: "James O'Connor (Ireland)" }, datePublished: "2026-01-18", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Used City Cabs for a 3-day Pondicherry round trip with Auroville and Paradise Beach. Same vehicle, same driver, Mastercard accepted, GST invoice emailed instantly. Truly international-grade service." },
            { "@type": "Review", author: { "@type": "Person", name: "Meena Krishnan" }, datePublished: "2026-02-09", reviewRating: { "@type": "Rating", ratingValue: "4", bestRating: "5" }, reviewBody: "Pichavaram + Chidambaram day trip from Pondicherry. Driver knew the TTDC boat counter, helped get the motor-boat tickets. Took the long route home via ECR — beautiful sunset. Will book again." },
            { "@type": "Review", author: { "@type": "Person", name: "Ahmed Al-Mansouri (UAE)" }, datePublished: "2026-03-22", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Family of 8 from Dubai. Booked the tempo traveller from MAA to Pondy. Driver spoke fluent English, vehicle was spotless and AC strong. Charged exactly the WhatsApp-quoted ₹11,600 plus 4% card fee. Recommended." },
          ],
        },
        {
          "@type": "TaxiService",
          "@id": `${pageUrl}#taxiservice`,
          name: "Chennai to Pondicherry Taxi Service",
          description:
            "Reliable one-way drop taxi and round-trip cab service from Chennai to Pondicherry (Puducherry). 150 km via East Coast Road. International credit card payments accepted with 4% gateway charge.",
          provider: { "@id": `${pageUrl}#localbusiness` },
          areaServed: [
            { "@type": "City", "name": "Chennai" },
            { "@type": "City", "name": "Pondicherry" },
            { "@type": "City", "name": "Puducherry" },
            { "@type": "City", "name": "Auroville" },
            { "@type": "City", "name": "Cuddalore" },
            { "@type": "City", "name": "Chidambaram" },
          ],
          serviceType: ["One Way Drop Taxi", "Round Trip", "Airport Transfer", "Multi-day Tour Package"],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Chennai to Pondicherry Cab Fares",
            numberOfItems: 3,
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: { "@type": "Service", "name": "Sedan (Maruti Ciaz, Swift Dzire, Hyundai Aura, Xcent, Toyota Etios)" },
                priceSpecification: { "@type": "PriceSpecification", price: "3200", priceCurrency: "INR" },
              },
              {
                "@type": "Offer",
                itemOffered: { "@type": "Service", "name": "SUV (Toyota Innova, Crysta, Rumion, Mahindra Xylo, Maruti Ertiga)" },
                priceSpecification: { "@type": "PriceSpecification", price: "4500", priceCurrency: "INR" },
              },
              {
                "@type": "Offer",
                itemOffered: { "@type": "Service", "name": "Tempo Traveller / Maxi Cab (12-14 seater)" },
                priceSpecification: { "@type": "PriceSpecification", price: "11600", priceCurrency: "INR" },
              },
            ],
          },
        },
        {
          "@type": "TouristDestination",
          "@id": `${pageUrl}#destination`,
          name: "Pondicherry (Puducherry)",
          description:
            "Former French colonial enclave on India's southeast coast known for its French Quarter, Auroville, Sri Aurobindo Ashram, Promenade Beach, French-Tamil cuisine and duty-free shopping.",
          touristType: ["International Tourists", "Family Travelers", "Spiritual Seekers", "Beach Lovers", "Heritage Enthusiasts"],
          includesAttraction: touristSpots.slice(0, 10).map((s) => ({
            "@type": "TouristAttraction",
            name: s.name,
            description: s.desc,
          })),
        },
        {
          "@type": "FAQPage",
          "@id": `${pageUrl}#faq`,
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        },
        {
          "@type": "Organization",
          "@id": "https://cabschennai.in/#organization",
          name: "City Cabs Chennai",
          url: "https://cabschennai.in",
          telephone: "+91-8428297982",
          logo: "https://cabschennai.in/city-cabs-logo-512.png",
          sameAs: [
            "https://www.facebook.com/www.citytaxi.co.in/",
            "https://x.com/AirportTaxi_Cab",
            "https://www.instagram.com/citycabsoutstation/",
            "https://www.linkedin.com/in/city-taxi-461053227/",
            "https://www.youtube.com/@taxitrends",
          ],
        },
      ],
    }),
    [],
  );

  const scrollToBooking = () => {
    navigate(`/?pickup=${encodeURIComponent(from)}&drop=${encodeURIComponent(to)}#booking`);
  };

  return (
    <>
      <SEOHead path={`/${slug}`} />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        <link rel="canonical" href={pageUrl} />
        <link rel="alternate" href="https://cabschennai.in/round-trip-taxi-chennai?from=Chennai&to=Pondicherry" />

        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />

        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[
            { label: "Routes", href: "/routes" },
            { label: "Chennai to Pondicherry" },
          ]}
          shareUrl={pageUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto text-center">
                <Badge variant="secondary" className="mb-4">
                  <Globe className="w-4 h-4 mr-1" />
                  International-Friendly Drop Taxi
                </Badge>
                <h1 className="text-3xl md:text-5xl font-bold mb-4">
                  Chennai to Pondicherry (Puducherry) Taxi
                </h1>
                <aside role="note" aria-label="Quick answer" className="speakable-answer not-prose my-4 rounded-lg border border-primary/20 bg-primary/5 px-4 py-3 text-left">
                  <p className="text-base leading-relaxed">
                    <span className="font-semibold text-primary">Quick answer: </span>
                    Chennai to Pondicherry taxi costs <strong>₹3,200 (Sedan) or ₹4,500 (SUV)</strong>, all-inclusive of toll, GST and driver bata. The 150 km drive via ECR takes 3 to 3.5 hours. Book 24×7 on WhatsApp +91 84282 97982.
                  </p>
                </aside>
                <p className="text-lg md:text-xl text-muted-foreground mb-6 text-justify md:text-center">
                  One-Way Drop Taxi · Round Trip · Multi-Day Tours · 150 km via ECR · Trusted by Global Travelers
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{distance}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <Clock className="h-5 w-5 text-primary" />
                    <span className="font-semibold">{duration}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <IndianRupee className="h-5 w-5 text-primary" />
                    <span className="font-semibold">From ₹{sedanFare}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-background/80 px-4 py-2 rounded-lg">
                    <CreditCard className="h-5 w-5 text-primary" />
                    <span className="font-semibold">Intl. Cards Accepted</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={scrollToBooking}
                    className="sm:min-w-[180px] shadow-md hover:shadow-lg transition-all"
                  >
                    <Car className="w-5 h-5 mr-2" />
                    Book Now
                  </Button>
                  <Button
                    size="lg"
                    asChild
                    className="sm:min-w-[180px] bg-secondary text-secondary-foreground hover:bg-secondary/90 border-0 shadow-md hover:shadow-lg transition-all"
                  >
                    <a href="tel:+918428297982" aria-label="Call City Cabs Chennai">
                      <Phone className="w-5 h-5 mr-2" />
                      Call: 84282 97982
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    asChild
                    className="sm:min-w-[180px] bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0 shadow-md hover:shadow-lg transition-all"
                  >
                    <a
                      href="https://wa.me/918428297982"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat with City Cabs Chennai on WhatsApp"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <TrustStrip />

          <PondyHubNav />

          <PondyGallery />

          {/* Route Description */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Chennai to Pondicherry Drop Taxi — Complete Travel Guide</h2>
                <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                  <p className="text-justify">
                    Travel from Chennai to Pondicherry (officially Puducherry) in comfort with City Cabs Chennai — the most trusted drop-taxi operator on the East Coast Road since 2010. The 150 km journey takes 3 to 3.5 hours along the scenic ECR (SH-49), past the Bay of Bengal, casuarina groves, fishing hamlets, salt pans of Marakkanam and the UNESCO heritage town of Mahabalipuram. Pondicherry — the former French colony — offers an unparalleled blend of French colonial architecture, Tamil temple traditions, Auroville's universal township, pristine beaches, French-Tamil fusion cuisine, duty-free shopping and a uniquely European vibe found nowhere else in India. For official destination information visit the <a href="https://tourism.py.gov.in/" target="_blank" rel="noopener nofollow" className="text-primary underline">Government of Puducherry Tourism portal</a>.
                  </p>
                  <p className="text-justify">
                    Two route options exist: the picturesque <strong>East Coast Road (ECR / SH-49)</strong> hugging the coastline — recommended for first-time visitors and leisure travelers — and the faster but less scenic <strong>NH-32 (GST Road via Tindivanam)</strong>, useful during ECR roadwork or monsoon. Our drivers are trained on both routes and select the best one based on live traffic, weather and your preference. Prefer a return journey? See our <Link to="/round-trip-taxi-chennai" className="text-primary underline">round-trip taxi options</Link> or browse the full <Link to="/outstation-taxi-chennai" className="text-primary underline">outstation taxi service</Link>.
                  </p>
                  <p className="text-justify">
                    Whether you're an Indian family planning a long weekend, a corporate traveler heading to a Pondicherry conference, an NRI returning home, or an international tourist arriving at <Link to="/airport-transfers" className="text-primary underline">Chennai International Airport (MAA)</Link>, this page covers everything you need — fares, route options, top sights, day trips to Pichavaram and Chidambaram, hotel recommendations, restaurants, bars, shopping, family and kid-friendly attractions, and international payment information. Larger groups can opt for our <Link to="/tempo-traveller-chennai" className="text-primary underline">tempo traveller</Link> or <Link to="/luxury-car-rental-chennai" className="text-primary underline">luxury car rental</Link>. For complete pricing breakdown see <Link to="/tariff" className="text-primary underline">tariff details</Link>.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mt-8">
                  {[
                    "Scenic East Coast Road (ECR) with Bay of Bengal views",
                    "Well-maintained highways · minimal traffic outside peak hours",
                    "English-speaking drivers available on request",
                    "International Visa, Mastercard, Amex accepted (+4% gateway)",
                    "24/7 booking · WhatsApp confirmation in seconds",
                    "Free flight tracking for Chennai Airport (MAA) pickups",
                    "GST tax invoice for corporate & international expense claims",
                    "Bottled water, phone chargers, child seats on request",
                  ].map((highlight, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Pricing Table */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">
                  Chennai to Pondicherry Cab Fare (One-Way Drop)
                </h2>
                <Card>
                  <CardContent className="pt-6">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Vehicle Type</TableHead>
                          <TableHead>Capacity</TableHead>
                          <TableHead>One-Way Fare</TableHead>
                          <TableHead className="hidden md:table-cell">≈ USD</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        <TableRow>
                          <TableCell className="font-medium">Sedan (Maruti Ciaz, Swift Dzire, Hyundai Aura, Xcent, Toyota Etios)</TableCell>
                          <TableCell>4 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{sedanFare}+</TableCell>
                          <TableCell className="hidden md:table-cell">~$36</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">SUV (Toyota Innova, Crysta, Rumion, Mahindra Xylo, Maruti Ertiga)</TableCell>
                          <TableCell>6-7 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{suvFare}+</TableCell>
                          <TableCell className="hidden md:table-cell">~$54</TableCell>
                        </TableRow>
                        <TableRow>
                          <TableCell className="font-medium">Maxi Cab / Tempo Traveller</TableCell>
                          <TableCell>12-14 Passengers</TableCell>
                          <TableCell className="font-bold text-primary">₹{maxiCabFare}+</TableCell>
                          <TableCell className="hidden md:table-cell">~$140</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                    <p className="text-sm text-muted-foreground mt-4 text-justify">
                      * One-way drop fares are <strong>fully inclusive</strong> of toll, GST and driver bata. International card payments add 4% gateway charge. USD equivalents are indicative; final billing in INR. Round-trip and multi-day pricing on the dedicated pages linked below.
                    </p>
                  </CardContent>
                </Card>

                {/* International Payment Callout */}
                <Card className="mt-6 border-primary/40 bg-primary/5">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <CreditCard className="h-6 w-6 text-primary" />
                      International Travelers — Card Payment
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-justify leading-relaxed">
                      International guests can pay using <strong>Visa, Mastercard, American Express, RuPay International</strong> credit/debit cards, plus Apple Pay & Google Pay through our secure PCI-DSS compliant payment gateway. A <strong>4% additional charge</strong> is applied on the total bill amount to cover international payment-gateway processing fees. Indian residents paying via UPI, PhonePe, GPay or bank transfer pay <strong>zero surcharge</strong>. Receipts and GST tax invoices are emailed instantly for company expense reimbursement.
                    </p>
                  </CardContent>
                </Card>

                {/* Weekend Demand Notice */}
                <Card className="mt-6 border-amber-500/40 bg-amber-500/10">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <AlertTriangle className="h-6 w-6 text-amber-600 dark:text-amber-400" />
                      Weekend & Festival Pricing Notice
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-justify leading-relaxed">
                      <strong>Weekend trips (Friday evening through Sunday night) and long weekends always fluctuate based on real-time demand</strong>, vehicle availability, and return-trip occupancy. The fares shown above are indicative weekday rates. We confirm the final fare transparently at the time of booking — there are no surprise additions later. To lock in the lowest weekend rate, book at least 48–72 hours in advance.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Drop Taxi Focus */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Why Choose a Drop Taxi from Chennai to Pondicherry?</h2>
                <div className="space-y-4 text-muted-foreground text-base leading-relaxed">
                  <p className="text-justify">
                    A <strong>drop taxi</strong> (also called <strong>drop cab</strong> or <strong>one-way taxi</strong>) is the smartest way to travel Chennai → Pondicherry. Unlike traditional round-trip rentals where you pay for both onward and return kilometres, our drop taxi service charges you only for the one-way 150 km journey. <strong>No return fare. No waiting bata. No hidden costs.</strong> If your stay in Pondicherry is more than a day or you plan to use local transport (auto, bike rental, walking) within the city, a drop taxi typically saves 40–50% over round-trip cabs.
                  </p>
                  <p className="text-justify">
                    City Cabs Chennai operates one of Tamil Nadu's largest drop-taxi networks across 30+ outstation routes including <Link to="/chennai-to-bangalore-taxi" className="text-primary underline">Chennai to Bangalore</Link>, <Link to="/chennai-to-tirupati-taxi" className="text-primary underline">Chennai to Tirupati</Link>, and Pondicherry. Explore our complete <Link to="/one-way-cab-chennai" className="text-primary underline">one-way cab service</Link> or browse <Link to="/routes" className="text-primary underline">all popular routes</Link>.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Top Tourist Spots */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Top 15 Must-Visit Tourist Spots in Pondicherry</h2>
                <p className="text-muted-foreground mb-8 text-justify">
                  Pondicherry packs an extraordinary variety of experiences into just 19 sq km of city limits. From French colonial heritage to Tamil temple culture, beaches to backwaters, spiritual centres to surf breaks — here are the unmissable destinations.
                </p>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {touristSpots.map((spot) => {
                    const Icon = spot.icon;
                    return (
                      <Card key={spot.name}>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base flex items-start gap-2">
                            <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span>{spot.name}</span>
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground text-justify">{spot.desc}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Nearby Attractions / Day Trips */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-3">Nearby Attractions & Day Trips from Pondicherry</h2>
                <p className="text-muted-foreground mb-8 text-justify">
                  Pondicherry's location on the Coromandel Coast puts some of South India's most extraordinary attractions within easy reach. We arrange custom day-trip cab packages for all these destinations.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  {nearbyAttractions.map((a) => {
                    const Icon = a.icon;
                    return (
                      <Card key={a.title}>
                        <CardHeader>
                          <CardTitle className="text-lg flex items-start gap-2">
                            <Icon className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                            <span>{a.title}</span>
                          </CardTitle>
                          <p className="text-sm text-primary font-medium">{a.distance}</p>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground text-justify">{a.desc}</p>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Local Shopping & What to Buy */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <ShoppingBag className="h-7 w-7 text-primary" />
                  Local Shopping & What to Buy in Pondicherry
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="text-justify">
                    Pondicherry is a shopper's delight thanks to its <strong>Union Territory tax advantages</strong> and a thriving artisan community in Auroville. Top buys include <strong>handmade Pondy paper</strong> (notebooks, lampshades, photo frames from Sri Aurobindo Ashram's paper unit), <strong>French perfumes & scented candles</strong> at Auroshikha and Hidesign, premium <strong>leather bags & wallets</strong> at the original Hidesign flagship on Mission Street, <strong>Auroville incense and pottery</strong>, marbled paper goods, organic Auroville food products (cheese, chocolate, jams), and <strong>French wine & cheese</strong> at duty-free outlets.
                  </p>
                  <p className="text-justify">
                    Best shopping streets and complexes: <strong>Nehru Street</strong> (everyday shopping, electronics, textiles), <strong>Mission Street</strong> (boutiques, cafés), <strong>JN Street (Jawaharlal Nehru Street)</strong>, <strong>MG Road</strong> (modern retail), and the bustling <strong>Goubert Market (Grand Bazaar)</strong> for fresh produce, spices, dry fish and flowers. For curated boutique shopping visit <strong>La Boutique d'Auroville</strong>, <strong>Casablanca</strong>, <strong>Kasha Ki Aasha</strong>, and <strong>Janaki</strong>. Pondy Bazaar on Cuddalore Main Road serves locals with wholesale rates.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Where to Eat */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <Utensils className="h-7 w-7 text-primary" />
                  Where to Eat — Famous Restaurants in Pondicherry
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: "Surguru (Mission Street)", note: "Iconic pure-veg South Indian. Filter coffee, ghee dosa, mini meals. ₹150–300/person." },
                    { name: "Villa Shanti", note: "French-Tamil fusion in a heritage courtyard. Signature: prawn curry with bagettes. ₹1,200/person." },
                    { name: "Café des Arts (Suffren St)", note: "French café — crepes, quiches, espresso. Bohemian vibe. ₹500/person." },
                    { name: "La Pasta", note: "Authentic Italian, fresh hand-rolled pasta. Tiny 6-table place — reservations essential. ₹800/person." },
                    { name: "Le Café (Promenade)", note: "Open 24/7 sea-facing café. Sunrise breakfast spot. ₹400/person." },
                    { name: "Baker Street", note: "French boulangerie — croissants, baguettes, eclairs, quiche. ₹300/person." },
                    { name: "Kasha Ki Aasha", note: "Rooftop café in Tamil Quarter. Vegetarian, organic, slow-food. ₹600/person." },
                    { name: "Tanto Pizzeria & Wine Bar", note: "Wood-fired Neapolitan pizza, Italian wines. ₹900/person." },
                    { name: "Coromandel Café", note: "Inside Hotel de l'Orient — colonial dining, Creole cuisine. ₹1,500/person." },
                    { name: "Bay of Buddha", note: "Pan-Asian (Thai, Burmese, Vietnamese). Smart-casual. ₹1,000/person." },
                    { name: "Carte Blanche (Hotel de l'Orient)", note: "French fine dining, candle-lit terrace. ₹2,000/person." },
                    { name: "Ananda Bhavan / Hotel Atithi", note: "Authentic Tamil Nadu thali, sambar-rice. ₹120–200/person." },
                  ].map((r) => (
                    <Card key={r.name}>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-1">{r.name}</h3>
                        <p className="text-sm text-muted-foreground text-justify">{r.note}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-justify">
                  Pondicherry's culinary identity is unique in India — French and Creole influences blend with Tamil, Chettinad and seafood traditions. Don't miss trying the local poisson grillé (grilled fish), prawn malabar curry, mutton chukka, and the famous chocolate mousse at French cafés.
                </p>
              </div>
            </div>
          </section>

          {/* Shopping Malls & Bouquets */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4">Shopping Malls & Complexes</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Grand Bazaar (Goubert Market)</strong> — vibrant central market, spices, flowers, fish</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Nehru Street</strong> — main shopping artery</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Mission Street</strong> — boutiques, Hidesign, Casablanca</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>JN Street</strong> — modern retail, electronics</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>La Boutique d'Auroville</strong> (multiple branches) — Auroville crafts</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Casablanca</strong> — premium homeware & gifts</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Auroshikha</strong> — fragrances, candles, incense</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Pondy Bazaar (Cuddalore Rd)</strong> — wholesale</span></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
                    <Flower2 className="h-6 w-6 text-primary" />
                    Flowers & Bouquets in Pondicherry
                  </h3>
                  <p className="text-muted-foreground mb-3 text-justify">
                    For birthdays, weddings, anniversaries, meet-and-greet welcome bouquets, hotel room décor or corporate events, these reliable florists deliver across Pondicherry:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Ferns N Petals</strong> — MG Road. Same-day delivery, customised bouquets.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Pondy Flowers</strong> — Mission Street. Wedding décor, garlands.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Floral Reflections</strong> — event décor specialists.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Auroville Flowers Studio</strong> — organic, exotic blooms.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Goubert Market</strong> — fresh jasmine, marigold, rose at wholesale.</span></li>
                  </ul>
                  <p className="text-sm text-muted-foreground mt-3 text-justify">
                    Pre-order 24 hours ahead for custom designs. Most florists deliver to all major hotels and Auroville guest houses.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Bars & Nightlife */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <Wine className="h-7 w-7 text-primary" />
                  Famous Bars & Nightlife in Pondicherry
                </h2>
                <p className="text-muted-foreground mb-6 text-justify">
                  Pondicherry's nightlife is legendary — and famously affordable. As a Union Territory, excise duty is significantly lower than Tamil Nadu, making liquor 30–40% cheaper. Beer at licensed bars typically ranges <strong>₹80–₹150</strong>, premium imported spirits 35% below mainland prices, and many heritage bars stock French wines unavailable elsewhere in India. Bar timings are generally <strong>11:00 AM to 11:00 PM</strong>.
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    { name: "L'aqua at the Promenade", spec: "Sea-facing rooftop, craft cocktails, sunset views. Cocktails ₹450–650." },
                    { name: "The Surf — Hotel Pondicherry Park", spec: "Live music nights, classic pub. Beer ₹120, mocktails ₹180." },
                    { name: "Seagulls Restaurant Bar", spec: "Multi-cuisine + sea view. Beer from ₹100." },
                    { name: "Tanto Wine Bar", spec: "Italian wines, Neapolitan pizza pairing. Wine by glass ₹400+." },
                    { name: "Hot Breads Lounge", spec: "Casual bar, French pastries. Beer ₹110." },
                    { name: "Bay of Buddha Bar", spec: "Asian-themed cocktails, lounge ambience. Cocktails ₹500." },
                    { name: "Le Club", spec: "French-style bar, single malts, Cuban cigars. Premium pricing." },
                    { name: "Kasha Ki Aasha (rooftop sundowners)", spec: "Vegetarian small plates with beer/wine. ₹150 beer." },
                  ].map((b) => (
                    <Card key={b.name}>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-1">{b.name}</h3>
                        <p className="text-sm text-muted-foreground text-justify">{b.spec}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mt-4 text-justify">
                  <strong>Important:</strong> Tamil Nadu excise rules prohibit transporting more than 1 sealed bottle across the Pondicherry–TN border. Drink responsibly; our drivers are strictly non-drinking. We recommend designated cab service for any night out — book us for safe in-city transfers.
                </p>
              </div>
            </div>
          </section>

          {/* Hotels */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <Hotel className="h-7 w-7 text-primary" />
                  Recommended Hotels in Pondicherry
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Luxury (₹12,000+ / night)</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {hotels.luxury.map((h) => <li key={h} className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /><span>{h}</span></li>)}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Heritage French (₹8,000–15,000)</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {hotels.heritage.map((h) => <li key={h} className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /><span>{h}</span></li>)}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Beach Resorts & Cottages</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {hotels.resorts.map((h) => <li key={h} className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /><span>{h}</span></li>)}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader><CardTitle className="text-lg">Family-Friendly (₹3,500–7,000)</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {hotels.family.map((h) => <li key={h} className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /><span>{h}</span></li>)}
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="md:col-span-2">
                    <CardHeader><CardTitle className="text-lg">Budget Stays (₹1,200–2,500)</CardTitle></CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {hotels.budget.map((h) => <li key={h} className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" /><span>{h}</span></li>)}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* Family / Kids */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <Baby className="h-7 w-7 text-primary" />
                  Family & Group Travelers — Cottages, Kids' Play Areas, Extra Bed Info
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="text-justify">
                    Pondicherry is exceptionally family-friendly. <strong>Cottages with private pools</strong> are available at Dune Eco Village, Windflower Resort, Le Pondy and Sea Side Boutique stays. For groups of 8+ travelers, we recommend booking a Tempo Traveller (12–14 seater) which costs roughly ₹11,600 one-way and saves ~30% versus 2-3 sedans.
                  </p>
                  <h3 className="text-xl font-semibold text-foreground mt-6">Best Kids' Play Areas & Family Attractions</h3>
                  <ul className="space-y-2">
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Sunway Park & Aqua Splash</strong> — water park with kiddie pool, slides, wave pool. Entry ₹400 adult / ₹250 child.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>AyiKids Aquaworld</strong> — children-focused water park, safer for under-12s.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Paradise Beach (Chunnambar)</strong> — boat ride, sand play, shallow water. Family favourite.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Bharathi Park play area</strong> — central, free, with slides, swings, train ride.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Botanical Garden toy train</strong> — Japanese-style mini train, ₹30/ride.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Chunnambar boat house</strong> — kayaking, jet-ski, banana boat (older kids).</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Crocodile Bank (en route)</strong> — 75 km on the way back to Chennai. ₹70 entry.</span></li>
                  </ul>
                  <h3 className="text-xl font-semibold text-foreground mt-6">Extra Bed / Cot Policy at Pondicherry Hotels</h3>
                  <ul className="space-y-2">
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Baby cot:</strong> Free of charge at most 3-star and above hotels (request in advance).</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Extra rollaway bed:</strong> ₹500–₹1,500 per night depending on hotel category.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Children below 5:</strong> Stay free without extra bed at most properties.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Children 5–12:</strong> Usually charged 50% with extra bed; check at booking.</span></li>
                    <li className="flex gap-2"><CheckCircle className="h-4 w-4 text-primary mt-1 flex-shrink-0" /><span><strong>Connecting rooms:</strong> Available at Le Pondy, Promenade, Le Royal Park — request 7 days ahead.</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* International Travelers */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-2">
                  <Globe className="h-7 w-7 text-primary" />
                  International Travelers — Everything You Need
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="text-justify">
                    City Cabs Chennai is the preferred drop-taxi partner for international travelers from the <strong>USA, UK, Canada, Australia, Germany, France, Netherlands, UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Singapore, and Malaysia</strong>. Our service is purpose-built for global guests — English-speaking drivers, transparent INR pricing, secure international card payments, and white-glove airport pickup at Chennai International Airport (MAA).
                  </p>
                  <div className="grid md:grid-cols-2 gap-4 mt-4">
                    <Card>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-2">Chennai Airport (MAA) Pickup</h3>
                        <p className="text-sm text-muted-foreground text-justify">Driver tracks your flight, waits at international arrivals (Terminal 4) with name placard. 60 minutes free wait. Helps with luggage. Direct ECR drive — Pondicherry hotels in 3 hours.</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-2">Payment in Foreign Cards</h3>
                        <p className="text-sm text-muted-foreground text-justify">Visa, Mastercard, American Express, RuPay International, Apple Pay, Google Pay — all accepted via secure PCI-DSS gateway. <strong>4% surcharge</strong> on total bill covers international processing fees.</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-2">English-Speaking Drivers</h3>
                        <p className="text-sm text-muted-foreground text-justify">On request we assign drivers fluent in English. They know all major hotels, French Quarter restaurants, Auroville visitor centre, embassies and FRRO offices.</p>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-2">WhatsApp Booking & Receipts</h3>
                        <p className="text-sm text-muted-foreground text-justify">Confirm bookings on WhatsApp +91 84282 97982 from anywhere in the world. Instant booking confirmation, driver details, and GST tax invoices for company expense reimbursement.</p>
                      </CardContent>
                    </Card>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 text-justify">
                    <strong>Indicative fare in foreign currency (subject to FX):</strong> Sedan ₹3,000 ≈ USD 36 / EUR 33 / GBP 29 / AED 132 / SGD 49 / AUD 55. SUV ₹4,500 ≈ USD 54. Tempo Traveller ₹11,600 ≈ USD 140. Final billing always in INR; your card is charged the INR equivalent at your bank's prevailing exchange rate plus 4% gateway.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Best Time to Visit */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="h-5 w-5 text-primary" />
                      Best Time to Visit Pondicherry
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-muted-foreground space-y-3">
                    <p className="text-justify"><strong>October to March (peak season):</strong> Pleasant 22°C–30°C weather, ideal for beaches, Auroville cycling, Promenade walks. Bookings should be made 2–4 weeks in advance.</p>
                    <p className="text-justify"><strong>April to June:</strong> Hot and humid (32°C–38°C). Off-season hotel discounts up to 40%. Cab fares are also lower.</p>
                    <p className="text-justify"><strong>July to September (monsoon):</strong> Light to moderate rain, lush green countryside. Ideal for spa retreats and indoor heritage tours. Pichavaram looks magical post-monsoon.</p>
                    <p className="text-justify"><strong>November:</strong> Northeast monsoon — possible cyclone advisories. Reschedule flexibility offered.</p>
                    <p className="text-justify"><strong>Best festivals:</strong> Bastille Day (July 14 — French heritage parades), Pondicherry International Yoga Festival (January), Masi Magam (February/March), Pongal (January), Christmas & New Year celebrations on the Promenade.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Popular Stops */}
          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6">Popular Stops on the Chennai → Pondicherry Drive</h2>
                <div className="flex flex-wrap gap-3">
                  {[
                    "Mahabalipuram Shore Temple",
                    "Crocodile Bank",
                    "DakshinaChitra Heritage Museum",
                    "Alamparai Fort",
                    "Marakkanam Salt Pans",
                    "Auroville Visitor Centre",
                    "Paradise Beach Boathouse",
                    "Promenade Beach (drop-off)",
                  ].map((stop) => (
                    <Badge key={stop} variant="outline" className="text-sm py-2 px-4">
                      <Navigation className="h-4 w-4 mr-2" />
                      {stop}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Quick Enquiry Lead Capture */}
          <section className="py-10 bg-muted/20">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <QuickEnquiryForm from="Chennai" to="Pondicherry" />
              </div>
            </div>
          </section>

          <RelatedRoutes currentTo="Pondicherry" currentDistanceKm={150} />

          <ServiceAreaDistricts routeKey="pondicherry" destination="Pondicherry" />

          {/* FAQs */}
          <section className="py-12 bg-background">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-justify">{faq.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="py-16 bg-gradient-to-br from-primary/10 via-background to-secondary/10">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Book Your Chennai → Pondicherry Cab?</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto mb-6 text-justify md:text-center">
                  Instant confirmation. Transparent fares. International cards accepted. 24/7 support in English & Tamil. Trusted by 10,000+ Indian and international travelers since 2010.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    size="lg"
                    onClick={scrollToBooking}
                    className="sm:min-w-[180px] shadow-md hover:shadow-lg transition-all"
                  >
                    <Car className="w-5 h-5 mr-2" />
                    Book Online
                  </Button>
                  <Button
                    size="lg"
                    asChild
                    className="sm:min-w-[180px] bg-secondary text-secondary-foreground hover:bg-secondary/90 border-0 shadow-md hover:shadow-lg transition-all"
                  >
                    <a href="tel:+918428297982" aria-label="Call City Cabs Chennai">
                      <Phone className="w-5 h-5 mr-2" />
                      +91 84282 97982
                    </a>
                  </Button>
                  <Button
                    size="lg"
                    asChild
                    className="sm:min-w-[180px] bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 border-0 shadow-md hover:shadow-lg transition-all"
                  >
                    <a
                      href="https://wa.me/918428297982"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat with City Cabs Chennai on WhatsApp"
                    >
                      <MessageCircle className="w-5 h-5 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-6">
                  Explore <Link to="/routes" className="text-primary underline">all popular routes</Link> · check our{" "}
                  <Link to="/locations" className="text-primary underline">service area</Link> · view{" "}
                  <Link to="/tariff" className="text-primary underline">full tariff</Link>.
                </p>
              </div>
            </div>
          </section>
        </main>

        <MobileStickyCTA
          onBook={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          whatsappMessage="Hi, I want to book a Chennai → Pondicherry drop taxi. Please share fare."
        />

        <Suspense fallback={<div className="h-32" />}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
};

export default ChennaiToPondicherryTaxi;
