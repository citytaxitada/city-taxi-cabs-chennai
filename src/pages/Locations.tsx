import { lazy, Suspense } from "react";
import { Helmet } from "react-helmet";
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Filter, ChevronRight } from "lucide-react";
import Header from "@/components/Header";

import PageStickyNav from "@/components/PageStickyNav";
import SEOHead from "@/components/SEOHead";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { chennaiLocalities, zoneLabels } from "@/data/chennaiLocalities";
const Footer = lazy(() => import("@/components/Footer"));

type ZoneFilter = 'all' | 'north' | 'south' | 'central' | 'west';

const Locations = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [zoneFilter, setZoneFilter] = useState<ZoneFilter>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'az'>('grid');

  // Filter localities
  const filteredLocalities = useMemo(() => {
    return chennaiLocalities.filter(locality => {
      const matchesSearch = locality.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           locality.pickupPoints.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesZone = zoneFilter === 'all' || locality.zone === zoneFilter;
      return matchesSearch && matchesZone;
    });
  }, [searchQuery, zoneFilter]);

  // Group by first letter for A-Z view
  const alphabeticalGroups = useMemo(() => {
    const groups: Record<string, typeof chennaiLocalities> = {};
    filteredLocalities.forEach(locality => {
      const letter = locality.name[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(locality);
    });
    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, [filteredLocalities]);

  // Schema markup
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": "https://cabschennai.in/locations#webpage",
        "url": "https://cabschennai.in/locations",
        "name": "Chennai Cab Service Locations | City Cabs Coverage Areas",
        "description": "Explore all Chennai localities served by City Cabs. Find cab services in Anna Nagar, T. Nagar, Adyar, Velachery, OMR, and 50+ neighborhoods.",
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "dateModified": new Date().toISOString().split('T')[0]
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/locations#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Locations", "item": "https://cabschennai.in/locations" }
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://cabschennai.in/locations#itemlist",
        "name": "Chennai Cab Service Locations",
        "numberOfItems": chennaiLocalities.length,
        "itemListElement": chennaiLocalities.map((loc, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": loc.name,
          "url": `https://cabschennai.in/chennai/${loc.slug}`
        }))
      },
      {
        "@type": "LocalBusiness",
        "name": "City Cabs Chennai",
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "areaServed": chennaiLocalities.map(loc => ({
          "@type": "City",
          "name": `${loc.name}, Chennai`
        })),
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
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
          { "@type": "Review", "author": { "@type": "Person", "name": "Manoj Kumar" }, "datePublished": "2025-11-01", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Cab pickup from Anna Nagar to airport was punctual. Driver knew the best routes to avoid traffic. City Cabs covers all Chennai localities reliably." },
          { "@type": "Review", "author": { "@type": "Person", "name": "Swathi Krishnan" }, "datePublished": "2025-09-18", "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5" }, "reviewBody": "Regular cab from Velachery for office commute. Doorstep pickup every morning, same driver. Very comfortable service covering all Chennai neighborhoods." }
        ]
      }
    ]
  };

  return (
    <>
      <Helmet>
        <title>Chennai Cab Service Locations | All Areas Covered | City Cabs</title>
        <meta name="description" content="Find cab services in all Chennai localities - Anna Nagar, T. Nagar, Adyar, Velachery, OMR, Tambaram & more. Doorstep pickup, outstation cabs, airport transfers. 24/7 service." />
        <meta name="keywords" content="Chennai cab localities, taxi service Chennai areas, cab booking Anna Nagar, T Nagar cab, Adyar taxi, Velachery cab, OMR taxi service, Chennai outstation cab pickup locations, drop taxi pickup Chennai" />
        
        <meta property="og:title" content="Chennai Cab Service Locations | All Areas Covered | City Cabs" />
        <meta property="og:description" content="Find cab services in all Chennai localities - Anna Nagar, T. Nagar, Adyar, Velachery, OMR & more." />
        <meta property="og:url" content="https://cabschennai.in/locations" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Chennai Cab Service Locations | City Cabs" />
        <meta name="twitter:description" content="Find cab services in all Chennai localities. 24/7 doorstep pickup." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <SEOHead path="/locations" />
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <PageStickyNav 
          breadcrumbs={[{ label: "Locations" }]}
          shareUrl="https://cabschennai.in/locations"
          shareTitle="Chennai Cab Service Locations | All Areas Covered | City Cabs"
          shareDescription="Find cab services in all Chennai localities - Anna Nagar, T. Nagar, Adyar, Velachery, OMR, Tambaram & more."
        />
        
        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-8 md:py-12">
            <div className="container px-4">
              <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-3xl md:text-4xl font-bold mb-4">
                  Chennai <span className="text-primary">Cab Service</span> Locations
                </h1>
                <p className="text-muted-foreground text-lg mb-6">
                  City Cabs serves all major neighborhoods across Chennai. Find your locality and book 
                  reliable outstation cabs, airport transfers, and local taxi services with doorstep pickup.
                </p>
              </div>

              {/* Search & Filters */}
              <div className="max-w-2xl mx-auto space-y-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search localities or landmarks..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <div className="flex flex-wrap gap-2 justify-center">
                  {(['all', 'north', 'south', 'central', 'west'] as ZoneFilter[]).map(zone => (
                    <Button
                      key={zone}
                      variant={zoneFilter === zone ? "default" : "outline"}
                      size="sm"
                      onClick={() => setZoneFilter(zone)}
                    >
                      <Filter className="w-3 h-3 mr-1" />
                      {zone === 'all' ? 'All Zones' : zoneLabels[zone]}
                    </Button>
                  ))}
                </div>

                <div className="flex justify-center gap-2">
                  <Button
                    variant={viewMode === 'grid' ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('grid')}
                  >
                    Grid View
                  </Button>
                  <Button
                    variant={viewMode === 'az' ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode('az')}
                  >
                    A-Z Index
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Results Count */}
          <div className="container px-4 py-4 border-b">
            <p className="text-sm text-muted-foreground">
              Showing {filteredLocalities.length} of {chennaiLocalities.length} locations
            </p>
          </div>

          {/* Localities Grid/List */}
          <section className="py-8">
            <div className="container px-4">
              {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {filteredLocalities.map(locality => (
                    <Link 
                      key={locality.slug} 
                      to={`/chennai/${locality.slug}`}
                      className="group"
                    >
                      <Card className="h-full hover:border-primary/50 hover:shadow-lg transition-all duration-200">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-primary" />
                              <h3 className="font-semibold group-hover:text-primary transition-colors">
                                {locality.name}
                              </h3>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                          </div>
                          <Badge variant="secondary" className="text-xs mb-2">
                            {zoneLabels[locality.zone]}
                          </Badge>
                          <p className="text-xs text-muted-foreground line-clamp-2">
                            {locality.pickupPoints.slice(0, 3).join(' • ')}
                          </p>
                          <div className="mt-3 pt-3 border-t">
                            <p className="text-xs">
                              <span className="text-muted-foreground">PIN:</span>{' '}
                              <span className="font-medium">{locality.pinCodes.slice(0, 2).join(', ')}</span>
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="space-y-8">
                  {alphabeticalGroups.map(([letter, localities]) => (
                    <div key={letter}>
                      <h3 className="text-2xl font-bold text-primary mb-4 border-b pb-2">
                        {letter}
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                        {localities.map(locality => (
                          <Link
                            key={locality.slug}
                            to={`/chennai/${locality.slug}`}
                            className="flex items-center gap-2 p-2 rounded-md hover:bg-muted transition-colors group"
                          >
                            <MapPin className="w-3 h-3 text-primary" />
                            <span className="text-sm group-hover:text-primary transition-colors">
                              {locality.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {filteredLocalities.length === 0 && (
                <div className="text-center py-12">
                  <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">No locations found</p>
                  <p className="text-muted-foreground">
                    Try a different search term or clear the filters
                  </p>
                  <Button 
                    variant="outline" 
                    className="mt-4"
                    onClick={() => { setSearchQuery(''); setZoneFilter('all'); }}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </section>

          {/* SEO Content */}
          <section className="py-12 bg-muted/30">
            <div className="container px-4 max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-4 text-center">
                Chennai's Most Trusted Cab Service Provider
              </h2>
              <div className="prose prose-sm max-w-none text-muted-foreground">
                <p>
                  City Cabs Chennai provides reliable outstation taxi services across all major localities 
                  in Chennai. Whether you're in Anna Nagar, T. Nagar, Adyar, Velachery, OMR, or any other 
                  neighborhood, our experienced drivers offer doorstep pickup for your convenience.
                </p>
                <p>
                  Our Chennai cab service coverage extends to all zones - North Chennai, South Chennai, 
                  Central Chennai, and West Chennai. We specialize in one-way outstation drops to destinations 
                  like Pondicherry, Tirupati, Bangalore, Vellore, and more. Airport transfers from any Chennai 
                  locality to Chennai International Airport are available 24/7.
                </p>
                <p>
                  Book your Chennai taxi online or call +91 8428297982 for instant confirmation. 
                  Transparent pricing, verified drivers, and well-maintained vehicles - sedans, SUVs, 
                  and Maxi Cabs available for all your travel needs.
                </p>
              </div>
            </div>
          </section>
        </main>

        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default Locations;
