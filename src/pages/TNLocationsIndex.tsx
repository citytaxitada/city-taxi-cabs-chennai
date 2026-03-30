import { lazy, Suspense, useMemo, useState, useEffect, useRef, useCallback } from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { MapPin, Search, LayoutGrid, SortAsc } from "lucide-react";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { supabase } from "@/integrations/supabase/client";

const Footer = lazy(() => import("@/components/Footer"));

interface TNLocation {
  id: string;
  district: string;
  taluk: string | null;
  city_town: string | null;
  industrial_zone: string | null;
  region: string | null;
  slug: string;
}

const regionLabels: Record<string, string> = {
  north: "North TN",
  south: "South TN",
  east: "East TN",
  west: "West TN",
  central: "Central TN",
};

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const getDisplayName = (loc: TNLocation) =>
  loc.city_town || loc.taluk || loc.district;

const TNLocationsIndex = () => {
  const [locations, setLocations] = useState<TNLocation[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [regionFilter, setRegionFilter] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"az" | "district">("az");
  const [activeLetter, setActiveLetter] = useState<string>("A");
  const sectionRefs = useRef<Map<string, HTMLElement>>(new Map());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const fetchLocations = async () => {
      const { data, error } = await supabase
        .from("tn_locations")
        .select("id, district, taluk, city_town, industrial_zone, region, slug")
        .eq("is_active", true)
        .order("priority", { ascending: false })
        .order("district", { ascending: true });

      if (error) console.error("Error fetching locations:", error);
      else setLocations(data || []);
      setLoading(false);
    };
    fetchLocations();
  }, []);

  const filteredLocations = useMemo(() => {
    return locations.filter((loc) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        loc.district.toLowerCase().includes(searchLower) ||
        loc.taluk?.toLowerCase().includes(searchLower) ||
        loc.city_town?.toLowerCase().includes(searchLower) ||
        loc.industrial_zone?.toLowerCase().includes(searchLower);
      const matchesRegion = !regionFilter || loc.region === regionFilter;
      return matchesSearch && matchesRegion;
    });
  }, [locations, searchQuery, regionFilter]);

  const locationsByDistrict = useMemo(() => {
    return filteredLocations.reduce((acc, loc) => {
      if (!acc[loc.district]) acc[loc.district] = [];
      acc[loc.district].push(loc);
      return acc;
    }, {} as Record<string, TNLocation[]>);
  }, [filteredLocations]);

  const locationsByLetter = useMemo(() => {
    const sorted = [...filteredLocations].sort((a, b) =>
      getDisplayName(a).localeCompare(getDisplayName(b))
    );
    return sorted.reduce((acc, loc) => {
      const letter = getDisplayName(loc).charAt(0).toUpperCase();
      if (!acc[letter]) acc[letter] = [];
      acc[letter].push(loc);
      return acc;
    }, {} as Record<string, TNLocation[]>);
  }, [filteredLocations]);

  const availableLetters = useMemo(
    () => new Set(Object.keys(locationsByLetter)),
    [locationsByLetter]
  );

  // IntersectionObserver for active letter tracking
  useEffect(() => {
    if (viewMode !== "az") return;

    observerRef.current?.disconnect();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const letter = entry.target.getAttribute("data-letter");
            if (letter) setActiveLetter(letter);
          }
        }
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );

    observerRef.current = observer;

    // Observe after a tick so DOM is ready
    requestAnimationFrame(() => {
      sectionRefs.current.forEach((el) => observer.observe(el));
    });

    return () => observer.disconnect();
  }, [viewMode, locationsByLetter]);

  const registerSection = useCallback((letter: string, el: HTMLElement | null) => {
    if (el) sectionRefs.current.set(letter, el);
    else sectionRefs.current.delete(letter);
  }, []);

  const scrollToLetter = (letter: string) => {
    const el = sectionRefs.current.get(letter);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        url: "https://cabschennai.in",
        name: "City Cabs Chennai",
      },
      {
        "@type": "BreadcrumbList",
        "@id": "https://cabschennai.in/tamil-nadu#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://cabschennai.in/" },
          { "@type": "ListItem", position: 2, name: "Tamil Nadu", item: "https://cabschennai.in/tamil-nadu" },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": "https://cabschennai.in/tamil-nadu#webpage",
        name: "Tamil Nadu Cab Service Locations | City Cabs Chennai",
        description: "Book outstation cab service from Chennai to all districts and taluks in Tamil Nadu. Airport transfers, one way drops, round trips.",
        url: "https://cabschennai.in/tamil-nadu",
        isPartOf: { "@id": "https://cabschennai.in/#website" },
        breadcrumb: { "@id": "https://cabschennai.in/tamil-nadu#breadcrumb" },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: Object.keys(locationsByDistrict).map((district, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: district,
            url: `https://cabschennai.in/tamil-nadu/${district.toLowerCase().replace(/\s+/g, "-")}`,
          })),
        },
      },
    ],
  };

  return (
    <>
      <SEOHead path="/tamil-nadu" />
      <Helmet>
        <title>Tamil Nadu Cab Service | Outstation Taxi to All Districts | City Cabs Chennai</title>
        <meta name="description" content="Book outstation cab service from Chennai to all districts in Tamil Nadu. Thiruvallur, Kanchipuram, Vellore, Trichy, Madurai, Coimbatore and more. Airport transfers, one way drops." />
        <meta name="keywords" content="outstation cabs Tamil Nadu, Chennai to Tamil Nadu taxi, cab service all districts TN, Chennai airport transfers, one way cab booking Tamil Nadu" />
        <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
        <meta property="og:title" content="Tamil Nadu Cab Service | All Districts | City Cabs Chennai" />
        <meta property="og:description" content="Book outstation cab service from Chennai to all districts in Tamil Nadu." />
        <meta property="og:url" content="https://cabschennai.in/tamil-nadu" />
        <script type="application/ld+json">{JSON.stringify(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav
          breadcrumbs={[{ label: "Tamil Nadu" }]}
          shareUrl="https://cabschennai.in/tamil-nadu"
          shareTitle="Tamil Nadu Cab Service | All Districts | City Cabs Chennai"
          shareDescription="Book outstation cab service from Chennai to all districts in Tamil Nadu."
        />

        <main className="flex-1">
          {/* Hero */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-6 md:py-12">
            <div className="container-compact px-2 sm:px-4">
              <div className="text-center">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
                  Outstation Cab Service to{" "}
                  <span className="text-primary">Tamil Nadu</span>
                </h1>
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
                  Book reliable cab service from Chennai Airport to all districts, taluks, and industrial zones in Tamil Nadu. Transparent pricing, 24/7 availability.
                </p>
              </div>

              {/* Search, Filters & View Toggle */}
              <div className="flex flex-col gap-3 max-w-xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder="Search district, taluk, city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-10"
                  />
                </div>
                <div className="flex gap-1.5 flex-wrap justify-center items-center">
                  <Button
                    variant={regionFilter === null ? "default" : "outline"}
                    size="sm"
                    className="h-8 px-2 text-xs sm:text-sm sm:px-3"
                    onClick={() => setRegionFilter(null)}
                  >
                    All
                  </Button>
                  {Object.entries(regionLabels).map(([key, label]) => (
                    <Button
                      key={key}
                      variant={regionFilter === key ? "default" : "outline"}
                      size="sm"
                      className="h-8 px-2 text-xs sm:text-sm sm:px-3"
                      onClick={() => setRegionFilter(key)}
                    >
                      {label}
                    </Button>
                  ))}

                  {/* Separator + View Toggle */}
                  <span className="w-px h-6 bg-border mx-1 hidden sm:block" />
                  <Button
                    variant={viewMode === "az" ? "default" : "outline"}
                    size="sm"
                    className="h-8 px-2 text-xs sm:text-sm sm:px-3 gap-1"
                    onClick={() => setViewMode("az")}
                  >
                    <SortAsc className="w-3.5 h-3.5" />
                    A–Z
                  </Button>
                  <Button
                    variant={viewMode === "district" ? "default" : "outline"}
                    size="sm"
                    className="h-8 px-2 text-xs sm:text-sm sm:px-3 gap-1"
                    onClick={() => setViewMode("district")}
                  >
                    <LayoutGrid className="w-3.5 h-3.5" />
                    District
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Mobile A-Z horizontal strip (shown only in az mode on mobile) */}
          {viewMode === "az" && !loading && (
            <div className="md:hidden sticky top-[calc(var(--header-h,64px)+40px)] z-30 bg-background/95 backdrop-blur-sm border-b py-1.5 px-1">
              <div className="flex gap-0.5 overflow-x-auto scrollbar-hide justify-center">
                {ALPHABET.map((letter) => {
                  const hasLocations = availableLetters.has(letter);
                  return (
                    <button
                      key={letter}
                      disabled={!hasLocations}
                      onClick={() => hasLocations && scrollToLetter(letter)}
                      className={`flex-shrink-0 w-7 h-7 rounded-full text-xs font-semibold transition-colors ${
                        activeLetter === letter && hasLocations
                          ? "bg-primary text-primary-foreground"
                          : hasLocations
                          ? "bg-muted text-foreground hover:bg-primary/20"
                          : "text-muted-foreground/30 cursor-default"
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Locations Grid */}
          <section className="py-6 md:py-12 relative">
            {/* Desktop A-Z sidebar (shown only in az mode) */}
            {viewMode === "az" && !loading && (
              <div className="hidden md:flex fixed right-3 top-1/2 -translate-y-1/2 z-40 flex-col gap-0.5 bg-card/90 backdrop-blur-sm rounded-full py-2 px-1 shadow-lg border">
                {ALPHABET.map((letter) => {
                  const hasLocations = availableLetters.has(letter);
                  const count = locationsByLetter[letter]?.length || 0;
                  return (
                    <button
                      key={letter}
                      disabled={!hasLocations}
                      onClick={() => hasLocations && scrollToLetter(letter)}
                      title={hasLocations ? `${letter} (${count})` : letter}
                      className={`w-7 h-7 rounded-full text-xs font-bold transition-all ${
                        activeLetter === letter && hasLocations
                          ? "bg-primary text-primary-foreground scale-125 shadow-md"
                          : hasLocations
                          ? "text-foreground hover:bg-primary/20 hover:scale-110"
                          : "text-muted-foreground/25 cursor-default"
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            )}

            <div className="container-compact px-2 sm:px-4 md:pr-14">
              {loading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i}>
                      <CardContent className="p-3 sm:p-4">
                        <Skeleton className="h-5 w-3/4 mb-2" />
                        <Skeleton className="h-3 w-full mb-1" />
                        <Skeleton className="h-3 w-2/3" />
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : filteredLocations.length === 0 ? (
                <div className="text-center py-8">
                  <MapPin className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <h2 className="text-lg font-semibold mb-2">No locations found</h2>
                  <p className="text-sm text-muted-foreground mb-3">
                    Try adjusting your search or filter.
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSearchQuery("");
                      setRegionFilter(null);
                    }}
                  >
                    Clear Filters
                  </Button>
                </div>
              ) : viewMode === "az" ? (
                /* A-Z View */
                <div className="space-y-8">
                  {ALPHABET.filter((l) => availableLetters.has(l)).map((letter) => (
                    <div
                      key={letter}
                      id={`letter-${letter}`}
                      data-letter={letter}
                      ref={(el) => registerSection(letter, el)}
                      className="scroll-mt-[calc(var(--header-h,64px)+100px)]"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-3xl sm:text-4xl font-black text-primary">
                          {letter}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {locationsByLetter[letter].length} location{locationsByLetter[letter].length !== 1 ? "s" : ""}
                        </span>
                        <div className="flex-1 h-px bg-border" />
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                        {locationsByLetter[letter].map((loc) => (
                          <LocationCard key={loc.id} loc={loc} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* District View */
                <div className="space-y-6">
                  {Object.entries(locationsByDistrict).map(([district, locs]) => (
                    <div key={district}>
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-3 flex items-center gap-2">
                        <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                        {district} District
                      </h2>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
                        {locs.map((loc) => (
                          <LocationCard key={loc.id} loc={loc} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* SEO Content */}
          <section className="py-6 md:py-10 bg-muted/30">
            <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
              <h2 className="text-xl md:text-2xl font-bold mb-4">Outstation Cab Service Across Tamil Nadu</h2>
              <div className="prose prose-sm dark:prose-invert max-w-none text-sm md:text-base">
                <p className="mb-3">
                  City Cabs provides reliable outstation service from Chennai to all 38 districts of Tamil Nadu.
                  Whether you need a one-way drop to Thiruvallur, a round trip to Kanchipuram, or airport
                  transfers to industrial zones like Gummidipoondi SIPCOT, we have you covered.
                </p>
                <p>
                  Our fleet includes Sedan (Swift Dzire, Aura), SUV (Innova, Ertiga), and Premium vehicles
                  (Crysta, Fortuner) to suit your travel needs. Book online for transparent pricing.
                </p>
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
};

/* Extracted location card component */
const LocationCard = ({ loc }: { loc: TNLocation }) => (
  <Link to={`/tamil-nadu/${loc.slug}`}>
    <Card className="location-card h-full rounded-lg hover:border-primary/50 transition-colors">
      <CardContent className="p-2.5 sm:p-3">
        <h3 className="font-semibold text-sm sm:text-base mb-1.5 line-clamp-1">
          {getDisplayName(loc)}
        </h3>
        <div className="flex flex-wrap gap-1">
          {loc.district && loc.district !== getDisplayName(loc) && (
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {loc.district}
            </Badge>
          )}
          {loc.taluk && loc.taluk !== getDisplayName(loc) && loc.taluk !== loc.district && (
            <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
              {loc.taluk}
            </Badge>
          )}
          {loc.industrial_zone && (
            <Badge className="bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[10px] px-1.5 py-0">
              {loc.industrial_zone}
            </Badge>
          )}
          {loc.region && (
            <Badge variant="outline" className="text-[10px] px-1.5 py-0">
              {regionLabels[loc.region]}
            </Badge>
          )}
        </div>
      </CardContent>
    </Card>
  </Link>
);

export default TNLocationsIndex;
