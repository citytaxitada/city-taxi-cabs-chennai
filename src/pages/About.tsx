import { lazy, Suspense } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
const Footer = lazy(() => import('@/components/Footer'));
import SocialShare from '@/components/SocialShare';
import TimestampBadge from '@/components/TimestampBadge';
import SEOHead from '@/components/SEOHead';
import { Card, CardContent } from '@/components/ui/card';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Car, Users, Award, Clock, Home } from 'lucide-react';

export default function About() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://cabschennai.in/about#aboutpage",
        "url": "https://cabschennai.in/about",
        "name": "About City Cabs Outstation",
        "description": "Learn about City Cabs Outstation - Your trusted partner for premium outstation cab services in Chennai.",
        "isPartOf": { "@id": "https://cabschennai.in/about#website" }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/about#localbusiness",
        "name": "City Cabs Outstation",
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
        "aggregateRating": { "@id": "https://cabschennai.in/about#rating" },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        }
      },
      {
        "@type": "Review",
        "@id": "https://cabschennai.in/about#review",
        "itemReviewed": { "@id": "https://cabschennai.in/about#localbusiness" },
        "author": { "@type": "Person", "name": "Verified Customer" },
        "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" },
        "reviewBody": "Excellent service with professional drivers and well-maintained vehicles. Highly recommended for outstation trips."
      },
      {
        "@type": "AggregateRating",
        "@id": "https://cabschennai.in/about#rating",
        "itemReviewed": { "@id": "https://cabschennai.in/about#localbusiness" },
        "ratingValue": "4.8",
        "bestRating": "5",
        "worstRating": "1",
        "ratingCount": "250"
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
        "@id": "https://cabschennai.in/about#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Outstation",
        "publisher": { "@id": "https://cabschennai.in/about#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/about#organization",
        "name": "City Cabs Outstation",
        "url": "https://cabschennai.in",
        "logo": { "@id": "https://cabschennai.in/about#logo" },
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
          "availableLanguage": ["English", "Tamil", "Hindi"]
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/about#webpage",
        "url": "https://cabschennai.in/about",
        "name": "About City Cabs Outstation",
        "description": "Professional taxi service in Chennai with experienced drivers and well-maintained fleet.",
        "isPartOf": { "@id": "https://cabschennai.in/about#website" },
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18"
      },
      {
        "@type": "GeoCoordinates",
        "@id": "https://cabschennai.in/about#geo",
        "latitude": "12.9941",
        "longitude": "80.1709"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/about#logo",
        "url": "https://cabschennai.in/logo.png",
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
    keywords: "City Cabs Outstation, Chennai cab company, trusted taxi service Chennai, about City Cabs"
  };

  return (
    <>
      <SEOHead path="/about" />
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <link rel="canonical" href="https://cabschennai.in/about" />
        
        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/about" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Outstation" />
        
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
        
        <main className="flex-1">
          {/* Breadcrumb */}
          <div className="container mx-auto px-4 pt-20 pb-4">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild>
                    <Link to="/" className="flex items-center gap-1">
                      <Home className="h-4 w-4" />
                      Home
                    </Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>About</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </div>

          {/* Timestamp Badge */}
          <div className="container mx-auto px-4 pt-2 pb-4 flex justify-center">
            <TimestampBadge />
          </div>

          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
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

          {/* Social Share */}
          <div className="container mx-auto px-4">
            <SocialShare 
              url="https://cabschennai.in/about"
              title="About City Cabs Outstation | Premium Outstation Taxi Service"
              description="Your trusted partner for premium outstation cab services in Chennai. Professional drivers, well-maintained fleet, and 24/7 support."
            />
          </div>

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
