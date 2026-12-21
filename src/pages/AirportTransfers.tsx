import { lazy, Suspense } from "react";
import { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Plane, MapPin, Clock, Shield, Phone, Car, ArrowRight, Star, Users, Briefcase } from "lucide-react";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import QueryIntentBlock from "@/components/seo/QueryIntentBlock";
import { airportIntent } from "@/data/clusterQueryIntent";
import { buildGbpLocalBusiness } from "@/lib/gbpLocalBusiness";
import { AIRPORT_ANSWERS, INTERNATIONAL_ARRIVAL_ANSWER, INTERNATIONAL_AIRPORT_FAQS } from "@/data/airportAnswers";
import { serializeGraph } from "@/lib/schemaSerializer";
import { PINNED_AIRPORT_ROUTES, pinnedAirportOffers } from "@/data/airportPinnedRoutes";
import { MAA_WAITING_SUMMARY, MAA_WAITING_OVERAGE, MAA_PAYMENT_TRUST, MAA_PLACARD_ANSWER, AIRPORT_CHARGE_DISCLOSURE, MAA_FREE_ACCESS_RULE, MAA_PICKUP_ACCESS_CHARGE, MAA_PINNED_PARKING_INCLUDED, MAA_DROP_ACCESS_CHARGE, MAA_PLACARD_POLICY, MAA_RESERVATION_CHECKLIST, MAA_VEHICLE_FIT_RULE, MAA_INTL_COMMUNICATION, MAA_TERMINAL_SUMMARY } from "@/data/airportFacts";
import { AIRPORT_SLABS } from "@/lib/pricing";
import { CANCELLATION_SUMMARY } from "@/data/cancellationPolicy";
import { HotelTransferPanel } from "@/components/airport/HotelTransferPanel";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";
const Footer = lazy(() => import("@/components/Footer"));
const AirportCorridorExplorer = lazy(() => import("@/components/airport/AirportCorridorExplorer"));

interface District {
  district: string;
  slug: string;
  location_count: number;
  meta_description: string | null;
}

const AirportTransfers = () => {
  const [districts, setDistricts] = useState<District[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDistricts = async () => {
      const { data, error } = await supabase
        .from('tn_locations')
        .select('district, slug, meta_description')
        .is('taluk', null)
        .eq('is_active', true)
        .order('district');
      
      if (!error && data) {
        // Get location counts for each district
        const { data: counts } = await supabase
          .from('tn_locations')
          .select('district')
          .eq('is_active', true);
        
        const countMap: Record<string, number> = {};
        counts?.forEach(loc => {
          countMap[loc.district] = (countMap[loc.district] || 0) + 1;
        });

        setDistricts(data.map(d => ({
          ...d,
          location_count: countMap[d.district] || 1
        })));
      }
      setLoading(false);
    };
    fetchDistricts();
  }, []);

  const popularRoutes = [
    { from: "Chennai Airport", to: "Coimbatore", distance: "505 km", time: "8 hrs", price: "₹8,500", published: false },
    { from: "Chennai Airport", to: "Madurai", distance: "460 km", time: "7 hrs", price: "₹7,800", published: false },
    { from: "Chennai Airport", to: "Trichy", distance: "330 km", time: "5 hrs", price: "₹5,600", published: false },
    { from: "Chennai Airport", to: "Pondicherry", distance: "150 km", time: "3 hrs", price: "₹3,200", published: true },
    { from: "Chennai Airport", to: "Tirupati", distance: "160 km", time: "3.5 hrs", price: "₹3,500", published: true },
    { from: "Chennai Airport", to: "Tirumala", distance: "180 km", time: "4 hrs", price: "₹4,200", published: true },
    { from: "Chennai Airport", to: "Vellore", distance: "145 km", time: "3 hrs", price: "₹2,600", published: false },
  ];

  const airportFaqs = [
    {
      question: "What is the Chennai Airport to Tirupati taxi fare?",
      answer: "Chennai Airport (MAA) to Tirupati is 160 km, one way. Published one-way transfer fares: Sedan ₹3,500, SUV (Ertiga / Carens) ₹5,800, Innova Crysta ₹9,050 and Tempo Traveller ₹14,050. Fare inclusive of all charges."
    },
    {
      question: "What is the Chennai Airport to Tirumala taxi fare?",
      answer: "Chennai Airport (MAA) to Tirumala is 180 km, one way. Published one-way transfer fares: Sedan ₹4,200, SUV (Ertiga / Carens) ₹6,300, Innova Crysta ₹9,520 and Tempo Traveller ₹15,550. Fare inclusive of all charges."
    },
    {
      question: "How long does City Cabs wait free of charge at Chennai Airport?",
      answer: `${MAA_WAITING_SUMMARY} ${MAA_WAITING_OVERAGE}`
    },
    {
      question: "How do I book a cab from Chennai Airport?",
      answer: "Book online at cabschennai.in or call +91 84282 97982. Provide your flight number, and we'll track it for on-time pickup at arrivals."
    },
    {
      question: "Is there extra charge for late night/early morning flights?",
      answer: "No night surcharge — the quoted price is the final price. If anything changes, the City Cabs team informs you upfront."
    },
    {
      question: "What if my flight is delayed?",
      answer: "Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide. If a delay is confirmed, we revise the pickup time. No extra waiting charges for flight delays."
    },
    {
      question: "Can I book a round trip or multi-day outstation?",
      answer: "Yes! Book round trips, multi-day tours, or one-way drops. We offer special packages for NRI visitors touring Tamil Nadu."
    },
    {
      question: "How much luggage can I carry?",
      answer: "Sedan: 2 large bags + 1 cabin bag. SUV: 4 large bags + 2 cabin bags. For extra luggage, we recommend SUV or Tempo Traveller."
    },
    {
      question: "Do you offer meet & greet service at Chennai Airport?",
      answer: "Yes! For pre-booked cab pickup, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); AAI permits taxi/cab Arrival-Kerb pickup for PRM and Senior Citizen passengers, subject to airport procedures. " + MAA_PLACARD_ANSWER
    },
    {
      question: "Are airport parking or toll charges extra?",
      answer: `${MAA_PICKUP_ACCESS_CHARGE} ${MAA_PINNED_PARKING_INCLUDED} ${MAA_DROP_ACCESS_CHARGE}`
    },
    {
      question: "What payment methods are accepted?",
      answer: MAA_PAYMENT_TRUST
    },
    {
      question: "Can I cancel or modify my airport transfer booking?",
      answer: CANCELLATION_SUMMARY
    },
    {
      question: "Is Chennai Airport pickup available for international flights?",
      answer: "Yes! We track both domestic and international flights. For international arrivals, we account for immigration and customs clearance time."
    },
    ...INTERNATIONAL_AIRPORT_FAQS,
    {
      question: "Do you provide child seats or infant carriers?",
      answer: "Yes, child safety seats and infant carriers are available on request at no extra charge. Please mention your requirement while booking."
    },
    {
      question: "How much is a Gummidipoondi to Chennai Airport (MAA) taxi?",
      answer: "Gummidipoondi to MAA is 60 km / about 1 hr 30 min via NH-16 and the Chennai Outer Ring Road. Flat sedan ₹1,800 and SUV ₹2,800; inclusions are confirmed in your quotation. Pre-booked trips are serviced 24/7, with flight monitoring on applicable pre-booked trips for Terminal 1 / Terminal 4 (Domestic) and Terminal 2 (International)."
    },
    {
      question: "Can I book a Kavaraipettai to Chennai Airport taxi?",
      answer: "Yes. Kavaraipettai is served as a pre-booked pickup area on the NH-16 corridor connecting to Chennai International Airport (MAA), roughly 1 hr 20 min via NH-16 south and the Outer Ring Road. Confirm the pickup address and current quotation when booking."
    },
    {
      question: "How do I book a Ponneri to Chennai Airport transfer?",
      answer: "Ponneri to Chennai Airport (MAA) is 52 km / 1 hr 10 min via GNT Road / NH-16 and the Outer Ring Road. The fare is confirmed in your quotation at booking. Pre-booked pickups use stationed-fleet service-area dispatch for LNG College, Ponneri railway station and residential addresses. Book online, WhatsApp +91 84282 97982 or call +91 84282 97982."
    },
    {
      question: "Which Chennai Airport terminal will my Gummidipoondi / Kavaraipettai / Ponneri cab drop me at?",
      answer: "Share your PNR at booking. We drop at Terminal 1 or Terminal 4 for domestic flights and at Terminal 2 (Anna International Terminal) for international flights. For arrivals, follow the current airport pickup instructions provided for West MLCP (terminals are connected to West MLCP and cab service counters are near its ground-floor entrance); PRM and senior-citizen passengers may continue to be picked up at the arrival kerb. Flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide."
    }
  ];

  const features = [
    { icon: Clock, title: "24/7 Pre-Booked Airport Pickup", desc: "Pre-booked pickups for all flights including red-eye arrivals, subject to booking confirmation" },
    { icon: Shield, title: "Flight Tracking", desc: "We monitor your flight and adjust pickup time for delays" },
    { icon: Users, title: "Meet & Greet", desc: "Driver meets you with a name board at the current airport pickup point" },
    { icon: Briefcase, title: "Luggage Assistance", desc: "Free help with bags, extra space for heavy luggage" },
    { icon: Car, title: "Clean AC Vehicles", desc: "Sanitized sedans, SUVs and tempo travellers" },
    { icon: Star, title: "Fixed Pricing", desc: "No surge pricing, no hidden charges, pay what you see" },
  ];

  // Current date for freshness signals
  const currentDate = SITE_CONTENT_REVISED;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": "https://cabschennai.in/airport-transfers#taxiservice",
        "name": "Chennai Airport Cab Booking - City Cabs",
        "description": "Book reliable airport taxi from Chennai International Airport (MAA) to all 38 districts in Tamil Nadu. 24/7 pre-booked pickup; flight monitoring and meet & greet on applicable bookings.",
        "url": "https://cabschennai.in/airport-transfers",
        "telephone": "+918428297982",
        "priceRange": "₹₹",
        "areaServed": [
          {
            "@type": "Airport",
            "name": "Chennai International Airport",
            "iataCode": "MAA",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Chennai",
              "addressRegion": "Tamil Nadu",
              "addressCountry": "IN"
            }
          },
          {
            "@type": "State",
            "name": "Tamil Nadu"
          }
        ],
        "serviceType": "Airport Transfer",
        "provider": { "@id": "https://cabschennai.in/airport-transfers#localbusiness" },
        "potentialAction": {
          "@type": "ReserveAction",
          "name": "Book Airport Cab",
          "target": {
            "@type": "EntryPoint",
            "urlTemplate": "https://cabschennai.in/airport-transfers"
          }
        },
        "offers": {
          "@type": "AggregateOffer",
          "priceCurrency": "INR",
          "lowPrice": "600",
          "highPrice": "25000",
          "offerCount": "3"
        }
      },
      buildGbpLocalBusiness({
        id: "https://cabschennai.in/airport-transfers#localbusiness",
        additionalTypes: [],
      }),
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/airport-transfers#webpage",
        "url": "https://cabschennai.in/airport-transfers",
        "name": "Chennai Airport Taxi | MAA Hotel Transfers & Booking",
        "description": "Book a Chennai Airport (MAA) transfer to hotels and destinations. Choose a destination, compare vehicles and check your fare before booking.",
        "datePublished": "2024-01-01",
        "dateModified": currentDate,
        "inLanguage": "en-IN",
        "isPartOf": {
          "@id": "https://cabschennai.in/#website"
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
            { "@type": "ListItem", "position": 2, "name": "Airport Transfers", "item": "https://cabschennai.in/airport-transfers" }
          ]
        }
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/airport-transfers#faq",
        "mainEntity": airportFaqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      ...PINNED_AIRPORT_ROUTES.map((r) => ({
        "@type": "Service",
        "@id": `https://cabschennai.in/airport-transfers#${r.routeId.toLowerCase().replace(/_/g, "-")}`,
        "name": `${r.origin} to ${r.destination} Taxi`,
        "serviceType": "One-way airport transfer",
        "description": r.answer,
        "provider": { "@id": "https://cabschennai.in/#localbusiness" },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "City", "name": r.destination }
        ],
        "offers": pinnedAirportOffers(r)
      })),
      {
        "@type": "Airport",
        "@id": "https://cabschennai.in/airport-transfers#airport",
        "name": "Chennai International Airport",
        "iataCode": "MAA",
        "url": "https://www.aai.aero/en/airports/chennai",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "GST Road, Meenambakkam",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600027",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 12.9941,
          "longitude": 80.1709
        }
      }
    ]
  };

  const seo = {
    title: "Chennai Airport Taxi | MAA Hotel Transfers & Booking",
    description: "Book a Chennai Airport (MAA) transfer to hotels and destinations. Choose a destination, compare vehicles and check your fare before booking.",
    keywords: "Chennai airport taxi, MAA airport cab, airport transfer Chennai, Chennai airport pickup, drop taxi Chennai airport, drop cab service from Chennai airport, one way cab booking, pre-book taxi India, private car hire Chennai, NRI airport transfer"
  };

  return (
    <>
      <SEOHead path="/airport-transfers" />
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        
        
        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/airport-transfers" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter - matches title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <meta name="revised" content={currentDate} />
        <script type="application/ld+json">{serializeGraph(jsonLd)}</script>
      </Helmet>

      <Header />
      
      <PageStickyNav 
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: "Airport Transfers" }
        ]}
        shareUrl="https://cabschennai.in/airport-transfers"
        shareTitle="Chennai Airport Taxi | MAA Hotel Transfers & Booking"
        shareDescription="Book a Chennai Airport (MAA) transfer to hotels and destinations. Choose a destination, compare vehicles and check your fare before booking."
      />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-accent/10 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-4">
                <Plane className="w-4 h-4 mr-1" />
                Chennai International Airport (MAA)
              </Badge>
              <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
                Chennai Airport Cab Booking
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">
                Reliable airport taxi service to <strong>all 38 Tamil Nadu districts</strong>. 
                24/7 pre-booked pickup, flight tracking, meet & greet. Perfect for NRI & international travelers.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link to="/?pickup=Chennai+Airport&serviceType=airport-transfer#booking" rel="nofollow">
                    <Car className="w-5 h-5 mr-2" />
                    Book Airport Cab Now
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href="tel:+918428297982">
                    <Phone className="w-5 h-5 mr-2" />
                    Call: 84282 97982
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* International arrival direct answer */}
        <section id="international-arrivals" className="py-8" aria-labelledby="intl-arrivals-heading">
          <div className="container mx-auto px-4 max-w-4xl">
            <Card className="border-primary/30">
              <CardContent className="p-6">
                <h2 id="intl-arrivals-heading" className="text-2xl font-bold mb-2 text-foreground flex items-center gap-2">
                  <Plane className="h-6 w-6 text-primary" aria-hidden="true" /> Arriving in Chennai from abroad?
                </h2>
                <p className="text-muted-foreground leading-relaxed">{INTERNATIONAL_ARRIVAL_ANSWER}</p>
                <ul className="mt-4 grid sm:grid-cols-2 gap-2 text-sm text-foreground">
                  {["AAI-informed pickup guidance (West MLCP)", "Terminal 1/4 Domestic · Terminal 2 International", "PRM & Senior Citizen kerb pickup per AAI", "Name placard pickup on request", "Cab & driver details before pickup", "Special requests confirmed before charging", "Secure online payment powered by Razorpay", "Booking reference on confirmation"].map((t) => (
                    <li key={t} className="flex items-start gap-2"><Shield className="h-4 w-4 mt-0.5 text-primary shrink-0" aria-hidden="true" />{t}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <HotelTransferPanel />

        <Suspense fallback={<div className="min-h-[36rem]" aria-hidden="true" />}><AirportCorridorExplorer /></Suspense>

        {/* Answer-first airport questions (crawler-visible, no accordion) */}
        <section id="airport-answers" className="py-10 md:py-12" aria-labelledby="airport-answers-heading">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 id="airport-answers-heading" className="sr-only">
              Chennai Airport taxi — direct answers
            </h2>
            <div className="space-y-8">
              {AIRPORT_ANSWERS.map((a) => (
                <article key={a.id}>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 text-foreground">{a.heading}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-3">{a.answer}</p>
                  <ul className="list-disc pl-5 space-y-1 text-sm md:text-base text-muted-foreground">
                    {a.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>


        {/* Features */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-8">Why Choose Our Airport Transfer Service?</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {features.map((feature, idx) => (
                <Card key={idx} className="text-center border-none shadow-sm">
                  <CardContent className="pt-6">
                    <feature.icon className="w-10 h-10 mx-auto text-primary mb-3" />
                    <h3 className="font-semibold text-sm mb-1">{feature.title}</h3>
                    <p className="text-xs text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Published airport transfer fares — canonical pinned routes */}
        <section id="pinned-airport-fares" className="py-12" aria-labelledby="pinned-airport-fares-heading">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 id="pinned-airport-fares-heading" className="text-2xl font-bold mb-2">
              Chennai Airport to Tirupati &amp; Tirumala — Published One-Way Fares
            </h2>
            <p className="text-muted-foreground mb-6">
              Fixed published one-way transfer fares. Fare inclusive of all charges.
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {PINNED_AIRPORT_ROUTES.map((r) => (
                <Card key={r.routeId}>
                  <CardHeader>
                    <CardTitle className="text-lg">
                      {r.origin} → {r.destination}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {r.distanceText} · {r.tripType} · Fare inclusive of all charges
                    </p>
                  </CardHeader>
                  <CardContent>
                    <table className="w-full text-sm">
                      <tbody>
                        <tr className="border-b"><td className="py-2">Sedan</td><td className="py-2 text-right font-semibold">{r.sedanText}</td></tr>
                        <tr className="border-b"><td className="py-2">SUV (Ertiga / Carens)</td><td className="py-2 text-right font-semibold">{r.suvText}</td></tr>
                        <tr className="border-b"><td className="py-2">Innova Crysta</td><td className="py-2 text-right font-semibold">{r.crystaText}</td></tr>
                        <tr><td className="py-2">Tempo Traveller</td><td className="py-2 text-right font-semibold">{r.tempoText}</td></tr>
                      </tbody>
                    </table>
                  </CardContent>
                </Card>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">{MAA_WAITING_SUMMARY} {MAA_WAITING_OVERAGE}</p>
            <p className="text-sm text-muted-foreground mt-2">
              Book online, call <a className="underline" href="tel:+918428297982">+91 84282 97982</a> or message us on WhatsApp.
            </p>
          </div>
        </section>

        {/* Pickup vs drop facts — citation-ready summary */}
        <section className="py-12 bg-muted/30" aria-labelledby="maa-pickup-drop-heading">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 id="maa-pickup-drop-heading" className="text-2xl font-bold mb-4">Airport Pickup vs Airport Drop at MAA: Key Facts</h2>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>{MAA_TERMINAL_SUMMARY}</li>
              <li>Airport pickup meeting point: West MLCP, following current AAI pickup instructions.</li>
              <li>{MAA_WAITING_SUMMARY}</li>
              <li>{MAA_WAITING_OVERAGE}</li>
              <li>{MAA_PICKUP_ACCESS_CHARGE}</li>
              <li>{MAA_PINNED_PARKING_INCLUDED}</li>
              <li>{MAA_DROP_ACCESS_CHARGE}</li>
              <li>{MAA_FREE_ACCESS_RULE}</li>
              <li>{MAA_PLACARD_POLICY}</li>
            </ul>
            <h3 className="text-lg font-semibold mt-6 mb-2 text-foreground">Flying in from abroad? Book your airport taxi before you travel</h3>
            <p className="text-muted-foreground">Picture landing at Terminal 2 after a long flight from Dubai or Singapore, with no Indian SIM yet. If you booked a private car with driver for pickup from the airport before leaving home, you already have the driver's name, number and meeting instructions. {MAA_INTL_COMMUNICATION}</p>
            <h3 className="text-lg font-semibold mt-6 mb-2 text-foreground">What to tell us when you reserve</h3>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
              {MAA_RESERVATION_CHECKLIST.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <p className="text-muted-foreground mt-2">{MAA_VEHICLE_FIT_RULE}</p>
            <p className="text-muted-foreground mt-4">Leaving the city for a flight? See <Link to="/chennai-airport-drop-taxi" className="text-primary underline">Chennai Airport drop taxi</Link> for early-morning and midnight departures.</p>
            <div className="mt-4"><Button asChild><a href="/#booking">Reserve your airport taxi</a></Button></div>
          </div>
        </section>

        {/* Popular Routes */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-2">Popular Airport Taxi Routes</h2>
            <p className="text-muted-foreground text-center mb-8">Most booked routes from Chennai Airport (MAA)</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
              {popularRoutes.map((route, idx) => (
                <Card key={idx} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Plane className="w-4 h-4 text-primary" />
                      <span className="text-sm font-medium">{route.from}</span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{route.to}</span>
                    </div>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{route.distance}</span>
                      <span>{route.time}</span>
                      <span className="font-semibold text-primary">{route.price}{route.published ? "" : "+"}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* All Districts */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-2">Airport Cab to All 38 Tamil Nadu Districts</h2>
            <p className="text-muted-foreground text-center mb-8">
              Click any district for detailed fare, route info and booking
            </p>
            
            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {[...Array(38)].map((_, i) => (
                  <div key={i} className="h-16 bg-muted animate-pulse rounded-lg" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {districts.map((district) => (
                  <Link
                    key={district.slug}
                    to={`/tamil-nadu/${district.slug}`}
                    className="group"
                  >
                    <Card className="hover:shadow-md hover:border-primary/50 transition-all h-full">
                      <CardContent className="p-3 flex items-center justify-between">
                        <div>
                          <p className="font-medium text-sm group-hover:text-primary transition-colors">
                            {district.district}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {district.location_count} locations
                          </p>
                        </div>
                        <MapPin className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <h2 className="text-2xl font-bold text-center mb-2">Airport Transfer Pricing</h2>
            <p className="text-sm text-muted-foreground text-center mb-8 max-w-2xl mx-auto">Fixed distance-band fares within the city; longer trips use the next band shown in your quote. {AIRPORT_CHARGE_DISCLOSURE}</p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card className="border-2 hover:border-primary transition-colors">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-lg">Sedan</CardTitle>
                  <p className="text-sm text-muted-foreground">Swift Dzire, Honda Amaze</p>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-3xl font-bold text-primary">₹{AIRPORT_SLABS.sedan[0].price.toLocaleString("en-IN")}</p>
                  <p className="text-sm text-muted-foreground">up to {AIRPORT_SLABS.sedan[0].maxKm} km · ₹{AIRPORT_SLABS.sedan[1].price.toLocaleString("en-IN")} for {AIRPORT_SLABS.sedan[0].maxKm}–{AIRPORT_SLABS.sedan[1].maxKm} km</p>
                  <p className="text-sm text-muted-foreground mt-2">4 passengers, 2 bags</p>
                  <Button className="w-full mt-4" asChild>
                    <Link to="/?pickup=Chennai+Airport&vehicle=sedan#booking" rel="nofollow">Book Sedan</Link>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="border-2 border-primary">
                <CardHeader className="text-center pb-2">
                  <Badge className="absolute -top-2 left-1/2 -translate-x-1/2">Popular</Badge>
                  <CardTitle className="text-lg">SUV</CardTitle>
                  <p className="text-sm text-muted-foreground">Toyota Innova, Ertiga</p>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-3xl font-bold text-primary">₹{AIRPORT_SLABS.suv[1].price.toLocaleString("en-IN")}</p>
                  <p className="text-sm text-muted-foreground">up to {AIRPORT_SLABS.suv[1].maxKm} km · ₹{AIRPORT_SLABS.suv[2].price.toLocaleString("en-IN")} for {AIRPORT_SLABS.suv[1].maxKm}–{AIRPORT_SLABS.suv[2].maxKm} km</p>
                  <p className="text-sm text-muted-foreground mt-2">5 passengers, 4 bags</p>
                  <Button className="w-full mt-4" asChild>
                    <Link to="/?pickup=Chennai+Airport&vehicle=suv#booking" rel="nofollow">Book SUV</Link>
                  </Button>
                </CardContent>
              </Card>
              
              <Card className="border-2 hover:border-primary transition-colors">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-lg">Tempo Traveller</CardTitle>
                  <p className="text-sm text-muted-foreground">12+1 standard · 18+1 / 21+1 / 24+1 on demand</p>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-3xl font-bold text-primary">₹{AIRPORT_SLABS.tempo[0].price.toLocaleString("en-IN")}</p>
                  <p className="text-sm text-muted-foreground">up to {AIRPORT_SLABS.tempo[0].maxKm} km</p>
                  <p className="text-sm text-muted-foreground mt-2">Groups & families</p>
                  <Button className="w-full mt-4" asChild>
                    <Link to="/?pickup=Chennai+Airport&vehicle=tempo#booking" rel="nofollow">Book Tempo</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Northern Chennai / SIPCOT corridor airport transfers — anchored, no new URLs */}
        <section id="north-chennai-airport" className="py-12 bg-muted/20">
          <div className="container mx-auto px-4 max-w-5xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Northern Chennai (SIPCOT Corridor) Airport Transfers — Gummidipoondi, Kavaraipettai & Ponneri</h2>
            <p className="speakable-answer text-sm md:text-base leading-relaxed text-muted-foreground mb-6">
              City Cabs Chennai serves pre-booked Chennai International Airport (MAA) transfers for the NH-16 corridor covering <strong>Gummidipoondi</strong>, <strong>Kavaraipettai</strong> and <strong>Ponneri</strong>. All three towns are in Tiruvallur district and connect toward MAA via NH-16 / GNT Road and the Chennai Outer Ring Road (ORR). Published fares are shown only where confirmed; flight monitoring is available for applicable pre-booked airport bookings using the flight details you provide, and name-board meet-and-greet at the current airport pickup point is available on request.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border rounded-lg overflow-hidden">
                <thead className="bg-muted">
                  <tr>
                    <th className="text-left p-3">From</th>
                    <th className="text-left p-3">Distance to MAA</th>
                    <th className="text-left p-3">Drive time</th>
                    <th className="text-left p-3">Sedan</th>
                    <th className="text-left p-3">SUV</th>
                    <th className="text-left p-3">Route</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-semibold"><Link to="/gummidipoondi-to-chennai-taxi#airport-transfer" className="hover:underline text-primary">Gummidipoondi</Link></td>
                    <td className="p-3">60 km</td>
                    <td className="p-3">1 hr 30 min</td>
                    <td className="p-3">₹1,800</td>
                    <td className="p-3">₹2,800</td>
                    <td className="p-3">NH-16 → ORR → GST Road</td>
                  </tr>
                  <tr className="border-t bg-muted/30">
                    <td className="p-3 font-semibold">Kavaraipettai</td>
                    <td className="p-3">58 km</td>
                    <td className="p-3">1 hr 20 min</td>
                    <td className="p-3" colSpan={2}>Quotation confirmed at booking</td>
                    <td className="p-3">NH-16 → ORR → GST Road</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-semibold">Ponneri</td>
                    <td className="p-3">52 km</td>
                    <td className="p-3">1 hr 10 min</td>
                    <td className="p-3">₹1,600</td>
                    <td className="p-3">₹2,600</td>
                    <td className="p-3">GNT Road → NH-16 → ORR</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mt-6">
              <Card>
                <CardContent className="pt-5 space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><Plane className="w-4 h-4 text-primary" />Gummidipoondi → MAA</h3>
                  <p className="text-sm text-muted-foreground">SIPCOT industrial estate, Gummidipoondi railway station and town centre. Terminal-aware drop (T1 / T4 domestic, T2 international). Leave 3 hours before international, 2.5 hours before domestic departures. GST invoice available on request for business travel. Local trips around town are covered on our <Link to="/gummidipoondi" className="text-primary hover:underline">Gummidipoondi taxi service</Link> page.</p>
                  <Link to="/gummidipoondi-to-chennai-taxi#airport-transfer" className="text-sm text-primary hover:underline inline-flex items-center gap-1">Full details <ArrowRight className="w-3 h-3" /></Link>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-5 space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><Plane className="w-4 h-4 text-primary" />Kavaraipettai → MAA</h3>
                  <p className="text-sm text-muted-foreground">Kavaraipettai is served as a pre-booked pickup area along the NH-16 corridor connecting to Chennai International Airport. Confirm the pickup address and current quotation when booking.</p>
                  <a href="https://wa.me/918428297982?text=Kavaraipettai%20to%20Chennai%20Airport" className="text-sm text-primary hover:underline inline-flex items-center gap-1">Book via WhatsApp <ArrowRight className="w-3 h-3" /></a>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-5 space-y-2">
                  <h3 className="font-semibold flex items-center gap-2"><Plane className="w-4 h-4 text-primary" />Ponneri → MAA</h3>
                  <p className="text-sm text-muted-foreground">GNT Road pickup — Ponneri railway station, LNG College, NGO Nagar and residential addresses are covered through stationed-fleet service-area dispatch. 1 hr 10 min door-to-terminal; fixed fare sedan ₹1,600 / SUV ₹2,600, inclusive of all charges.</p>
                  <a href="tel:+918428297982" className="text-sm text-primary hover:underline inline-flex items-center gap-1">Call for Ponneri pickup <ArrowRight className="w-3 h-3" /></a>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6 rounded-lg border p-4 bg-background">
              <h3 className="font-semibold mb-2">MAA terminal quick reference (shared for all three towns)</h3>
              <ul className="text-sm space-y-1">
                <li><strong>Terminal 1 (T1)</strong> — Domestic departures and arrivals.</li>
                <li><strong>Terminal 2 (T2)</strong> — Anna International Terminal; international departures and arrivals.</li>
                <li><strong>Terminal 4 (T4)</strong> — Domestic departures and arrivals.</li>
              </ul>
            </div>
          </div>
        </section>


        {/* International Travelers Content Section */}
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Drop Cab Service from Chennai Airport for International Travelers</h2>
            <div className="prose prose-sm dark:prose-invert max-w-none space-y-4 text-justify">
              <p className="text-muted-foreground leading-relaxed">
                Arriving at Chennai International Airport (MAA) and need a reliable <strong>drop cab service from Chennai airport</strong> to your destination? City Cabs Chennai specialises in seamless airport transfers for international passengers, NRIs returning home, and business travelers visiting Tamil Nadu. Unlike ride-hailing apps with unpredictable surge pricing, our <strong>airport transfer Chennai</strong> service offers fixed, transparent fares that you can <strong>pre-book from anywhere in the world</strong> before your flight lands.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our <strong>private car hire Chennai</strong> airport service includes flight monitoring on applicable pre-booked bookings — if a delay is confirmed, we revise the pickup time at no extra cost. Every vehicle is thoroughly sanitized, air-conditioned, and driven by a verified, English-speaking chauffeur who meets you with a personalised name board at the current airport pickup point. Whether you need a sedan for a solo business trip or an SUV for a family holiday, our fleet covers every requirement with professional service that matches international standards.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Planning onward travel? Our <strong>drop taxi service</strong> extends beyond city limits to all 38 districts of Tamil Nadu and neighbouring states. Book a <strong>one way cab booking</strong> from Chennai Airport to Pondicherry, Tirupati, Bangalore, Coimbatore, or Madurai — pay only for the distance traveled with no return fare. For NRI visitors touring multiple cities, we offer multi-day round trip packages with dedicated drivers who double as local guides. Advance booking is available by WhatsApp from any time zone. 24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We accept all major international payment methods including Visa, Mastercard, and UPI apps. Corporate travelers benefit from consolidated invoicing and priority dispatch. Rated 4.8★ on Google across 76 reviews, City Cabs is the trusted choice to <strong>pre-book taxi India</strong> airport transfers — ensuring your journey from landing to destination is comfortable, safe, and competitively priced.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-2xl font-bold text-center mb-8">Airport Transfer FAQs</h2>
            <Accordion type="single" collapsible className="space-y-4">
              {airportFaqs.map((faq, index) => (
                <AccordionItem 
                  key={index} 
                  value={`faq-${index}`} 
                  className="border rounded-lg px-6 bg-background"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Book Your Airport Transfer?
            </h2>
            <p className="text-lg opacity-90 mb-6">
              24/7 pre-booked pickup from Chennai Airport to anywhere in Tamil Nadu
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <a href="/#booking">Book Online Now</a>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer">
                  WhatsApp Us
                </a>
              </Button>
            </div>
          </div>
        </section>

        <QueryIntentBlock cluster={airportIntent} anchorId="airport-distance-fare" />
      </main>

      <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
    </>
  );
};

export default AirportTransfers;
