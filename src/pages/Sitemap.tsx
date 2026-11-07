import { lazy, Suspense } from "react";
import { useState, useMemo } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, MapPin, Route, Building2, FileText, Phone, ChevronDown, ChevronRight, Plane, Car, Clock, Info, BookOpen, HelpCircle, Hotel, Globe } from "lucide-react";
import { chennaiLocalities } from "@/data/chennaiLocalities";
import { serializeGraph } from "@/lib/schemaSerializer";
const Footer = lazy(() => import("@/components/Footer"));

const Sitemap = () => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    localities: false,
    routes: false,
    policies: false
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  // Group localities by zone
  const localitiesByZone = useMemo(() => {
    return {
      north: chennaiLocalities.filter(l => l.zone === 'north'),
      south: chennaiLocalities.filter(l => l.zone === 'south'),
      central: chennaiLocalities.filter(l => l.zone === 'central'),
      west: chennaiLocalities.filter(l => l.zone === 'west')
    };
  }, []);

  const popularRoutes = [
    "Chennai to Pondicherry", "Chennai to Tirupati", "Chennai to Bangalore",
    "Chennai to Nellore", "Chennai to Vellore", "Chennai to Kanchipuram",
    "Chennai to Mahabalipuram", "Chennai to Madurai", "Chennai to Coimbatore",
    "Chennai to Trichy", "Chennai to Salem", "Chennai to Ooty"
  ];

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://cabschennai.in/sitemap#webpage",
        "url": "https://cabschennai.in/sitemap",
        "name": "Site Map - City Cabs Chennai",
        "description": "Complete website navigation and structure for City Cabs Chennai outstation taxi service.",
        "datePublished": "2024-01-15",
        "dateModified": "2025-12-18",
        "isPartOf": { "@id": "https://cabschennai.in/#website" }
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/sitemap#breadcrumb",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Sitemap", "item": "https://cabschennai.in/sitemap" }
        ]
      },
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/city-cabs-logo.webp"
        },
        "sameAs": [
          "https://www.facebook.com/citycabschennai",
          "https://www.instagram.com/citycabsoutstation/",
          "https://x.com/citycabschennai",
          "https://www.linkedin.com/company/citycabschennai",
          "https://www.youtube.com/@citycabschennai"
        ]
      },
      {
        "@type": "LocalBusiness",
        "@id": "https://cabschennai.in/sitemap#localbusiness",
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
        "priceRange": "₹₹"
      },
      {
        "@type": "ItemList",
        "@id": "https://cabschennai.in/sitemap#itemlist",
        "name": "Website Sections",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "url": "https://cabschennai.in/" },
          { "@type": "ListItem", "position": 2, "name": "Services", "url": "https://cabschennai.in/services" },
          { "@type": "ListItem", "position": 3, "name": "Locations", "url": "https://cabschennai.in/locations" },
          { "@type": "ListItem", "position": 4, "name": "Routes", "url": "https://cabschennai.in/routes" },
          { "@type": "ListItem", "position": 5, "name": "Contact", "url": "https://cabschennai.in/contact" }
        ]
      }
    ]
  };

  return (
    <>
      <SEOHead path="/sitemap" noIndex />
      <Helmet>
        <title>Site Map - City Cabs Chennai | Complete Website Navigation</title>
        <meta name="description" content="Navigate City Cabs Chennai website easily. Find all pages including services, locations, routes, tariff, and booking information in one place." />
        <meta name="keywords" content="sitemap, city cabs chennai, website navigation, chennai taxi, outstation cab" />
        
        <meta property="og:title" content="Site Map - City Cabs Chennai" />
        <meta property="og:description" content="Complete website navigation for City Cabs Chennai outstation taxi service." />
        <meta property="og:url" content="https://cabschennai.in/sitemap" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        <meta property="og:site_name" content="City Cabs Chennai" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Site Map - City Cabs Chennai" />
        <meta name="twitter:description" content="Complete website navigation for City Cabs Chennai." />
        <meta name="twitter:image" content="https://cabschennai.in/og-image.jpg" />
        <script type="application/ld+json">{serializeGraph(schemaMarkup)}</script>
      </Helmet>

      <Header />
      <PageStickyNav 
        breadcrumbs={[{ label: "Sitemap" }]}
        shareUrl="https://cabschennai.in/sitemap"
        shareTitle="Site Map - City Cabs Chennai"
        shareDescription="Complete website navigation for City Cabs Chennai."
      />

      <main className="min-h-screen bg-background">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/5 to-background py-8 md:py-12">
          <div className="container px-4">
            <h1 className="text-2xl md:text-3xl font-bold mb-3">
              <span className="text-primary">Site</span>{" "}
              <span className="text-secondary">Map</span>
            </h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-2xl">
              Complete navigation guide to City Cabs Chennai website. Find all our services, locations, routes, and information pages organized for easy access.
            </p>
          </div>
        </section>

        {/* Sitemap Content */}
        <section className="py-8 md:py-12">
          <div className="container px-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              
              {/* Main Pages */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Home className="h-5 w-5 text-primary" />
                    Main Pages
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="space-y-2" aria-label="Main pages">
                    <Link to="/" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Home
                    </Link>
                    <Link to="/about" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      About Us
                    </Link>
                    <Link to="/contact" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Contact
                    </Link>
                    <Link to="/faq" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      FAQ
                    </Link>
                  </nav>
                </CardContent>
              </Card>

              {/* Services */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Car className="h-5 w-5 text-primary" />
                    Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="space-y-2" aria-label="Services">
                    <Link to="/services" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      All Services
                    </Link>
                    <Link to="/tariff" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Tariff & Pricing
                    </Link>
                    <Link to="/sri-city" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Sri City Service
                    </Link>
                    <Link to="/gummidipoondi" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Gummidipoondi Service
                    </Link>
                    <Link to="/hotel-comparison" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Hotel Comparison
                    </Link>
                  </nav>
                </CardContent>
              </Card>

              {/* Locations - Collapsible */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <MapPin className="h-5 w-5 text-primary" />
                    Locations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="space-y-2" aria-label="Locations">
                    <Link to="/locations" className="block text-sm font-medium text-primary hover:text-secondary transition-colors py-1">
                      All Locations Hub
                    </Link>
                    
                    <Collapsible open={openSections.localities} onOpenChange={() => toggleSection('localities')}>
                      <CollapsibleTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors py-1 w-full" aria-expanded={openSections.localities} aria-label="Toggle Chennai localities list">
                        {openSections.localities ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        Chennai Localities ({chennaiLocalities.length})
                      </CollapsibleTrigger>
                      <CollapsibleContent className="pl-5 mt-2 space-y-3">
                        {/* North Chennai */}
                        <div>
                          <p className="text-xs font-medium text-secondary mb-1">North Chennai ({localitiesByZone.north.length})</p>
                          <div className="space-y-1">
                            {localitiesByZone.north.map(locality => (
                              <Link key={locality.slug} to={`/chennai/${locality.slug}`} className="block text-xs text-muted-foreground hover:text-primary transition-colors">
                                {locality.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                        
                        {/* South Chennai */}
                        <div>
                          <p className="text-xs font-medium text-secondary mb-1">South Chennai ({localitiesByZone.south.length})</p>
                          <div className="space-y-1">
                            {localitiesByZone.south.map(locality => (
                              <Link key={locality.slug} to={`/chennai/${locality.slug}`} className="block text-xs text-muted-foreground hover:text-primary transition-colors">
                                {locality.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                        
                        {/* Central Chennai */}
                        <div>
                          <p className="text-xs font-medium text-secondary mb-1">Central Chennai ({localitiesByZone.central.length})</p>
                          <div className="space-y-1">
                            {localitiesByZone.central.map(locality => (
                              <Link key={locality.slug} to={`/chennai/${locality.slug}`} className="block text-xs text-muted-foreground hover:text-primary transition-colors">
                                {locality.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                        
                        {/* West Chennai */}
                        <div>
                          <p className="text-xs font-medium text-secondary mb-1">West Chennai ({localitiesByZone.west.length})</p>
                          <div className="space-y-1">
                            {localitiesByZone.west.map(locality => (
                              <Link key={locality.slug} to={`/chennai/${locality.slug}`} className="block text-xs text-muted-foreground hover:text-primary transition-colors">
                                {locality.name}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </CollapsibleContent>
                    </Collapsible>
                  </nav>
                </CardContent>
              </Card>

              {/* Routes - Collapsible */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <Route className="h-5 w-5 text-primary" />
                    Routes
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="space-y-2" aria-label="Routes">
                    <Link to="/routes" className="block text-sm font-medium text-primary hover:text-secondary transition-colors py-1">
                      All Routes (30+)
                    </Link>
                    
                    <Collapsible open={openSections.routes} onOpenChange={() => toggleSection('routes')}>
                      <CollapsibleTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors py-1 w-full" aria-expanded={openSections.routes} aria-label="Toggle popular routes list">
                        {openSections.routes ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                        Popular Routes
                      </CollapsibleTrigger>
                      <CollapsibleContent className="pl-5 mt-2 space-y-1">
                        {popularRoutes.map((route, index) => (
                          <Link key={index} to="/routes" className="block text-xs text-muted-foreground hover:text-primary transition-colors">
                            {route}
                          </Link>
                        ))}
                      </CollapsibleContent>
                    </Collapsible>
                  </nav>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <BookOpen className="h-5 w-5 text-primary" />
                    Resources
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <nav className="space-y-2" aria-label="Resources">
                    <Link to="/blog" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Blog
                    </Link>
                    <Link to="/travel-guide" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Travel Guide
                    </Link>
                    <Link to="/cab-booking-chennai" className="block text-sm text-muted-foreground hover:text-primary transition-colors py-1">
                      Book a Reliable Cab
                    </Link>
                  </nav>
                </CardContent>
              </Card>

              {/* Policies - Collapsible */}
              <Card>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <FileText className="h-5 w-5 text-primary" />
                    Policies & Legal
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Collapsible open={openSections.policies} onOpenChange={() => toggleSection('policies')}>
                    <CollapsibleTrigger className="flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors py-1 w-full" aria-expanded={openSections.policies} aria-label="Toggle policies list">
                      {openSections.policies ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                      View All Policies
                    </CollapsibleTrigger>
                    <CollapsibleContent className="pl-5 mt-2 space-y-1">
                      <nav aria-label="Policies">
                        <Link to="/privacy-policy" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Privacy Policy
                        </Link>
                        <Link to="/terms-conditions" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Terms & Conditions
                        </Link>
                        <Link to="/cancellation-policy" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Cancellation Policy
                        </Link>
                        <Link to="/refund-policy" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Refund Policy
                        </Link>
                        <Link to="/delivery-policy" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Delivery Policy
                        </Link>
                        <Link to="/best-practices" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Best Practices
                        </Link>
                        <Link to="/data-deletion" className="block text-xs text-muted-foreground hover:text-primary transition-colors py-1">
                          Data Deletion
                        </Link>
                      </nav>
                    </CollapsibleContent>
                  </Collapsible>
                </CardContent>
              </Card>

            </div>

            {/* XML Sitemap Reference */}
            <div className="mt-8 p-4 bg-muted/50 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>For Search Engines:</strong> Our XML sitemap is available at{" "}
                <a 
                  href="https://cabschennai.in/sitemap.xml" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  cabschennai.in/sitemap.xml
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
    </>
  );
};

export default Sitemap;
