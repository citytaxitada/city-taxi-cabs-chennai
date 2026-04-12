import { useState, lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import { Search } from "lucide-react";
import PageStickyNav from "@/components/PageStickyNav";
import SEOHead from "@/components/SEOHead";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const faqCategories = [
  {
    id: "booking",
    name: "Booking & Reservations",
    faqs: [
      {
        question: "How do I book an outstation cab from Chennai?",
        answer: "Booking a cab with City Cabs Chennai is easy! You can book instantly by calling +91 84282 97982, messaging us on WhatsApp at +91 84282 97982, or filling out our online booking form on the website. Our team will confirm your booking within minutes and send you the driver details before your trip. We operate 24/7, so you can book anytime."
      },
      {
        question: "Can I book a cab for same-day travel?",
        answer: "Yes, we accept same-day bookings subject to vehicle availability. For best results, we recommend booking at least 2-4 hours in advance. For outstation trips, booking a day in advance ensures better planning and vehicle allocation."
      },
      {
        question: "How far in advance should I book for outstation trips?",
        answer: "For guaranteed availability, we recommend booking 24-48 hours in advance for outstation trips. During peak seasons (festivals, holidays, weekends), booking 3-5 days ahead is advisable. However, we do accommodate last-minute bookings whenever possible."
      },
      {
        question: "Can I modify or reschedule my booking?",
        answer: "Yes, you can modify your booking up to 6 hours before the scheduled pickup time without any charges. Changes include date, time, pickup location, or destination. Contact our support team via phone or WhatsApp to make modifications."
      }
    ]
  },
  {
    id: "pricing",
    name: "Pricing & Payment",
    faqs: [
      {
        question: "What is the one-way cab fare from Chennai to Bangalore?",
        answer: "One-way cab fare from Chennai to Bangalore starts from ₹4,200 for a sedan and ₹6,000 for an SUV. The fare includes distance charges of approximately 350km. Additional charges apply for tolls (₹500-600), parking, and night surcharges if applicable. For accurate quotes based on your specific pickup and drop location, contact us with your travel details."
      },
      {
        question: "How is the cab fare calculated for outstation trips?",
        answer: "Outstation one-way fares are calculated at ₹14-15/km for sedans and ₹20-21/km for SUVs, with minimum kilometer charges based on the route. Round trip fares are ₹13/km for sedans and ₹17/km for SUVs with a minimum of 250km per day. Additional charges include driver bata (₹400-600/day), toll charges (actual), parking fees, night surcharges (10-20% for trips between 10 PM-6 AM), and applicable GST. We provide transparent pricing with no hidden charges."
      },
      {
        question: "What payment methods do you accept for cab bookings?",
        answer: "We accept multiple convenient payment options including Cash, all major UPI apps (Google Pay, PhonePe, Paytm), Credit/Debit/International/AMEX cards, and all major digital wallets. For card payments processed through the payment gateway, a convenience fee of 3.5% is applicable. You can choose to pay online while booking or pay the driver directly after the trip completion."
      },
      {
        question: "Is there a minimum kilometer charge for one-way drop trips?",
        answer: "Yes, for one-way drop trips, minimum kilometer charges of 140km apply for certain routes to cover the return fuel costs for the driver. This ensures sustainable pricing while offering you the convenience of one-way service. The minimum charge varies based on your specific destination and route. Contact our team with your travel details for an accurate quote and transparent pricing."
      },
      {
        question: "Are toll charges included in the fare?",
        answer: "Toll charges are not included in the base fare and are charged separately at actual cost. We provide an estimate of toll charges when you book, so there are no surprises. All toll receipts are provided for your reference."
      }
    ]
  },
  {
    id: "services",
    name: "Services & Vehicles",
    faqs: [
      {
        question: "Do you provide airport pickup services in Chennai?",
        answer: "Yes, we specialize in Chennai Airport (MAA) transfers with reliable pickup and drop services. Our drivers track your flight arrivals in real-time and provide meet & greet services at the terminal. Airport transfer fares range from ₹600-₹2,500 depending on your destination within Chennai and vehicle type chosen. We're available 24/7 for all domestic and international flights."
      },
      {
        question: "What types of vehicles are available for booking?",
        answer: "We offer a diverse fleet of well-maintained vehicles to suit every need and budget: Sedans (Swift Dzire, Honda Amaze, Hyundai Aura) for 4 passengers, Premium Sedans (Honda City, Ciaz) for comfortable travel, SUVs/MUVs (Innova Crysta, Marazzo, Ertiga) for 6-7 passengers, and Luxury vehicles (Fortuner, Toyota Hycross) for premium comfort. All vehicles are sanitized, air-conditioned, and regularly serviced."
      },
      {
        question: "Can I make multiple stops during an outstation trip?",
        answer: "Yes, you can request multiple stops during your journey. For round trip and full-day packages, multiple stops are included within the package limits. For one-way trips, additional stops can be accommodated with prior notice, and you'll only be charged for the total distance traveled. Please inform us about your intended stops when making the booking for better route planning."
      },
      {
        question: "Do you provide cabs for Tirupati darshan from Chennai?",
        answer: "Yes, we offer specialized pilgrim packages for Tirupati Balaji darshan from Chennai. Our Tirupati package includes round-trip transportation, experienced drivers familiar with the route and temple timings, waiting time at Tirumala temple, and accommodation of elderly passengers with wheelchair assistance if needed. Package starts from ₹4,500 for sedan and ₹6,500 for SUV. We can also arrange for VIP darshan tickets through our local contacts upon request."
      },
      {
        question: "Can I book a cab for multiple days or outstation tour packages?",
        answer: "Absolutely! We offer flexible multi-day tour packages for family vacations, honeymoon trips, corporate travel, and group tours. Our customizable packages cover popular destinations like Ooty-Coonoor-Mysore circuit, Kodaikanal tour, Rameshwaram-Madurai temple circuit, Pondicherry-Mahabalipuram coastal tour, and Kerala backwaters exploration. Packages include vehicle, driver, fuel, and driver accommodation. Contact us with your itinerary and we'll create a personalized package for you."
      }
    ]
  },
  {
    id: "drivers",
    name: "Drivers & Safety",
    faqs: [
      {
        question: "Are your drivers experienced and verified for outstation trips?",
        answer: "Absolutely! All our drivers undergo thorough background verification, possess valid licenses, and have extensive experience driving on highways and long-distance routes. They are professionally trained, well-versed with popular routes across Tamil Nadu, Karnataka, Andhra Pradesh, and Kerala, and are committed to passenger safety and comfort throughout the journey."
      },
      {
        question: "Are the cabs equipped with GPS tracking?",
        answer: "Yes, all our vehicles are equipped with GPS tracking systems. This allows us to monitor trips in real-time, provide accurate ETAs, and ensure your safety throughout the journey. You can also request live location sharing during your trip."
      },
      {
        question: "What safety measures do you follow?",
        answer: "We prioritize passenger safety with regular vehicle maintenance, verified drivers with background checks, GPS tracking, sanitized vehicles, first-aid kits in all cabs, 24/7 customer support, and emergency contact protocols. Our drivers are trained in safe driving practices and customer service."
      }
    ]
  },
  {
    id: "cancellation",
    name: "Cancellation & Refund",
    faqs: [
      {
        question: "What is your cancellation policy for cab bookings?",
        answer: "We offer flexible cancellation terms. Free cancellation is available up to 6 hours before the scheduled pickup time without any charges. Cancellations made between 3-6 hours before pickup may incur 25% of the booking amount, and cancellations within 3 hours of pickup time will incur 50% of the total fare. No-shows are charged 100% of the booking amount."
      },
      {
        question: "How do I get a refund if I cancel my booking?",
        answer: "For eligible cancellations, refunds are processed within 5-7 business days to the original payment method. If you paid via UPI or card, the amount will be credited to the same account. For cash bookings with advance payment, refunds are processed via bank transfer."
      },
      {
        question: "What happens if the driver is late or doesn't show up?",
        answer: "In the rare case of driver delay beyond 15 minutes, we provide a 10% discount on your fare. If a driver doesn't show up, we arrange an immediate replacement and provide compensation in the form of future ride credits. Our 24/7 support ensures minimal disruption to your travel plans."
      }
    ]
  },
  {
    id: "general",
    name: "General Questions",
    faqs: [
      {
        question: "Do you operate 24/7?",
        answer: "Yes, City Cabs Chennai operates 24/7, 365 days a year. Whether you need an early morning airport pickup, late-night drop, or an outstation trip on holidays, we're always available. Our customer support team is also available round the clock."
      },
      {
        question: "Can I book a cab for someone else?",
        answer: "Yes, you can book a cab for friends, family, or colleagues. Simply provide the passenger's name and contact number during booking. The driver will contact the passenger directly for pickup coordination. This is popular for airport pickups for visiting guests."
      },
      {
        question: "Do you provide child seats or car seats?",
        answer: "Yes, we provide child safety seats on request at no extra charge. Please mention your requirement while booking so we can arrange a vehicle with the appropriate child seat. We have seats suitable for infants, toddlers, and young children."
      }
    ]
  }
];

const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const pageUrl = "https://cabschennai.in/faq";
  const pageTitle = "FAQ | Frequently Asked Questions | City Cabs Chennai";

  // Flatten all FAQs for search
  const allFaqs = faqCategories.flatMap(category => 
    category.faqs.map(faq => ({ ...faq, categoryId: category.id, categoryName: category.name }))
  );

  // Filter FAQs based on search and category
  const filteredFaqs = allFaqs.filter(faq => {
    const matchesSearch = searchTerm === "" || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === null || faq.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Group filtered FAQs by category
  const groupedFaqs = faqCategories.map(category => ({
    ...category,
    faqs: filteredFaqs.filter(faq => faq.categoryId === category.id)
  })).filter(category => category.faqs.length > 0);

  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        "url": pageUrl,
        "name": pageTitle,
        "description": "Find answers to frequently asked questions about City Cabs Chennai services, booking, pricing, cancellation, and more.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "datePublished": "2024-01-15",
        "dateModified": new Date().toISOString().split('T')[0]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://cabschennai.in"
          },
          {
            "@type": "ListItem",
            "position": 2,
            "name": "FAQ",
            "item": pageUrl
          }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": allFaqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/faq#localbusiness",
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
          { "@type": "Review", "author": { "@type": "Person", "name": "Vikram Chandran" }, "datePublished": "2025-11-05", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "All my questions about pricing and cancellation were answered clearly on their FAQ page. The actual service matched exactly what was promised. Very trustworthy cab company." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Shobana Ravi" }, "datePublished": "2025-09-02", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Transparent policies, no hidden charges. Their FAQ covers everything from luggage limits to child seats. The customer service team was also very helpful when I called." }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/faq" />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content="Find answers to frequently asked questions about City Cabs Chennai services, booking, pricing, cancellation policies, and more." />
        <meta name="keywords" content="cab FAQ Chennai, taxi questions, outstation cab FAQ, airport transfer FAQ, cab booking help, drop taxi FAQ" />
        
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content="Find answers to common questions about cab services in Chennai." />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content="Find answers to common questions about cab services in Chennai." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaData)}
        </script>
      </Helmet>

      <Header />
      
      {/* Sticky Navigation Bar */}
      <PageStickyNav 
        breadcrumbs={[{ label: "FAQ" }]}
        shareUrl={pageUrl}
        shareTitle="FAQ | City Cabs Chennai"
        shareDescription="Find answers to frequently asked questions about cab services, booking, pricing, and more."
      />
      
      <main className="min-h-screen">

        {/* FAQ Content */}
        <section className="py-8 md:py-10">
          <div className="container px-4">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Find answers to common questions about our cab booking services, pricing, cancellation policies, and more.
              </p>
            </div>

            {/* Search and Filter */}
            <div className="max-w-3xl mx-auto mb-8 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search questions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 justify-center">
                <Button
                  variant={selectedCategory === null ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(null)}
                >
                  All
                </Button>
                {faqCategories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="max-w-3xl mx-auto space-y-8">
              {groupedFaqs.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No questions found matching your search.</p>
                </div>
              ) : (
                groupedFaqs.map((category) => (
                  <div key={category.id} id={category.id} className="scroll-mt-20">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Badge variant="outline">{category.name}</Badge>
                    </h2>
                    <Accordion type="single" collapsible className="space-y-3">
                      {category.faqs.map((faq, index) => (
                        <AccordionItem 
                          key={index} 
                          value={`${category.id}-${index}`} 
                          className="border rounded-lg px-6 bg-background"
                        >
                          <AccordionTrigger className="text-left hover:no-underline">
                            <span className="font-semibold text-sm md:text-base">{faq.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground text-sm md:text-base">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))
              )}
            </div>

            {/* Contact CTA */}
            <div className="max-w-3xl mx-auto mt-12 text-center p-8 bg-muted/30 rounded-2xl">
              <h2 className="text-2xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-muted-foreground mb-6">
                Can't find the answer you're looking for? Our team is here to help 24/7.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg">
                  <a href="tel:+918428297982">Call +91 84282 97982</a>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <a href="https://wa.me/918428297982" target="_blank" rel="noopener noreferrer">
                    WhatsApp Us
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-64 bg-card"></div>}>
        <Footer />
      </Suspense>
    </>
  );
};

export default FAQPage;
