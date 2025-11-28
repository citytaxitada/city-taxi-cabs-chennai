import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Card, CardContent } from '@/components/ui/card';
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
        "isPartOf": { "@id": "https://cabschennai.in/about#website" }
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/about#localbusiness",
        "name": "City Cabs Chennai",
        "image": { "@id": "https://cabschennai.in/about#logo" },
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
        "aggregateRating": { "@id": "https://cabschennai.in/about#rating" }
      },
      {
        "@type": "FAQPage",
        "@id": "https://cabschennai.in/about#faqpage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How long has City Cabs Chennai been in service?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "City Cabs Chennai has been serving customers for years, growing to become one of Chennai's most trusted names in outstation travel with thousands of satisfied customers."
            }
          },
          {
            "@type": "Question",
            "name": "What makes City Cabs Chennai different from other taxi services?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We stand out with our professional drivers, well-maintained vehicles, transparent pricing, 24/7 customer support, and commitment to safety and customer satisfaction."
            }
          },
          {
            "@type": "Question",
            "name": "Are City Cabs Chennai drivers verified?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, all our drivers are thoroughly verified, trained, and experienced. We prioritize your safety and comfort with professional, courteous drivers."
            }
          },
          {
            "@type": "Question",
            "name": "What is the company's mission?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Our mission is to provide safe, reliable, and comfortable transportation services that exceed customer expectations through professional service and modern vehicles."
            }
          },
          {
            "@type": "Question",
            "name": "Do you serve corporate clients?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we serve both families and corporate clients with dedicated service, reliable transportation solutions, and flexible booking options for business travel needs."
            }
          }
        ]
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
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/about#organization" }
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/about#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": { "@id": "https://cabschennai.in/about#logo" },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/about#webpage",
        "url": "https://cabschennai.in/about",
        "name": "About City Cabs Chennai",
        "description": "Professional taxi service in Chennai with experienced drivers and well-maintained fleet.",
        "isPartOf": { "@id": "https://cabschennai.in/about#website" }
      },
      {
        "@type": "GeoCoordinates",
        "@id": "https://cabschennai.in/about#geo",
        "latitude": "13.0827",
        "longitude": "80.2707"
      },
      {
        "@type": "ImageObject",
        "@id": "https://cabschennai.in/about#logo",
        "url": "https://cabschennai.in/logo.png",
        "width": "250",
        "height": "60",
        "caption": "City Cabs Chennai Logo"
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>About Us - City Cabs Chennai | Premium Outstation Taxi Service</title>
        <meta name="description" content="Learn about City Cabs Chennai - Your trusted partner for premium outstation cab services in Chennai. Professional drivers, well-maintained fleet, and 24/7 customer support." />
        <script type="application/ld+json">
          {JSON.stringify(schemaGraph)}
        </script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-16">
            <div className="container mx-auto px-4">
              <h1 className="text-4xl md:text-5xl font-bold text-center mb-6">
                About City Cabs Chennai
              </h1>
              <p className="text-xl text-center text-muted-foreground max-w-3xl mx-auto text-justify">
                Your trusted partner for premium outstation taxi services in Chennai. 
                We believe in making every journey comfortable, safe, and memorable.
              </p>
            </div>
          </section>

          {/* Our Story */}
          <section className="py-16 bg-background">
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
          <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center mb-12">Why Choose City Cabs?</h2>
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
          <section className="py-16 bg-background">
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
          <section className="py-16 bg-muted/30">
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
        </main>

        <Footer />
      </div>
    </>
  );
}