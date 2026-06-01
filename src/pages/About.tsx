import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
const Footer = lazy(() => import('@/components/Footer'));
import PageStickyNav from '@/components/PageStickyNav';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Car, Users, Award, Clock } from 'lucide-react';

export default function About() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://cabschennai.in/about#aboutpage",
        "url": "https://cabschennai.in/about",
        "name": "About City Cabs Chennai",
        "description": "Learn about City Cabs Chennai - Your trusted partner for premium outstation cab services in Chennai.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/og-image.jpg",
        "url": "https://cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "geo": { "@id": "https://cabschennai.in/about#geo" },
        "telephone": "+918428297982",
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "review": [
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Rajesh Kumar" },
            "datePublished": "2024-11-15",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "Excellent service with professional drivers and well-maintained vehicles. Highly recommended for outstation trips from Chennai."
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Meena Sundaram" },
            "datePublished": "2024-10-20",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "Used City Cabs for a family trip to Pondicherry. Clean car, polite driver, on-time pickup. Best outstation cab service in Chennai."
          },
          {
            "@type": "Review",
            "author": { "@type": "Person", "name": "Karthik V" },
            "datePublished": "2024-09-08",
            "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
            "reviewBody": "Booked airport transfer from Chennai Airport. Driver tracked my flight and was waiting. Transparent pricing with no hidden charges."
          }
        ],
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/about#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "About", "item": "https://cabschennai.in/about" }
        ]
      },
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "alternateName": "City Cabs Outstation",
        "url": "https://cabschennai.in",
        "logo": { "@id": "https://cabschennai.in/about#logo" },
        "foundingDate": "2015",
        "founder": { "@id": "https://cabschennai.in/about#founder" },
        "numberOfEmployees": { "@type": "QuantitativeValue", "minValue": 25, "maxValue": 75 },
        "slogan": "Chennai's Most Trusted Outstation Cab Service",
        "knowsAbout": [
          "Outstation taxi service",
          "Chennai International Airport (MAA) transfers",
          "One-way drop taxi",
          "Round-trip outstation cabs",
          "Tempo traveller hire",
          "Luxury car rental with chauffeur",
          "Tamil Nadu travel",
          "South India pilgrimage logistics"
        ],
        "award": [
          "10,000+ completed outstation trips since 2015",
          "4.8 / 5 average customer rating across 2,450+ reviews"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-8428297982",
          "contactType": "Customer Service",
          "availableLanguage": ["English", "Tamil", "Hindi", "Telugu"]
        },
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends",
          "https://maps.google.com/?cid=15051048667743216335"
        ]
      },
      {
        // Founder Person entity — required for AI assistants to answer
        // "who runs cabschennai.in" with a stable, citable entity.
        "@type": "Person",
        "@id": "https://cabschennai.in/about#founder",
        "name": "Reddyvaari Suresh Ganapathy Reddy",
        "jobTitle": "Founder & CEO",
        "worksFor": { "@id": "https://cabschennai.in/#organization" },
        "knowsAbout": [
          "Outstation taxi operations",
          "South India travel logistics",
          "Fleet management",
          "Driver training and verification"
        ],
        "url": "https://cabschennai.in/about"
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/about#webpage",
        "url": "https://cabschennai.in/about",
        "name": "About City Cabs Chennai",
        "description": "Professional taxi service in Chennai with experienced drivers and well-maintained fleet.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "datePublished": "2024-01-15",
        "dateModified": new Date().toISOString().split('T')[0]
      },
      {
        "@type": "GeoCoordinates",
        "@id": "https://cabschennai.in/about#geo",
        "latitude": "13.0950",
        "longitude": "80.1995"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/about#logo",
        "url": "https://cabschennai.in/city-cabs-logo-512.png",
        "width": "250",
        "height": "60",
        "caption": "City Cabs Chennai Logo"
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/about#faq",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Who is City Cabs Outstation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "City Cabs Outstation is a premier outstation cab service provider based in Chennai, offering reliable, comfortable, and affordable taxi services across Tamil Nadu and South India since many years."
            }
          },
          {
            "@type": "Question",
            "name": "What areas does City Cabs Outstation serve?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We serve Chennai and all major destinations across Tamil Nadu, Andhra Pradesh, Karnataka, and Kerala. Popular routes include Chennai to Bangalore, Pondicherry, Tirupati, Madurai, and many more."
            }
          },
          {
            "@type": "Question",
            "name": "Are your drivers verified and professional?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, all our drivers are thoroughly background-verified, professionally trained, and experienced in long-distance travel. They prioritize passenger safety and comfort."
            }
          },
          {
            "@type": "Question",
            "name": "What types of vehicles do you offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer a diverse fleet including Sedans (Swift Dzire, Etios), SUVs (Innova, Ertiga), and Maxi Cabs for groups. All vehicles are well-maintained and air-conditioned."
            }
          },
          {
            "@type": "Question",
            "name": "Is City Cabs Outstation available 24/7?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, our booking and customer support services are available 24/7. You can book a cab any time of day or night for airport transfers, emergency travel, or planned trips."
            }
          }
        ]
      }
    ]
  };

  const faqs = [
    {
      question: "Who is City Cabs Outstation?",
      answer: "City Cabs Outstation is a premier outstation cab service provider based in Chennai, offering reliable, comfortable, and affordable taxi services across Tamil Nadu and South India since many years. We've grown to become one of Chennai's most trusted names in outstation travel."
    },
    {
      question: "What areas does City Cabs Outstation serve?",
      answer: "We serve Chennai and all major destinations across Tamil Nadu, Andhra Pradesh, Karnataka, and Kerala. Popular routes include Chennai to Bangalore, Pondicherry, Tirupati, Madurai, Coimbatore, Ooty, and many more."
    },
    {
      question: "Are your drivers verified and professional?",
      answer: "Yes, all our drivers are thoroughly background-verified, professionally trained, and experienced in long-distance travel. They prioritize passenger safety and comfort, and are familiar with routes across South India."
    },
    {
      question: "What types of vehicles do you offer?",
      answer: "We offer a diverse fleet including Sedans (Swift Dzire, Etios, Hyundai Aura), SUVs (Innova, Ertiga, Crysta), and Maxi Cabs for groups. All vehicles are well-maintained, air-conditioned, and regularly serviced."
    },
    {
      question: "Is City Cabs Outstation available 24/7?",
      answer: "Yes, our booking and customer support services are available 24/7. You can book a cab any time of day or night for airport transfers, emergency travel, or planned trips."
    }
  ];

  const seo = {
    title: "About City Cabs Outstation | Trusted Outstation Taxi Since 2015",
    description: "Chennai's trusted outstation cab provider since 2015. Professional drivers, well-maintained fleet, 24/7 support. Serving 10,000+ happy customers across Tamil Nadu.",
    keywords: "City Cabs Outstation, Chennai cab company, trusted taxi service Chennai, about City Cabs, drop taxi Chennai"
  };

  return (
    <>
      <SEOHead path="/about" />
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        
        
        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/about" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter - matches title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        {/* Sticky Navigation Bar */}
        <PageStickyNav 
          breadcrumbs={[{ label: "About" }]}
          shareUrl="https://cabschennai.in/about"
          shareTitle="About City Cabs Outstation | Premium Outstation Taxi Service"
          shareDescription="Your trusted partner for premium outstation cab services in Chennai. Professional drivers, well-maintained fleet, and 24/7 support."
        />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-10 md:py-12">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
                About City Cabs Outstation
              </h1>
              <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto text-justify">
                Your trusted partner for premium outstation taxi services in Chennai. 
                We believe in making every journey comfortable, safe, and memorable.
              </p>
            </div>
          </section>

          {/* Our Story */}
          <section className="py-16 bg-background" id="our-story">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="prose prose-lg max-w-none">
                  <p className="text-muted-foreground text-justify">
                    Founded in Chennai, City Cabs has been serving customers with dedication and excellence 
                    for years. We started with a simple mission: to provide reliable, comfortable, and 
                    affordable outstation taxi services that customers can trust.
                  </p>
                  <p className="text-muted-foreground mb-4 text-justify">
                    Today, we've grown to become one of Chennai's most trusted names in outstation travel, 
                    serving thousands of happy customers across Tamil Nadu and beyond. Our commitment to 
                    quality service, professional drivers, and well-maintained vehicles has earned us the 
                    trust of families and corporate clients alike.
                  </p>
                  <p className="text-muted-foreground text-justify">
                    Whether you're planning a family vacation, a business trip, or a weekend getaway, 
                    City Cabs is here to make your journey smooth, safe, and enjoyable.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Founder & Company stats — E-E-A-T signal for AI assistants
              ("who runs cabschennai.in" grounding). Visible content mirrors
              the Person + Organization JSON-LD above so crawlers can
              cross-reference. */}
          <section className="py-12 bg-background" id="founder-stats">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8 items-start">
                <div>
                  <h2 className="text-2xl font-bold mb-3">Founder</h2>
                  <p className="text-base font-semibold text-foreground mb-1">Reddyvaari Suresh Ganapathy Reddy</p>
                  <p className="text-sm text-muted-foreground mb-3">Founder &amp; CEO · Chennai, Tamil Nadu</p>
                  <p className="text-muted-foreground text-justify">
                    Suresh founded City Cabs Chennai in 2015 with a single sedan and a simple promise — transparent
                    per-km fares, verified drivers and a phone that's always answered. Over a decade later, that
                    promise still defines the company: every driver is police-verified, every fare is itemised, and
                    the +91 84282 97982 line is staffed 24/7 by humans, not bots.
                  </p>
                </div>
                <div className="bg-muted/30 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-4">Company at a glance</h3>
                  <ul className="space-y-2 text-sm">
                    <li><span className="font-semibold text-foreground">Founded:</span> 2015 in Chennai, Tamil Nadu</li>
                    <li><span className="font-semibold text-foreground">Headquarters:</span> Anna Nagar West Extension, Chennai 600101</li>
                    <li><span className="font-semibold text-foreground">Fleet:</span> Sedans, SUVs, 12–26 seater tempo travellers, luxury cars</li>
                    <li><span className="font-semibold text-foreground">Coverage:</span> Chennai + Tamil Nadu, Andhra Pradesh, Karnataka, Kerala</li>
                    <li><span className="font-semibold text-foreground">Completed trips:</span> 10,000+ outstation journeys since 2015</li>
                    <li><span className="font-semibold text-foreground">Rating:</span> 4.8 / 5 from 2,450+ verified reviews</li>
                    <li><span className="font-semibold text-foreground">Availability:</span> 24×7 booking by phone, WhatsApp and web</li>
                    <li><span className="font-semibold text-foreground">Languages:</span> English, Tamil, Hindi, Telugu</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="py-16 bg-muted/30" id="why-choose-us">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">Why Choose City Cabs Outstation?</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Car className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Well-Maintained Fleet</h3>
                      <p className="text-muted-foreground text-justify">
                        Our vehicles undergo regular maintenance and safety checks to ensure your comfort and safety.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Users className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Professional Drivers</h3>
                      <p className="text-muted-foreground text-justify">
                        Experienced, courteous, and trained drivers who prioritize your safety and comfort.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Award className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">Transparent Pricing</h3>
                      <p className="text-muted-foreground text-justify">
                        No hidden charges. What you see is what you pay. Clear, upfront pricing for all services.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center space-y-4">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Clock className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold">24/7 Support</h3>
                      <p className="text-muted-foreground text-justify">
                        Round-the-clock customer support to assist you before, during, and after your journey.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Our Mission */}
          <section className="py-16 bg-background" id="our-mission">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground mb-4 text-justify">
                  To provide safe, reliable, and comfortable transportation services that exceed our 
                  customers' expectations. We strive to make every journey a pleasant experience through 
                  professional service, modern vehicles, and unwavering commitment to customer satisfaction.
                </p>
              </div>
            </div>
          </section>

          {/* Our Values */}
          <section className="py-16 bg-muted/30" id="our-values">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Our Core Values</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Safety First</h3>
                    <p className="text-muted-foreground text-justify">
                      Your safety is our top priority. All our drivers are verified, trained, and our 
                      vehicles meet the highest safety standards.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Customer Satisfaction</h3>
                    <p className="text-muted-foreground text-justify">
                      We go the extra mile to ensure every customer has a positive experience with us.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Reliability</h3>
                    <p className="text-muted-foreground text-justify">
                      On-time pickups, professional service, and consistent quality - that's our promise.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Transparency</h3>
                    <p className="text-muted-foreground text-justify">
                      Clear pricing, honest communication, and no hidden charges - always.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="py-16 bg-background" id="about-faq">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl font-bold mb-8">Frequently Asked Questions</h2>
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
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card"></div>}>
          <Footer />
        </Suspense>
      </div>
    </>
  );
}
