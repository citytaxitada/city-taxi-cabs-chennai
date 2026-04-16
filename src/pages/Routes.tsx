import { useState, useMemo, lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { Link, useNavigate } from "react-router-dom";
import { MapPin, ArrowRight, Filter, Search, Car, X, Phone } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Header from "@/components/Header";
const Footer = lazy(() => import("@/components/Footer"));
import RouteDetailModal from "@/components/RouteDetailModal";
import { getRouteByDestination, RouteDetail } from "@/data/routeDetails";
import {
  allRoutes,
  filterRoutes,
  DestinationType,
  DistanceRange,
  FareRange,
  destinationTypeLabels,
  distanceRangeLabels,
  fareRangeLabels,
} from "@/data/allRoutes";

const Routes = () => {
  const navigate = useNavigate();
  const [selectedRoute, setSelectedRoute] = useState<RouteDetail | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [destinationType, setDestinationType] = useState<DestinationType | "all">("all");
  const [distanceRange, setDistanceRange] = useState<DistanceRange | "all">("all");
  const [fareRange, setFareRange] = useState<FareRange | "all">("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredRoutes = useMemo(() => {
    return filterRoutes(allRoutes, {
      destinationType,
      distanceRange,
      fareRange,
      searchQuery,
    });
  }, [destinationType, distanceRange, fareRange, searchQuery]);

  const handleRouteClick = (destination: string, hasDetailedInfo: boolean) => {
    if (hasDetailedInfo) {
      const routeDetail = getRouteByDestination(destination);
      if (routeDetail) {
        setSelectedRoute(routeDetail);
        setIsModalOpen(true);
      }
    } else {
      // Navigate to home with booking section
      navigate("/#booking");
    }
  };

  const clearFilters = () => {
    setSearchQuery("");
    setDestinationType("all");
    setDistanceRange("all");
    setFareRange("all");
  };

  const hasActiveFilters = searchQuery || destinationType !== "all" || distanceRange !== "all" || fareRange !== "all";

  // Schema markup for rich results
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/routes",
        "url": "https://cabschennai.in/routes",
        "name": "Popular Cab Routes from Chennai | City Cabs Outstation",
        "description": "Explore 30+ popular outstation cab routes from Chennai. Book reliable taxi service to Pondicherry, Tirupati, Bangalore, Ooty, Kodaikanal & more destinations.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "datePublished": "2024-01-15",
        "dateModified": new Date().toISOString().split('T')[0]
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in" },
          { "@type": "ListItem", "position": 2, "name": "Routes", "item": "https://cabschennai.in/routes" }
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/#localbusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": "+91-8428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "priceRange": "₹₹",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/city_taxi_chennai/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.8",
          "bestRating": "5",
          "worstRating": "1",
          "ratingCount": "2450",
          "reviewCount": "1850"
        },
        "review": [
          { "@type": "Review", "author": { "@type": "Person", "name": "Saravanan P" }, "datePublished": "2025-10-22", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Took Chennai to Pondicherry route via ECR. Driver suggested the best stops along the way. Comfortable sedan, transparent fare. Will book again for outstation trips." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Gomathi Devi" }, "datePublished": "2025-08-30", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Family pilgrimage from Chennai to Tirupati. Driver knew the temple routes perfectly. Clean SUV, safe driving. Best cab for popular outstation routes." }
        ]
      },
      {
        "@type": "ItemList",
        "name": "Popular Outstation Routes from Chennai",
        "numberOfItems": allRoutes.length,
        "itemListElement": allRoutes.slice(0, 10).map((route, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "item": {
            "@type": "TaxiService",
            "name": `Chennai to ${route.to} Cab`,
            "description": `Book ${route.destinationType} cab from Chennai to ${route.to} (${route.distanceDisplay}, ${route.duration})`,
            "provider": { "@id": "https://cabschennai.in/#localbusiness" },
            "areaServed": [
              { "@type": "City", "name": "Chennai" },
              { "@type": "Place", "name": route.to }
            ],
            "priceRange": `₹${route.sedanFare.min.toLocaleString()} - ₹${route.maxiCabFare.max.toLocaleString()}`
          }
        }))
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are the most popular outstation routes from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The most popular outstation routes from Chennai include Pondicherry (150 km), Tirupati (135 km), Bangalore (350 km), Kanchipuram (75 km), Vellore (140 km), Mahabalipuram (60 km), Ooty (560 km), and Kodaikanal (465 km). City Cabs offers reliable cab services to all these destinations."
            }
          },
          {
            "@type": "Question",
            "name": "How much does a cab from Chennai to Pondicherry cost?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Chennai to Pondicherry cab fare ranges from ₹3,000-₹3,500 for Sedan, ₹4,500-₹4,800 for SUV, and ₹11,600-₹12,000 for Maxi Cab. The journey covers 150 km and takes approximately 3 hours via ECR or OMR route."
            }
          },
          {
            "@type": "Question",
            "name": "Can I book a one-way cab from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, City Cabs offers one-way drop service to all destinations. You pay only for the distance traveled with no return charges. Minimum billing is 130 km for one-way trips."
            }
          },
          {
            "@type": "Question",
            "name": "What types of vehicles are available for outstation travel?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We offer Sedan (4+1 seater - Swift Dzire, Etios), SUV (6+1 seater - Innova, Ertiga), and Maxi Cab (up to 12 seater - Crysta, Tempo Traveller) for outstation travel from Chennai."
            }
          },
          {
            "@type": "Question",
            "name": "How do I book an outstation cab from Chennai?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can book an outstation cab through our website cabschennai.in, call us at +91 84282 97982, or WhatsApp us directly. We provide instant confirmation and 24/7 booking support."
            }
          }
        ]
      },
      {
        "@type": "Service",
        "name": "Outstation Cab Service from Chennai",
        "serviceType": "Taxi Service",
        "provider": { "@id": "https://cabschennai.in/#localbusiness" },
        "areaServed": {
          "@type": "State",
          "name": "Tamil Nadu"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Outstation Routes",
          "numberOfItems": 4,
          "itemListElement": [
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Pilgrimage Routes" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Beach Destinations" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Hill Station Routes" } },
            { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "City to City Transfer" } }
          ]
        }
      },
    ]
  };

  const seo = {
    title: "Popular Cab Routes from Chennai | 30+ Outstation Destinations | City Cabs",
    description: "Explore 30+ outstation cab routes from Chennai. One-way drops to Bangalore, Pondicherry, Tirupati, Madurai. Compare fares, book online 24/7.",
    keywords: "Chennai cab routes, outstation destinations Chennai, Chennai to Pondicherry cab, Chennai to Tirupati taxi, drop taxi Chennai"
  };

  return (
    <>
      <SEOHead path="/routes" />
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        
        
        {/* Open Graph - matches title/description */}
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <meta property="og:url" content="https://cabschennai.in/routes" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        {/* Twitter - matches title/description */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seo.title} />
        <meta name="twitter:description" content={seo.description} />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
      </Helmet>

      <Header />
      <PageStickyNav 
        breadcrumbs={[{ label: "Routes" }]}
        shareUrl="https://cabschennai.in/routes"
        shareTitle={seo.title}
        shareDescription={seo.description}
      />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-12 md:py-16">
          <div className="container px-4">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Popular Outstation Cab Routes from Chennai
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Explore {allRoutes.length}+ destinations with reliable taxi service. Book your Chennai cab for pilgrimage, beach holidays, hill station trips, or city transfers.
              </p>
            </div>
          </div>
        </section>

        {/* SEO Content Section */}
        <section className="py-8 bg-muted/30">
          <div className="container px-4">
            <article className="prose prose-sm max-w-4xl mx-auto text-center">
              <p className="text-muted-foreground leading-relaxed">
                City Cabs Outstation offers premium <strong>outstation cab service from Chennai</strong> to over 30 popular destinations across Tamil Nadu, Karnataka, and Andhra Pradesh. Whether you are planning a <strong>Tirupati pilgrimage</strong>, a relaxing <strong>Pondicherry beach getaway</strong>, a scenic <strong>Ooty hill station trip</strong>, or a business trip to <strong>Bangalore</strong>, our reliable <strong>Chennai taxi service</strong> ensures safe and comfortable travel. Choose from our well-maintained fleet of <strong>Sedan, SUV, and Maxi Cab</strong> vehicles with experienced drivers familiar with all routes. We provide transparent pricing with no hidden charges, <strong>24/7 customer support</strong>, and instant booking confirmation. Book your <strong>Chennai airport taxi</strong> or <strong>one-way drop cab</strong> today and experience hassle-free travel with Chennai's most trusted <strong>outstation cab booking</strong> service. All our drivers are verified, speak multiple languages, and ensure your journey is smooth from door-to-door pickup to safe drop-off at your destination.
              </p>
            </article>
          </div>
        </section>

        {/* Filters Section */}
        <section className="py-4 border-b sticky top-16 bg-background/95 backdrop-blur-sm z-40">
          <div className="container px-4">
            {/* Mobile Toggle Button */}
            <div className="md:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="w-full justify-between"
              >
                <span className="flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filter Routes
                  {hasActiveFilters && (
                    <Badge variant="secondary" className="ml-2 text-xs">Active</Badge>
                  )}
                </span>
                <span className={`transition-transform ${showFilters ? 'rotate-180' : ''}`}>▼</span>
              </Button>
            </div>

            {/* Filter Controls - Collapsible on mobile, always visible on desktop */}
            <div className={`${showFilters ? 'block' : 'hidden'} md:block mt-4 md:mt-0`}>
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                <div className="hidden md:flex items-center gap-2">
                  <Filter className="h-5 w-5 text-muted-foreground" />
                  <span className="font-medium">Filter Routes:</span>
                </div>
                
                <div className="grid grid-cols-2 md:flex gap-3 w-full md:w-auto">
                  {/* Search */}
                  <div className="relative col-span-2 md:col-span-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="Search destination..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 w-full md:w-48"
                    />
                  </div>

                  {/* Destination Type */}
                  <Select value={destinationType} onValueChange={(v) => setDestinationType(v as DestinationType | "all")}>
                    <SelectTrigger className="w-full md:w-40">
                      <SelectValue placeholder="Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      {Object.entries(destinationTypeLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Distance Range */}
                  <Select value={distanceRange} onValueChange={(v) => setDistanceRange(v as DistanceRange | "all")}>
                    <SelectTrigger className="w-full md:w-36">
                      <SelectValue placeholder="Distance" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Distance</SelectItem>
                      {Object.entries(distanceRangeLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Fare Range */}
                  <Select value={fareRange} onValueChange={(v) => setFareRange(v as FareRange | "all")}>
                    <SelectTrigger className="w-full md:w-40">
                      <SelectValue placeholder="Fare" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Any Fare</SelectItem>
                      {Object.entries(fareRangeLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key}>{label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1">
                      <X className="h-4 w-4" /> Clear
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Results count */}
            <div className="mt-4 flex items-center gap-2">
              <Badge variant="secondary" className="text-sm">
                {filteredRoutes.length} route{filteredRoutes.length !== 1 ? 's' : ''} found
              </Badge>
              {hasActiveFilters && (
                <span className="text-sm text-muted-foreground">
                  (filtered from {allRoutes.length} total)
                </span>
              )}
            </div>
          </div>
        </section>

        {/* Routes Grid */}
        <section className="py-12">
          <div className="container px-4">
            {filteredRoutes.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredRoutes.map((route) => (
                  <Card
                    key={route.id}
                    id={route.to.toLowerCase().replace(/\s+/g, '-')}
                    className="hover:shadow-lg transition-all hover:scale-[1.02] border-2 hover:border-primary/50 cursor-pointer group scroll-mt-24"
                    onClick={() => handleRouteClick(route.to, route.hasDetailedInfo)}
                  >
                    <CardContent className="p-6">
                      {/* Route Header */}
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          <span className="font-semibold">{route.from}</span>
                        </div>
                        <ArrowRight className="h-5 w-5 text-muted-foreground" />
                        <div className="flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-secondary" />
                          <span className="font-semibold">{route.to}</span>
                        </div>
                      </div>

                      {/* Distance & Duration */}
                      <div className="flex justify-between text-sm text-muted-foreground mb-3">
                        <span>📍 {route.distanceDisplay}</span>
                        <span>⏱️ {route.duration}</span>
                      </div>

                      {/* Destination Type Badge */}
                      <div className="mb-3">
                        <Badge 
                          variant="outline" 
                          className={`text-xs ${
                            route.destinationType === 'pilgrimage' ? 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950 dark:text-orange-300' :
                            route.destinationType === 'beach' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300' :
                            route.destinationType === 'hillstation' ? 'bg-green-50 text-green-700 border-green-200 dark:bg-green-950 dark:text-green-300' :
                            route.destinationType === 'industrial' ? 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900 dark:text-gray-300' :
                            'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950 dark:text-purple-300'
                          }`}
                        >
                          {destinationTypeLabels[route.destinationType]}
                        </Badge>
                      </div>

                      {/* Fare Range */}
                      <div className="bg-muted/50 rounded-lg p-3 mb-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Car className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">Starting from</span>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-xs">
                          <div className="text-center">
                            <p className="text-muted-foreground">Sedan</p>
                            <p className="font-semibold">₹{route.sedanFare.min.toLocaleString()}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-muted-foreground">SUV</p>
                            <p className="font-semibold">₹{route.suvFare.min.toLocaleString()}</p>
                          </div>
                          <div className="text-center">
                            <p className="text-muted-foreground">Maxi</p>
                            <p className="font-semibold">₹{route.maxiCabFare.min.toLocaleString()}</p>
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                      >
                        {route.hasDetailedInfo ? 'View Details' : 'Get Quote'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="text-xl text-muted-foreground mb-4">No routes found matching your filters</p>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-12 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <div className="container px-4 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Book Your Outstation Cab?
            </h2>
            <p className="text-lg mb-6 opacity-90">
              Get instant quote and confirmation. 24/7 booking available.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={() => navigate("/#booking")}
              >
                Book Now
              </Button>
              <Button 
                size="lg" 
                className="bg-white/20 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary font-semibold"
                onClick={() => window.open("tel:+918428297982")}
              >
                <Phone className="h-5 w-5 mr-2" />
                Call +91 84282 97982
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-64 bg-card"></div>}>
        <Footer />
      </Suspense>

      <RouteDetailModal
        route={selectedRoute}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
};

export default Routes;
