import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { Crown, Star, Shield, Users, Car, Phone, MessageCircle, Globe, Briefcase, CheckCircle2, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/Header";
import PageStickyNav from "@/components/PageStickyNav";
import { buildFleetItemList } from "@/data/fleetSchemas";
import SEOHead from "@/components/SEOHead";
import { siteConfig, companyNAP } from "@/config/seoConfig";

const Footer = lazy(() => import("@/components/Footer"));

const WHATSAPP_BASE = "https://wa.me/918428297982";

const fleet = [
  {
    name: "Toyota Innova Crysta",
    tagline: "The Gold Standard of Comfort",
    seats: "6+1",
    luggage: "3 Large + 2 Small",
    features: ["Captain seats with recline", "Rear AC vents", "Spacious boot space", "Diesel engine – highway efficient"],
    ideal: "Family trips, corporate travel, airport transfers",
    whatsappMsg: "Hi, I'd like to book a Toyota Innova Crysta luxury cab in Chennai.",
  },
  {
    name: "Toyota Innova Hycross",
    tagline: "Hybrid Luxury Redefined",
    seats: "6+1",
    luggage: "3 Large + 2 Small",
    features: ["Hybrid powertrain – smooth & silent", "Ottoman seats (2nd row)", "Panoramic sunroof", "Connected car technology"],
    ideal: "Premium airport transfers, executive travel",
    whatsappMsg: "Hi, I'd like to book a Toyota Innova Hycross luxury cab in Chennai.",
  },
  {
    name: "Toyota Fortuner",
    tagline: "Commanding Presence on Every Road",
    seats: "6+1",
    luggage: "4 Large",
    features: ["4x4 capability", "Premium leather interior", "Powerful diesel engine", "High ground clearance"],
    ideal: "VIP travel, hill station tours, corporate events",
    whatsappMsg: "Hi, I'd like to book a Toyota Fortuner luxury cab in Chennai.",
  },
  {
    name: "Mercedes-Benz C-Class",
    tagline: "Executive Elegance",
    seats: "4",
    luggage: "2 Large + 1 Small",
    features: ["AMG body styling", "MBUX infotainment system", "Ambient lighting", "Premium Burmester sound"],
    ideal: "Corporate executives, wedding car, VIP transfers",
    whatsappMsg: "Hi, I'd like to book a Mercedes C-Class luxury car in Chennai.",
  },
  {
    name: "Mercedes-Benz E-Class",
    tagline: "The Pinnacle of Business Travel",
    seats: "4",
    luggage: "2 Large + 2 Small",
    features: ["Rear executive seats with massage", "Extended wheelbase", "Air suspension ride", "Rear entertainment screens"],
    ideal: "CEO-level transfers, diplomatic travel, luxury weddings",
    whatsappMsg: "Hi, I'd like to book a Mercedes E-Class luxury car in Chennai.",
  },
  {
    name: "Luxury Tempo Traveller",
    tagline: "Group Travel in Grand Style",
    seats: "12-16",
    luggage: "8+ Large bags",
    features: ["Push-back recliner seats", "Individual AC vents", "LED entertainment system", "Ample standing height"],
    ideal: "Large groups, pilgrimages, corporate outings, weddings",
    whatsappMsg: "Hi, I'd like to book a Luxury Tempo Traveller in Chennai.",
  },
  {
    name: "Toyota Vellfire",
    tagline: "Ultra-Premium Luxury MPV",
    seats: "6",
    luggage: "3 Large",
    features: ["Power Ottoman executive seats", "Twin moonroof", "JBL premium audio", "Electric sliding doors"],
    ideal: "Ultra-VIP travel, celebrity transfers, luxury weddings",
    whatsappMsg: "Hi, I'd like to book a Toyota Vellfire luxury cab in Chennai.",
  },
];

const faqs = [
  {
    q: "What luxury vehicles are available for hire in Chennai?",
    a: "Our premium fleet includes the Toyota Innova Crysta, Innova Hycross, Toyota Fortuner, Mercedes-Benz C-Class and E-Class, Luxury Tempo Traveller, and the Toyota Vellfire. Every vehicle is chauffeur-driven with a professionally trained driver, making it ideal for airport transfers, corporate travel, wedding car hire, and outstation journeys across Tamil Nadu and South India.",
  },
  {
    q: "Can I pre-book a luxury cab for Chennai airport pickup as an international traveler?",
    a: "Absolutely. NRI and international travelers can pre-book a luxury airport transfer via WhatsApp or our website. We offer flight tracking, meet-and-greet at arrivals, complimentary 45-minute waiting time, and multilingual driver assistance. Our drop cab service from Chennai airport covers all domestic and international terminals at MAA.",
  },
  {
    q: "What is the pricing for a luxury car rental in Chennai?",
    a: "Luxury car rental pricing varies by vehicle and trip type. Innova Crysta starts from ₹18/km for outstation one-way bookings, while Mercedes and Vellfire are quoted on request. All fares are transparent with no hidden charges. Visit our Tariff page or WhatsApp us for an instant personalised quote.",
  },
  {
    q: "Do you offer one-way luxury cab booking from Chennai?",
    a: "Yes, we offer genuine one-way luxury cab booking from Chennai to destinations like Bangalore, Pondicherry, Tirupati, Coimbatore, and more. You pay only for the distance traveled — no return fare. This drop taxi service is popular among business travelers and NRIs who need a premium single-direction transfer.",
  },
  {
    q: "Can I book a luxury Tempo Traveller for a group pilgrimage or wedding?",
    a: "Yes, our Luxury Tempo Traveller (12-16 seater) with push-back recliner seats and individual AC vents is perfect for group pilgrimages to Tirupati, Rameshwaram, or Madurai, as well as wedding guest transportation across Chennai and Tamil Nadu. Book via WhatsApp for customised group packages.",
  },
  {
    q: "Is corporate billing and GST invoicing available for luxury car rentals?",
    a: "Yes. We provide GST-compliant invoicing, corporate billing accounts, and monthly statements for businesses. Many multinational companies and IT firms in Chennai use our luxury fleet for executive travel, client pickups, and employee transportation with dedicated account management.",
  },
];

const whyChoose = [
  { icon: Shield, title: "Verified Professional Chauffeurs", desc: "Background-verified, uniformed drivers trained in executive etiquette, defensive driving, and route optimisation for a safe, premium experience." },
  { icon: Globe, title: "Multilingual Driver Support", desc: "Drivers fluent in English, Tamil, and Hindi ensure seamless communication for international travelers, NRIs, and corporate clients arriving at Chennai airport." },
  { icon: Briefcase, title: "Corporate & Event Solutions", desc: "Dedicated fleet for corporate roadshows, wedding convoys, MICE events, and VIP transfers with customised branding and coordination support." },
  { icon: Star, title: "Transparent Premium Pricing", desc: "No surge pricing, no hidden fees. Get an instant WhatsApp quote with complete fare breakdown including tolls, parking, and driver allowance." },
];

export default function LuxuryCarRental() {
  const pageUrl = `${siteConfig.siteUrl}/luxury-car-rental-chennai`;
  const pageTitle = "Luxury Car Rental Chennai ₹3,500 | BMW · Audi · 4.8★";
  const pageDescription = "Book luxury car rental in Chennai — Innova Crysta, Fortuner, Mercedes, Vellfire & Tempo Traveller. Chauffeur-driven, airport & outstation.";

  const schemaData = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TaxiService",
        "@id": `${pageUrl}#taxiservice`,
        name: "City Cabs Chennai – Luxury Car Rental",
        description: pageDescription,
        url: pageUrl,
        areaServed: { "@type": "City", name: "Chennai", "@id": "https://en.wikipedia.org/wiki/Chennai" },
        provider: {
          "@type": "LocalBusiness",
          "@id": `${siteConfig.siteUrl}/#localbusiness`,
          name: companyNAP.name,
          telephone: companyNAP.telephone,
          email: companyNAP.email,
          address: companyNAP.address,
          openingHoursSpecification: companyNAP.openingHoursSpecification,
          aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", ratingCount: "2450", reviewCount: "1850", bestRating: "5", worstRating: "1" },
          review: [
            { "@type": "Review", author: { "@type": "Person", name: "Dr. Sanjay Mehta" }, datePublished: "2025-11-02", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Hired a Toyota Vellfire for airport pickup of international clients. Immaculate vehicle, professional chauffeur in uniform. Best luxury car rental experience in Chennai." },
            { "@type": "Review", author: { "@type": "Person", name: "Kavitha Ramachandran" }, datePublished: "2025-09-15", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Mercedes E-Class for our CEO's Chennai visit. The chauffeur was exceptionally professional and knew the city well. Premium service at reasonable rates." },
            { "@type": "Review", author: { "@type": "Person", name: "NRI Visitor - Ganesh P" }, datePublished: "2025-07-28", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Pre-booked an Innova Crysta from India for my family trip. Excellent condition, GPS tracked, driver spoke English fluently. Perfect for NRI travelers visiting Chennai." }
          ],
          sameAs: [
            "https://www.facebook.com/share/18hzDi9h45/",
            "https://www.instagram.com/citycabsoutstation/",
            "https://www.youtube.com/@taxitrends",
            "https://x.com/city_cab_chn"
          ],
        },
        availableChannel: { "@type": "ServiceChannel", serviceUrl: pageUrl, servicePhone: siteConfig.phone },
      },
      {
        "@type": "Service",
        name: "Luxury Car Rental Chennai",
        description: "Premium chauffeur-driven luxury car hire in Chennai including Innova Crysta, Hycross, Fortuner, Mercedes C-Class, E-Class, Vellfire and Luxury Tempo Traveller for airport transfers, corporate travel, weddings, and outstation tours.",
        provider: { "@id": `${siteConfig.siteUrl}/#localbusiness` },
        areaServed: "Chennai",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Luxury Fleet",
          numberOfItems: fleet.length,
          itemListElement: fleet.map((v) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: v.name, description: v.tagline },
          })),
        },
      },
      {
        "@type": "Service",
        name: "Drop Cab Service from Chennai Airport",
        description: "Premium luxury drop taxi service from Chennai International Airport (MAA) with flight tracking, meet-and-greet, and one way cab booking to any destination.",
        provider: { "@id": `${siteConfig.siteUrl}/#localbusiness` },
        areaServed: "Chennai",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.siteUrl}/services` },
          { "@type": "ListItem", position: 3, name: "Luxury Car Rental Chennai", item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(f => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  }), []);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/luxury-car-rental-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="luxury car rental Chennai, Innova Crysta hire Chennai, Toyota Fortuner rental, Mercedes rental Chennai, Toyota Vellfire booking, drop taxi service, one way cab booking, drop cab service from Chennai airport, private car hire India, premium cab booking Chennai, luxury tempo traveller Chennai, chauffeur driven car Chennai, NRI airport transfer Chennai, pre-book luxury taxi India" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={`${siteConfig.siteUrl}${siteConfig.defaultImage}`} />
        <meta property="og:site_name" content={siteConfig.siteName} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={`${siteConfig.siteUrl}${siteConfig.defaultImage}`} />
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
        <script type="application/ld+json">{JSON.stringify(buildFleetItemList(["suv"], "City Cabs Chennai — Luxury SUV Fleet"))}</script>
      </Helmet>

      <Header />
      <PageStickyNav
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Luxury Car Rental" },
        ]}
        shareUrl={pageUrl}
        shareTitle={pageTitle}
      />

      <main>
        {/* Hero */}
        <section className="relative bg-gradient-to-br from-primary/10 via-background to-accent/10 py-12 md:py-20">
          <div className="container px-4 max-w-5xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4 text-xs"><Crown className="h-3 w-3 mr-1 inline" />Premium Fleet</Badge>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              Luxury Car Rental in Chennai
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
              Chauffeur-driven Innova Crysta, Hycross, Fortuner, Mercedes-Benz, Vellfire &amp; Luxury Tempo Traveller for airport transfers, corporate travel, weddings, and outstation tours across South India.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hi, I'd like to book a luxury car rental in Chennai.")}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="h-5 w-5" /> Book Now on WhatsApp
                </Button>
              </a>
              <a href="tel:+918428297982">
                <Button size="lg" variant="outline" className="gap-2">
                  <Phone className="h-5 w-5" /> Call for Enquiry
                </Button>
              </a>
            </div>
          </div>
        </section>

        {/* Fleet Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container px-4 max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">Our Luxury Fleet</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">Hand-picked premium vehicles maintained to the highest standards — available for drop taxi service, one way cab booking, airport transfers, and multi-day outstation journeys.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {fleet.map((v) => (
                <Card key={v.name} className="border-2 border-primary/10 hover:border-primary/30 transition-all hover:shadow-lg">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-2 mb-1">
                      <Crown className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">{v.name}</CardTitle>
                    </div>
                    <p className="text-sm text-muted-foreground italic">{v.tagline}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex gap-4 text-sm">
                      <span className="flex items-center gap-1"><Users className="h-4 w-4 text-primary" />{v.seats} Seats</span>
                      <span className="flex items-center gap-1"><Car className="h-4 w-4 text-primary" />{v.luggage}</span>
                    </div>
                    <ul className="space-y-1">
                      {v.features.map(f => (
                        <li key={f} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />{f}
                        </li>
                      ))}
                    </ul>
                    <p className="text-xs text-muted-foreground"><strong>Ideal for:</strong> {v.ideal}</p>
                    <a href={`${WHATSAPP_BASE}?text=${encodeURIComponent(v.whatsappMsg)}`} target="_blank" rel="noopener noreferrer" className="block">
                      <Button className="w-full gap-2 bg-green-600 hover:bg-green-700 text-white">
                        <MessageCircle className="h-4 w-4" /> Book Now
                      </Button>
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* International Traveler Content Section */}
        <section className="py-12 md:py-16">
          <div className="container px-4 max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Premium Drop Taxi Service &amp; Airport Transfers for Global Travelers</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
              <p>
                Planning your arrival at Chennai International Airport (MAA)? City Cabs Chennai offers a seamless <strong>drop cab service from Chennai airport</strong> in luxury vehicles that match international standards of comfort and hospitality. Whether you are an NRI returning home, a corporate executive on a business visit, or an international tourist exploring Tamil Nadu, our premium fleet ensures your ground transportation is as refined as your journey demands.
              </p>
              <p>
                Our <strong>one way cab booking</strong> platform allows you to pre-book a luxury Innova Crysta, Fortuner, or Mercedes-Benz from anywhere in the world via WhatsApp — no app download required. Simply share your flight details, preferred vehicle, and destination, and our chauffeur will be waiting at the arrivals hall with a name board, ready to assist with luggage and guide you to your vehicle. This hassle-free <strong>private car hire</strong> model is trusted by thousands of international travelers who value punctuality, safety, and comfort.
              </p>
              <p>
                Beyond airport pickups, our <strong>drop taxi service</strong> extends to popular outstation routes — Chennai to Bangalore, Pondicherry, Tirupati, Coimbatore, Ooty, and across all 38 districts of Tamil Nadu. Every luxury <strong>one way cab booking</strong> includes transparent per-kilometre pricing, real-time GPS tracking shared via WhatsApp, and zero surge pricing regardless of time or season. For corporate clients, we offer GST invoicing, monthly billing cycles, and dedicated account managers to streamline your travel logistics.
              </p>
              <p>
                International travelers can also <strong>pre-book luxury taxi</strong> services for multi-day South India tours — from temple circuits covering Madurai, Rameshwaram, and Thanjavur to hill station retreats in Kodaikanal and Munnar. Our multilingual chauffeurs (English, Tamil, Hindi) double as knowledgeable guides, ensuring you experience the culture, cuisine, and heritage of the region with a trusted local companion behind the wheel.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container px-4 max-w-5xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center">Why Choose Our Luxury Fleet?</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {whyChoose.map(item => (
                <Card key={item.title} className="border border-primary/10">
                  <CardContent className="pt-6 flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Tariff CTA */}
        <section className="py-10 md:py-14">
          <div className="container px-4 max-w-3xl mx-auto text-center">
            <Sparkles className="h-8 w-8 text-primary mx-auto mb-3" />
            <h2 className="text-2xl font-bold mb-3">Luxury Cab Tariff &amp; Packages</h2>
            <p className="text-muted-foreground mb-6">View our complete fare structure for all vehicle types including luxury options. Transparent per-kilometre rates with no hidden charges.</p>
            <Link to="/tariff">
              <Button variant="outline" size="lg" className="gap-2">
                <Crown className="h-4 w-4" /> View Luxury Tariff
              </Button>
            </Link>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-12 md:py-16 bg-muted/30">
          <div className="container px-4 max-w-3xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-center">Frequently Asked Questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-sm sm:text-base">{faq.q}</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 md:py-16 bg-gradient-to-r from-primary/10 to-secondary/10">
          <div className="container px-4 max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Travel in Luxury?</h2>
            <p className="text-muted-foreground mb-6">WhatsApp us with your travel dates, preferred vehicle, and destination for an instant personalised quote. Available 24/7 for bookings across Chennai and South India.</p>
            <div className="flex flex-wrap justify-center gap-3">
              <a href={`${WHATSAPP_BASE}?text=${encodeURIComponent("Hi, I'd like to enquire about luxury car rental in Chennai.")}`} target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="gap-2 bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="h-5 w-5" /> Book Now on WhatsApp
                </Button>
              </a>
              <a href="tel:+918428297982">
                <Button size="lg" variant="outline" className="gap-2">
                  <Phone className="h-5 w-5" /> +91 84282 97982
                </Button>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-64 bg-card" />}>
        <Footer />
      </Suspense>
    </div>
  );
}
