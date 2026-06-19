import { lazy, Suspense, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Car, Phone, Heart, Star, CheckCircle, Users, Sparkles } from "lucide-react";

const Footer = lazy(() => import("@/components/Footer"));

const WeddingCarHireChennai = () => {
  const currentDate = new Date().toISOString().split("T")[0];
  const pageUrl = "https://cabschennai.in/wedding-car-hire-chennai";
  const pageTitle = "Wedding Car Hire Chennai | Marriage Car | From ₹5,000";
  const pageDescription = "Wedding car hire in Chennai — decorated Innova Crysta, Fortuner, Mercedes for marriage. Guest transport with tempo traveller. Book wedding cab now!";

  const faqs = [
    { question: "How much does a wedding car cost in Chennai?", answer: "Wedding car hire starts at ₹5,000 for decorated sedan. Innova Crysta from ₹8,000, Fortuner from ₹12,000, and Mercedes from ₹20,000. Prices include decoration, driver, and 8 hours of service." },
    { question: "Can you provide guest transport for weddings?", answer: "Yes! We offer tempo travellers (12-26 seater) for wedding guest pickup and drop. Coordinated transport for multiple pickup points. Rates start at ₹25/km for tempo traveller." },
    { question: "Do you decorate the wedding car?", answer: "Yes, we offer flower decoration packages for wedding cars. Roses, jasmine, and ribbon decoration options. Basic decoration is complimentary; premium floral decoration available at ₹2,000 extra." },
    { question: "Can I book wedding cars for multiple days?", answer: "Absolutely! Multi-day packages available for engagement, wedding day, and reception. Special rates for 2-3 day bookings. Contact us for custom wedding transport packages." },
    { question: "What luxury cars are available for weddings?", answer: "Innova Crysta, Toyota Fortuner, Mercedes C-Class, Mercedes E-Class, BMW 5 Series, and Toyota Vellfire. All vehicles come chauffeur-driven with professional, uniformed drivers." },
  ];

  const schema = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: pageTitle, description: pageDescription, dateModified: currentDate, isPartOf: { "@id": "https://cabschennai.in/#website" }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` }, speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", ".speakable-intro"] } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://cabschennai.in/services" },
        { "@type": "ListItem", position: 3, name: "Wedding Car Hire", item: pageUrl }
      ]},
      { "@type": ["TaxiService", "Service"], name: "Wedding Car Hire Chennai - City Cabs", provider: { "@id": "https://cabschennai.in/#organization" }, serviceType: "Wedding Car Rental", areaServed: [{ "@type": "City", name: "Chennai" }, { "@type": "State", name: "Tamil Nadu" }], description: "Premium wedding car hire service in Chennai with decorated vehicles and guest transport.", offers: { "@type": "AggregateOffer", lowPrice: "5000", highPrice: "20000", priceCurrency: "INR", offerCount: "5", availability: "https://schema.org/InStock" } },
      { "@type": "FAQPage", mainEntity: faqs.map(f => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) },
      { "@type": "LocalBusiness", name: "City Cabs Chennai", telephone: "+918428297982", priceRange: "₹₹", aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5", worstRating: "1", ratingCount: "2450", reviewCount: "1850" }, review: [
        { "@type": "Review", author: { "@type": "Person", name: "Lakshmi Narayanan" }, datePublished: "2025-11-25", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Hired a decorated Innova Crysta for my daughter's wedding. The car looked stunning and the driver was very professional. Best wedding car hire service in Chennai." },
        { "@type": "Review", author: { "@type": "Person", name: "Deepika Rajan" }, datePublished: "2025-09-08", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Booked 3 tempo travellers for wedding guest transport from Chennai to Mahabalipuram. All vehicles arrived on time, guests were comfortable. Excellent event transportation." },
        { "@type": "Review", author: { "@type": "Person", name: "Arun Prakash" }, datePublished: "2025-07-30", reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" }, reviewBody: "Mercedes E-Class for our reception was perfect. The uniformed chauffeur added a premium touch. Very reasonable rates compared to other wedding car rental services in Chennai." }
      ] }
    ]
  }), [currentDate]);

  const vehicles = [
    { name: "Sedan (Decorated)", price: "From ₹5,000", desc: "Swift Dzire / Honda Amaze with decoration" },
    { name: "Innova Crysta", price: "From ₹8,000", desc: "Premium MPV, ideal for bride/groom" },
    { name: "Toyota Fortuner", price: "From ₹12,000", desc: "Luxury SUV with premium decoration" },
    { name: "Mercedes C/E Class", price: "From ₹20,000", desc: "Ultra-luxury wedding car" },
    { name: "Tempo Traveller", price: "₹25/km", desc: "12-26 seater for guest transport" },
  ];

  return (
    <>
      <SEOHead path="/wedding-car-hire-chennai" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content="wedding car hire Chennai, marriage car booking Chennai, wedding cab Chennai, decorated car for wedding, wedding guest transport, bridal car Chennai, Innova for wedding Chennai, luxury wedding car, wedding transport service, event car hire Chennai" />
        <link rel="canonical" href={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav breadcrumbs={[{ label: "Services", href: "/services" }, { label: "Wedding Car Hire" }]} shareUrl={pageUrl} shareTitle={pageTitle} shareDescription={pageDescription} />

        <main className="flex-1">
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
            <div className="container mx-auto px-4 text-center max-w-4xl">
              <Badge variant="secondary" className="mb-4"><Heart className="w-4 h-4 mr-1" />Wedding Specialist</Badge>
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Wedding Car Hire in Chennai</h1>
              <p className="speakable-intro text-lg md:text-xl text-muted-foreground mb-6">Make your special day perfect with decorated luxury cars. Innova Crysta, Fortuner, Mercedes, and guest transport with tempo travellers.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild><Link to="/#booking"><Sparkles className="w-5 h-5 mr-2" />Book Wedding Car</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-5 h-5 mr-2" />Call: 84282 97982</a></Button>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-5xl">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Wedding Vehicle Options & Pricing</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {vehicles.map((v, i) => (
                  <Card key={i} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5">
                      <h3 className="font-bold text-lg mb-1">{v.name}</h3>
                      <Badge className="bg-primary text-primary-foreground mb-2">{v.price}</Badge>
                      <p className="text-sm text-muted-foreground">{v.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 bg-background">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Complete Wedding Transport Solutions in Chennai</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>Your wedding day deserves the perfect ride. City Cabs Chennai offers premium wedding car hire services with beautifully decorated vehicles for the bride, groom, and family. From elegant Innova Crysta and rugged Fortuner to ultra-luxury Mercedes and BMW, our wedding fleet ensures your special day is memorable. Every wedding car comes with a professional, uniformed chauffeur and complimentary basic flower decoration.</p>
                <p>Beyond the main wedding car, we provide comprehensive guest transport solutions. Our tempo travellers and mini buses can handle large guest groups with coordinated pickups from multiple locations — hotels, railway stations, and airports. We work closely with wedding planners and event managers to ensure seamless transport logistics for engagement ceremonies, wedding functions, reception events, and post-wedding outstation trips.</p>
                <p>Book your wedding car hire in Chennai well in advance, especially during wedding season (April-June, November-February). NRI families can pre-book the entire wedding transport package online. We offer multi-day packages covering engagement, mehendi, wedding, and reception at discounted rates. Call +91 84282 97982 for a custom wedding transport quotation tailored to your requirements.</p>
              </div>
            </div>
          </section>

          <section className="py-12 bg-muted/30">
            <div className="container mx-auto px-4 max-w-4xl">
              <h2 className="text-2xl md:text-3xl font-bold mb-6">Wedding Car Hire Chennai — FAQs</h2>
              <Accordion type="single" collapsible className="space-y-3">
                {faqs.map((faq, i) => (
                  <AccordionItem key={i} value={`faq-${i}`} className="border rounded-lg px-6 bg-card">
                    <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </section>

          <section className="py-12 bg-gradient-to-r from-primary/10 to-secondary/10 text-center">
            <div className="container mx-auto px-4">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Plan Your Wedding Transport Now</h2>
              <p className="text-muted-foreground mb-6 max-w-xl mx-auto">Book early for best availability during wedding season. Custom packages for every budget.</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Button size="lg" asChild><Link to="/#booking">Get Wedding Quote</Link></Button>
                <Button size="lg" variant="outline" asChild><a href="tel:+918428297982"><Phone className="w-4 h-4 mr-2" />+91 8428297982</a></Button>
              </div>
            </div>
          </section>
        </main>
        <Suspense fallback={<div className="h-64 bg-card" />}><Footer /></Suspense>
      </div>
    </>
  );
};

export default WeddingCarHireChennai;
