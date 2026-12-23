import { lazy, Suspense } from "react";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams, Link, Navigate, useNavigate } from "react-router-dom";
import { MapPin, Phone, Clock, Car, ChevronRight, Navigation, Train, Bus, Building2, Landmark, GraduationCap, Factory, Utensils, Mountain, Info, Hospital, Hotel, Waves, TreePine, Plane, Scale, Building, School, ExternalLink } from "lucide-react";
import Header from "@/components/Header";

import SEOHead from "@/components/SEOHead";
import PageStickyNav from "@/components/PageStickyNav";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";
import { getNearbyDistrictLinks, getRoutesForDistrict, getRegionalHubLinks } from "@/data/internalLinksMap";
import { isDroppedTnSlug, getDropRedirectTarget } from "@/data/keepTnSlugs";
import { isIndexableTnDistrict, isForceIndexTnDistrict } from "@/data/tnIndexableDistricts";
import DistrictKnowledgeBlock from "@/components/district/DistrictKnowledgeBlock";
import { getDistrictKnowledge } from "@/data/districtKnowledge";
import { serializeGraph } from "@/lib/schemaSerializer";
import { SITE_CONTENT_REVISED } from "@/data/contentRevision";
import { RAMESWARAM_FARE_ANSWER } from "@/data/rameswaramFacts";
const Footer = lazy(() => import("@/components/Footer"));

interface TNLocation {
  id: string;
  state: string;
  district: string;
  taluk: string | null;
  city_town: string | null;
  industrial_zone: string | null;
  assembly_constituency: string | null;
  region: string | null;
  slug: string;
  latitude: number | null;
  longitude: number | null;
  meta_title: string | null;
  meta_description: string | null;
  hero_description: string | null;
  content_status?: string | null;
  content_word_count?: number | null;
}

interface LocationContent {
  id: string;
  content_type: string;
  name: string;
  description: string | null;
  distance_km: number | null;
  cab_fare_estimate: string | null;
  source_url: string | null;
  is_featured: boolean;
}

interface LocationFAQ {
  id: string;
  question: string;
  answer: string;
}

// Districts/towns with LOCAL service availability
const LOCAL_SERVICE_TN_DISTRICTS = ['chennai', 'kanchipuram', 'thiruvallur', 'chengalpattu'];
const LOCAL_SERVICE_AP_TOWNS = ['sri city', 'tada', 'varadaiahpalem', 'sri kalahasthi', 'sathyavedu', 'sullurupeta'];

// Helper to check if location has local services
const hasLocalService = (location: TNLocation): boolean => {
  const district = location.district.toLowerCase();
  const cityTown = (location.city_town || '').toLowerCase();
  const taluk = (location.taluk || '').toLowerCase();
  
  // Check TN districts with local service
  if (LOCAL_SERVICE_TN_DISTRICTS.includes(district)) return true;
  
  // Check AP towns with local service
  if (LOCAL_SERVICE_AP_TOWNS.some(town => 
    cityTown.includes(town) || taluk.includes(town) || district.includes(town)
  )) return true;
  
  return false;
};

const contentTypeIcons: Record<string, React.ReactNode> = {
  airport: <Plane className="w-5 h-5" />,
  railway: <Train className="w-5 h-5" />,
  bus_stand: <Bus className="w-5 h-5" />,
  junction: <Train className="w-5 h-5" />,
  temple: <Landmark className="w-5 h-5" />,
  historical: <Building2 className="w-5 h-5" />,
  school: <School className="w-5 h-5" />,
  college: <GraduationCap className="w-5 h-5" />,
  university: <GraduationCap className="w-5 h-5" />,
  educational: <GraduationCap className="w-5 h-5" />,
  industrial: <Factory className="w-5 h-5" />,
  food: <Utensils className="w-5 h-5" />,
  attraction: <Mountain className="w-5 h-5" />,
  connectivity: <Navigation className="w-5 h-5" />,
  culture: <Info className="w-5 h-5" />,
  festival: <Info className="w-5 h-5" />,
  hospital: <Hospital className="w-5 h-5" />,
  hotel: <Hotel className="w-5 h-5" />,
  beach: <Waves className="w-5 h-5" />,
  hill_station: <TreePine className="w-5 h-5" />,
  government: <Building className="w-5 h-5" />,
  court: <Scale className="w-5 h-5" />,
};

const contentTypeLabels: Record<string, string> = {
  airport: "Airports",
  railway: "Railway Stations",
  bus_stand: "Bus Stands",
  junction: "Railway Junctions",
  temple: "Temples & Religious Sites",
  historical: "Historical Places",
  school: "Schools",
  college: "Colleges",
  university: "Universities",
  educational: "Educational Institutions",
  industrial: "Industrial Zones",
  food: "Local Food & Specialties",
  attraction: "Tourist Attractions",
  connectivity: "Connectivity & Nearby Towns",
  culture: "Culture & Lifestyle",
  festival: "Festivals & Events",
  hospital: "Hospitals & Healthcare",
  hotel: "Hotels & Accommodations",
  beach: "Beaches",
  hill_station: "Hill Stations",
  government: "Government Offices",
  court: "Courts & Legal",
};

const regionLabels: Record<string, string> = {
  north: "North Tamil Nadu",
  south: "South Tamil Nadu",
  east: "East Tamil Nadu",
  west: "West Tamil Nadu",
  central: "Central Tamil Nadu",
};

const TNLocationPage = () => {
  const navigate = useNavigate();
  const { district, taluk, city } = useParams<{ district: string; taluk?: string; city?: string }>();
  
  const [location, setLocation] = useState<TNLocation | null>(null);
  const [content, setContent] = useState<LocationContent[]>([]);
  const [faqs, setFaqs] = useState<LocationFAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  // Check for duplicate URL pattern (e.g., /kanchipuram/kanchipuram)
  // If taluk equals district (normalized), redirect to district-only URL
  const isDuplicateUrl = taluk && !city && 
    district?.toLowerCase().replace(/\s+/g, '-') === taluk?.toLowerCase().replace(/\s+/g, '-');

  // Build slug from params
  const slug = city 
    ? `${district}/${taluk}/${city}` 
    : taluk 
      ? `${district}/${taluk}` 
      : district || '';
  
  // Canonical URL - for duplicate patterns, point to district-only
  const canonicalSlug = isDuplicateUrl ? district : slug;

  useEffect(() => {
    const fetchLocation = async () => {
      if (!slug) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setLoading(true);
      
      // Fetch location by slug
      const { data: locationData, error: locationError } = await supabase
        .from('tn_locations')
        .select('*')
        .eq('slug', slug)
        .eq('is_active', true)
        .maybeSingle();

      if (locationError || !locationData) {
        console.error('Location fetch error:', locationError);
        setNotFound(true);
        setLoading(false);
        return;
      }

      setLocation(slug === "ramanathapuram/rameswaram" ? { ...locationData, hero_description: `${RAMESWARAM_FARE_ANSWER} ${locationData.hero_description || ''}` } : locationData);

      // Fetch content and FAQs in parallel
      const [contentResult, faqsResult] = await Promise.all([
        supabase
          .from('tn_location_content')
          .select('*')
          .eq('location_id', locationData.id)
          .order('sort_order', { ascending: true }),
        supabase
          .from('tn_location_faqs')
          .select('*')
          .eq('location_id', locationData.id)
          .order('sort_order', { ascending: true })
      ]);

      if (contentResult.data) setContent(contentResult.data);
      if (faqsResult.data) setFaqs(slug === "ramanathapuram/rameswaram" ? [
        { id: "owner-rameswaram-fares", question: "What are the Chennai to Rameswaram one-way fares?", answer: RAMESWARAM_FARE_ANSWER },
        ...faqsResult.data.map(f => /charges.*pamban bridge|pamban bridge.*charges/i.test(f.question)
          ? { ...f, answer: `For the Chennai / MAA to Rameswaram Sedan and SUV one-way transfers, all highway and bridge tolls are included in both published route fares. ${RAMESWARAM_FARE_ANSWER} Other local sightseeing itineraries are quoted separately.` } : f),
      ] : faqsResult.data);
      
      setLoading(false);
    };

    fetchLocation();
  }, [slug]);

  // Redirect duplicate URLs to canonical district URL
  if (isDuplicateUrl) {
    return <Navigate to={`/tamil-nadu/${district}`} replace />;
  }

  // Phase 3: 301 dropped low-demand taluks to their district landing
  // (allow-list lives in src/data/keepTnSlugs.ts)
  if (isDroppedTnSlug(slug)) {
    const target = getDropRedirectTarget(slug);
    if (target) return <Navigate to={target} replace />;
  }

  // Phase 3: 3-segment URLs (/tamil-nadu/d/t/city) are no longer indexable.
  // Even though we removed the route below, defend against direct hits.
  if (city) {
    return <Navigate to={`/tamil-nadu/${district}`} replace />;
  }

  // Indexable district hubs must never bounce to /tamil-nadu on a transient
  // data-fetch failure — Google reads that redirect as a soft 404. Render a
  // stable, indexable district page instead and let the data fill in later.
  const isResilientDistrictHub = !city && !taluk && !!district && isIndexableTnDistrict(district);

  if (notFound && !isResilientDistrictHub) {
    return <Navigate to="/tamil-nadu" replace />;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container px-4 py-12">
          <div className="space-y-4 max-w-4xl mx-auto">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-64 w-full" />
          </div>
        </main>
        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    );
  }

  if (!location) {
    if (!isResilientDistrictHub) {
      return <Navigate to="/tamil-nadu" replace />;
    }
    const districtLabel = (district || '')
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');
    return (
      <div className="min-h-screen flex flex-col">
        <SEOHead path={`/tamil-nadu/${district}`} originCity="Chennai" destination={districtLabel} />
        <Header />
        <main className="flex-1 container px-4 py-12">
          <div className="max-w-4xl mx-auto space-y-6">
            <h1 className="text-3xl md:text-4xl font-bold">
              Chennai to {districtLabel} Taxi — One Way Drop Cab
            </h1>
            <p className="text-lg text-muted-foreground">
              City Cabs Chennai runs one-way drop taxis and round-trip outstation cabs between
              Chennai and {districtLabel} district, Tamil Nadu. Sedans are billed at ₹15 per km and
              SUVs at ₹22 per km, with toll, driver bata and permit charges applied at actuals on
              city routes. Booking requests are accepted any time (human confirmation 05:00–22:00 IST) and driver details are shared 60–90 minutes
              before pickup, or by 21:00 IST for early-morning departures.
            </p>
            <p className="text-muted-foreground">
              Detailed {districtLabel} town, landmark and fare information is loading. You can book
              immediately by phone or WhatsApp, or browse our full network below.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg"><a href="tel:+918428297982">Call 84282 97982</a></Button>
              <Button asChild size="lg" variant="outline"><Link to="/tamil-nadu">All Tamil Nadu Districts</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/tariff">Cab Tariff</Link></Button>
              <Button asChild size="lg" variant="outline"><Link to="/routes">Popular Routes</Link></Button>
            </div>
          </div>
        </main>
        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    );
  }

  // Build location name
  const locationName = location.city_town || location.taluk || location.district;
  const fullLocationName = [location.city_town, location.taluk, location.district]
    .filter(Boolean)
    .join(', ');

  // Top 5 unique keywords for this specific location - prevents cannibalization
  const pageKeywords = [
    `Chennai to ${locationName} cab`,
    `${locationName} taxi from Chennai`,
    `${locationName} airport transfer`,
    `one way cab Chennai to ${locationName}`,
    `${locationName} outstation taxi`,
    `drop taxi Chennai to ${locationName}`,
    `drop cab to ${locationName}`,
    `${locationName} to Chennai cab`,
    `${locationName} to Chennai taxi`,
    `cheapest taxi to ${locationName}`,
    `one way cab ${locationName}`,
    `cab from Chennai to ${locationName}`,
    `night taxi ${locationName}`,
    `cab near me ${locationName}`
  ].join(", ");

  // Per-slug UNIQUE title & description (Bing/GSC duplicate-meta fix).
  // Several admin-set meta_title rows in tn_locations collide (e.g. two
  // taluks named "Namakkal" share the same meta_title). To guarantee
  // per-URL uniqueness without a DB migration, we append a district
  // discriminator to any admin title that does not already mention the
  // district by name. Slug is the final guarantee-of-uniqueness fallback.
  const districtTag = location.district ? ` (${location.district})` : '';
  const taglineSeed = location.taluk || location.city_town || location.district || '';
  const rawTnTitle = `Chennai to ${locationName}${districtTag} Taxi | City Cabs`;
  const fallbackTnTitle = (rawTnTitle.length > 60
    ? `Chennai to ${locationName} Taxi | City Cabs`
    : rawTnTitle).slice(0, 60);
  const fallbackTnDesc = `Book a Chennai to ${locationName}${taglineSeed && taglineSeed !== locationName ? ` (${taglineSeed})` : ''} drop taxi. Sedan, SUV & Tempo from ₹15/km. Advance booking, GST invoice. Call 84282 97982.`.slice(0, 160);

  // Uniqueness-aware resolver: admin value wins ONLY if it already encodes
  // the district (which is the per-row unique key). Otherwise we append it.
  const ensureUniqueTitle = (admin: string | null) => {
    if (!admin) return fallbackTnTitle;
    const districtLower = location.district.toLowerCase();
    if (admin.toLowerCase().includes(districtLower)) return admin.slice(0, 60);
    // Append "| <District>" if it fits under 60 chars, otherwise prefer fallback.
    const withTag = `${admin} | ${location.district}`;
    return (withTag.length <= 60 ? withTag : fallbackTnTitle).slice(0, 60);
  };
  const ensureUniqueDesc = (admin: string | null) => {
    if (!admin) return fallbackTnDesc;
    const districtLower = location.district.toLowerCase();
    if (admin.toLowerCase().includes(districtLower)) return admin.slice(0, 160);
    const withTag = `${admin} Pickup in ${location.district} district.`;
    return (withTag.length <= 160 ? withTag : admin).slice(0, 160);
  };
  const pageTitle = ensureUniqueTitle(location.meta_title);
  const pageDescription = ensureUniqueDesc(location.meta_description);

  const canonicalUrl = `https://cabschennai.in/tamil-nadu/${canonicalSlug || location.slug}`;

  // Group content by type
  const contentByType = content.reduce((acc, item) => {
    if (!acc[item.content_type]) acc[item.content_type] = [];
    acc[item.content_type].push(item);
    return acc;
  }, {} as Record<string, LocationContent[]>);

  // Build breadcrumb items based on location depth
  const buildBreadcrumbItems = () => {
    const items = [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://cabschennai.in/" },
      { "@type": "ListItem", "position": 2, "name": "Tamil Nadu", "item": "https://cabschennai.in/tamil-nadu" },
    ];
    
    const districtSlug = location.district.toLowerCase().replace(/\s+/g, '-');
    items.push({ 
      "@type": "ListItem", 
      "position": 3, 
      "name": location.district, 
      "item": `https://cabschennai.in/tamil-nadu/${districtSlug}` 
    });
    
    if (location.taluk) {
      const talukSlug = location.taluk.toLowerCase().replace(/\s+/g, '-');
      if (location.city_town) {
        items.push({ 
          "@type": "ListItem", 
          "position": 4, 
          "name": location.taluk, 
          "item": `https://cabschennai.in/tamil-nadu/${districtSlug}/${talukSlug}` 
        });
        items.push({ 
          "@type": "ListItem", 
          "position": 5, 
          "name": location.city_town, 
          "item": canonicalUrl 
        });
      } else {
        items.push({ 
          "@type": "ListItem", 
          "position": 4, 
          "name": location.taluk, 
          "item": canonicalUrl 
        });
      }
    }
    
    return items;
  };

  // Schema markup for SEO/AEO/GEO with enhanced rich results
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@graph": [
      // Website reference
      {
        "@type": "WebSite",
        "@id": "https://cabschennai.in/#website",
        "url": "https://cabschennai.in",
        "name": "City Cabs Chennai",
        "publisher": { "@id": "https://cabschennai.in/#organization" }
      },
      // Organization
      {
        "@type": "Organization",
        "@id": "https://cabschennai.in/#organization",
        "name": "City Cabs Chennai",
        "url": "https://cabschennai.in",
        "logo": {
          "@type": "ImageObject",
          "url": "https://cabschennai.in/city-cabs-logo-new.webp"
        },
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+91-8428297982",
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["English", "Tamil", "Hindi"]
        },
        "sameAs": [
          "https://www.facebook.com/www.citytaxi.co.in/",
          "https://x.com/AirportTaxi_Cab",
          "https://www.instagram.com/citycabsoutstation/",
          "https://www.linkedin.com/in/city-taxi-461053227/",
          "https://www.youtube.com/@taxitrends"
        ]
      },
      // WebPage
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": pageTitle,
        "description": pageDescription,
        "isPartOf": { "@id": "https://cabschennai.in/#website" },
        "about": { "@id": `${canonicalUrl}#localbusiness` },
        "dateModified": SITE_CONTENT_REVISED,
        "inLanguage": "en-IN",
        "breadcrumb": { "@id": `${canonicalUrl}#breadcrumb` }
      },
      // BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": buildBreadcrumbItems()
      },
      // LocalBusiness
      {
        "@type": "LocalBusiness",
        "@id": `${canonicalUrl}#localbusiness`,
        "name": `City Cabs Chennai - ${locationName}`,
        "image": "https://cabschennai.in/city-cabs-logo-new.webp",
        "telephone": "+918428297982",
        "email": "booking@cabschennai.in",
        "url": canonicalUrl,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "#W 303, 20th St, C-Sector, Anna Nagar West Extension",
          "addressLocality": "Chennai",
          "addressRegion": "Tamil Nadu",
          "postalCode": "600101",
          "addressCountry": "IN"
        },
        ...(location.latitude && location.longitude ? {
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": location.latitude,
            "longitude": location.longitude
          },
          "hasMap": `https://maps.google.com/maps?q=${location.latitude},${location.longitude}`
        } : {}),
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "05:00",
          "closes": "22:00"
        },
        "priceRange": "₹₹",
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "Place", "name": locationName },
          { "@type": "State", "name": "Tamil Nadu" }
        ],
        // Per-page Review[] removed — identical templated reviews across 442 TN URLs
        // were causing Google "multiple aggregate ratings" + duplicate-content
        // demotions. Canonical reviews live on the homepage LocalBusiness graph.
      },
      // TaxiService with OfferCatalog
      {
        "@type": "TaxiService",
        "@id": `${canonicalUrl}#taxiservice`,
        "name": `Outstation Cab Service - Chennai to ${locationName}`,
        "description": `Book reliable outstation cab service from Chennai Airport to ${locationName}. One way drops, round trips, airport transfers.`,
        "provider": { "@id": "https://cabschennai.in/#organization" },
        "areaServed": [
          { "@type": "City", "name": "Chennai" },
          { "@type": "Place", "name": locationName }
        ],
        "serviceType": ["Airport Transfer", "Outstation Cab", "One Way Drop", "Round Trip"],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `Cab Options to ${locationName}`,
          "numberOfItems": 3,
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Sedan (Maruti Ciaz,  Swift Dzire, Hyundai Aura, Xcent, Toyota Etios)",
                "description": "Comfortable sedan for up to 4 passengers"
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "priceCurrency": "INR",
                "price": "14",
                "unitText": "per km"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "SUV (Toyota Innova, Ertiga)",
                "description": "Spacious SUV for up to 6 passengers"
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "priceCurrency": "INR",
                "price": "18",
                "unitText": "per km"
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Tempo Traveller",
                "description": "Large vehicle for up to 12 passengers"
              },
              "priceSpecification": {
                "@type": "PriceSpecification",
                "priceCurrency": "INR",
                "price": "25",
                "unitText": "per km"
              }
            }
          ]
        }
      },
      // FAQPage (only if FAQs exist)
      ...(faqs.length > 0 ? [{
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": faqs.map(faq => ({
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        }))
      }] : [])
    ]
  };

  // Build dynamic breadcrumbs for PageStickyNav
  const buildDynamicBreadcrumbs = (): { label: string; href?: string }[] => {
    const districtSlug = location.district.toLowerCase().replace(/\s+/g, '-');
    const breadcrumbs: { label: string; href?: string }[] = [
      { label: "Tamil Nadu", href: "/tamil-nadu" },
      { label: location.district, href: `/tamil-nadu/${districtSlug}` },
    ];
    
    if (location.taluk) {
      const talukSlug = location.taluk.toLowerCase().replace(/\s+/g, '-');
      if (location.city_town && location.city_town !== location.taluk) {
        breadcrumbs.push({ label: location.taluk, href: `/tamil-nadu/${districtSlug}/${talukSlug}` });
        breadcrumbs.push({ label: location.city_town });
      } else {
        breadcrumbs.push({ label: location.taluk });
      }
    }
    
    return breadcrumbs;
  };

  const handleBack = () => {
    navigate(-1);
  };

  const scrollToBooking = () => {
    navigate(`/?pickup=Chennai&drop=${encodeURIComponent(locationName)}#booking`);
  };

  // Get nearby districts and routes for internal linking (Phase 5)
  const districtKey = location.district.toLowerCase().replace(/\s+/g, '-');
  const nearbyDistricts = getNearbyDistrictLinks(districtKey);
  const relatedRoutes = getRoutesForDistrict(districtKey);
  const regionalHubs = !city && !taluk ? getRegionalHubLinks(district || "") : [];

  // Compute noindex once — forced-index districts bypass content thresholds
  // so GSC-recovery district hubs stay indexable even when the DB content row
  // is still being authored.
  const _districtForceIndex = !city && !taluk && isForceIndexTnDistrict(district);
  const noIndexFlag = _districtForceIndex
    ? false
    : (!!city ||
       !!taluk ||
       !isIndexableTnDistrict(district) ||
       location.content_status !== 'published' ||
       (location.content_word_count ?? 0) < 600);

  return (
    <>
      <SEOHead
        path={`/tamil-nadu/${canonicalSlug || location.slug}`}
        originCity="Chennai"
        destination={locationName}
        noIndex={noIndexFlag}
      />
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={pageKeywords} />
        {/* Canonical is emitted by <SEOHead /> — keep only ONE per page. */}
        {noIndexFlag ? (
          <meta name="robots" content="noindex, follow" />
        ) : (
          <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
        )}
        
        {/* Open Graph */}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:image" content="https://cabschennai.in/og-image.jpg" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        
        {/* Geo tags */}
        {location.latitude && location.longitude && <meta name="geo.position" content={`${location.latitude};${location.longitude}`} />}
        {location.latitude && location.longitude && <meta name="ICBM" content={`${location.latitude}, ${location.longitude}`} />}
        <meta name="geo.region" content="IN-TN" />
        <meta name="geo.placename" content={locationName} />
        
        <script type="application/ld+json">{serializeGraph(schemaMarkup)}</script>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />
        <PageStickyNav 
          breadcrumbs={buildDynamicBreadcrumbs()}
          shareUrl={canonicalUrl}
          shareTitle={pageTitle}
          shareDescription={pageDescription}
        />

        <main className="flex-1">
          {/* Hero Section - Mobile Optimized */}
          <section className="bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-6 md:py-12">
            <div className="container-compact px-2 sm:px-4">
              <div className="max-w-4xl mx-auto">
                <div className="flex flex-wrap items-center gap-1.5 mb-3">
                  <Badge variant="secondary" className="text-xs px-2 py-0">{location.district}</Badge>
                  {location.region && (
                    <Badge variant="outline" className="text-xs px-2 py-0">{regionLabels[location.region] || location.region}</Badge>
                  )}
                  {location.industrial_zone && (
                    <Badge className="bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/30 text-xs px-2 py-0">
                      {location.industrial_zone}
                    </Badge>
                  )}
                  {/* Service Type Badge */}
                  {hasLocalService(location) ? (
                    <Badge className="bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30 text-xs px-2 py-0">
                      Local + Outstation
                    </Badge>
                  ) : (
                    <Badge className="bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30 text-xs px-2 py-0">
                      Outstation Only
                    </Badge>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
                  {hasLocalService(location) 
                    ? `Cab Service in ${locationName}`
                    : `Chennai to ${locationName} Cab`
                  }
                </h1>
                
                <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4">
                  {location.hero_description || 
                    (hasLocalService(location)
                      ? `Book reliable cab service in ${locationName}. Local packages, airport transfers from Chennai MAA.`
                      : `Arriving at Chennai Airport? Book one-way cab to ${locationName}. Door-to-door, transparent pricing.`
                    )
                  }
                </p>

                {/* Service info for international travelers - Compact */}
                {!hasLocalService(location) && (
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mb-4 text-sm">
                    <p className="font-medium text-primary mb-0.5">🛫 For International Travelers</p>
                    <p className="text-xs text-muted-foreground">
                      Flight tracking at Chennai MAA. Meet & greet at arrivals. Pay by UPI, Card, or Cash.
                    </p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <Button size="sm" className="h-9 sm:h-10" onClick={scrollToBooking}>
                    <Car className="w-4 h-4 mr-1.5" />
                    Get Quote
                  </Button>
                  <a href="tel:+918428297982">
                    <Button size="sm" variant="outline" className="h-9 sm:h-10">
                      <Phone className="w-4 h-4 mr-1.5" />
                      Call Now
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Intro Content Section - SEO */}
          <section className="py-6 md:py-10 bg-background">
            <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
              <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {hasLocalService(location) ? (
                  <>
                    <p>
                      City Cabs Chennai offers reliable cab service in {locationName}, {location.district} district. Book a drop taxi from {locationName} to any outstation destination across Tamil Nadu, or use our local taxi packages for travel within {locationName} and nearby areas. Our drop cab service provides one-way pricing with no return fare — ideal for airport transfers, intercity travel, and corporate commutes.
                    </p>
                    <p>
                      Whether you need a cab in {locationName} for a local ride, an outstation taxi to Pondicherry, Tirupati, or Bangalore, or an airport transfer to Chennai MAA, we offer sedan, SUV, and tempo traveller options starting at ₹15/km. Driver and vehicle details are shared before pickup after confirmation. Book your cab in {locationName} online or call +91 8428297982.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      Planning to travel from Chennai to {locationName}? Book a drop taxi from Chennai to {locationName} with City Cabs for a comfortable one-way cab ride at transparent fares. Our Chennai to {locationName} drop cab service is available 24/7 on advance booking with sedan, SUV, and tempo traveller options. No return fare charged — you pay only for the one-way distance from Chennai to {locationName}.
                    </p>
                    <p>
                      Our outstation taxi from Chennai to {locationName} includes door-to-door service from any Chennai locality. NRI and international travelers arriving at Chennai Airport can pre-book their drop taxi to {locationName} online. Fares start at ₹15/km for sedans. Call +91 8428297982 for instant booking confirmation.
                    </p>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* Commercial intent block — only on indexable district hubs to surface
              pricing + service variants for Google's commercial signals. */}
          {isIndexableTnDistrict(district) && !taluk && !city && (
            <section className="py-6 bg-muted/20 border-b" aria-labelledby="commercial-intent-heading">
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <h2 id="commercial-intent-heading" className="text-base sm:text-lg font-bold mb-3">
                  Chennai to {locationName} Cab Fares & Services
                </h2>

                {/* Pricing hint */}
                <Card className="mb-3">
                  <CardContent className="p-4">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted-foreground">Sedan</p>
                        <p className="font-bold text-primary">from ₹15/km</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">SUV</p>
                        <p className="font-bold text-primary">from ₹18/km</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground">Tempo Traveller</p>
                        <p className="font-bold text-primary">from ₹22/km</p>
                      </div>
                      <div className="flex items-center">
                        <Link
                          to={`/?service=outstation&drop=${encodeURIComponent(locationName)}#booking`}
                          rel="nofollow"
                          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline min-h-12 px-3 py-3"
                          aria-label={`Calculate Chennai to ${locationName} cab fare`}
                        >
                          Calculate fare <ChevronRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Service intent chips */}
                <div className="flex flex-wrap gap-2">
                  <Link
                    to="/one-way-cab-chennai"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-background border text-xs font-medium hover:border-primary hover:text-primary transition-colors"
                    aria-label={`One-way drop taxi from Chennai to ${locationName}`}
                  >
                    One-way drop to {locationName}
                  </Link>
                  <Link
                    to="/round-trip-taxi-chennai"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-background border text-xs font-medium hover:border-primary hover:text-primary transition-colors"
                    aria-label={`Round-trip taxi to ${locationName}`}
                  >
                    Round trip to {locationName}
                  </Link>
                  <Link
                    to="/airport-transfers"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-background border text-xs font-medium hover:border-primary hover:text-primary transition-colors"
                    aria-label={`Airport transfer from ${locationName}`}
                  >
                    Airport transfer · {locationName}
                  </Link>
                  <Link
                    to="/tariff"
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-background border text-xs font-medium hover:border-primary hover:text-primary transition-colors"
                  >
                    Full tariff
                  </Link>
                </div>
              </div>
            </section>
          )}
          <section className="py-4 md:py-8 border-b">
            <div className="container-compact px-2 sm:px-4">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-4xl mx-auto">
                <Card className="info-card">
                  <CardContent className="p-2 sm:p-4 flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center sm:text-left">
                    <Clock className="w-5 h-5 sm:w-8 sm:h-8 text-primary" />
                    <div>
                      <p className="text-[10px] sm:text-sm text-muted-foreground">Hours</p>
                      <p className="text-xs sm:text-base font-semibold">24/7 on advance booking</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="info-card">
                  <CardContent className="p-2 sm:p-4 flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center sm:text-left">
                    <MapPin className="w-5 h-5 sm:w-8 sm:h-8 text-primary" />
                    <div>
                      <p className="text-[10px] sm:text-sm text-muted-foreground">District</p>
                      <p className="text-xs sm:text-base font-semibold line-clamp-1">{location.district}</p>
                    </div>
                  </CardContent>
                </Card>
                <Card className="info-card">
                  <CardContent className="p-2 sm:p-4 flex flex-col sm:flex-row items-center gap-1 sm:gap-3 text-center sm:text-left">
                    <Navigation className="w-5 h-5 sm:w-8 sm:h-8 text-primary" />
                    <div>
                      <p className="text-[10px] sm:text-sm text-muted-foreground">State</p>
                      <p className="text-xs sm:text-base font-semibold">TN</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Content Sections - Mobile Optimized with Alternating Backgrounds */}
          {Object.entries(contentByType).map(([type, items], sectionIndex) => (
            <section 
              key={type} 
              className={cn(
                "py-6 md:py-10",
                sectionIndex % 2 === 0 ? "bg-background" : "bg-muted/30"
              )}
            >
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <div className="flex items-center gap-2.5 mb-4 md:mb-6">
                  <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    {contentTypeIcons[type]}
                  </div>
                  <h2 className="text-lg sm:text-xl md:text-2xl font-bold">
                    {contentTypeLabels[type] || type} near {locationName}
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {items.map((item) => (
                    <Card 
                      key={item.id} 
                      className="content-block-card rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
                    >
                      <CardContent className="p-0 flex flex-col h-full">
                        {/* Content Area */}
                        <div className="p-3 sm:p-4 flex-1">
                          <h3 className="font-semibold text-sm sm:text-base flex items-center gap-1.5 flex-wrap">
                            {item.name}
                            {item.is_featured && (
                              <Badge variant="secondary" className="text-[10px] px-1.5 bg-secondary/20">Featured</Badge>
                            )}
                          </h3>
                          {item.description && (
                            <p className="text-xs sm:text-sm text-muted-foreground mt-1.5 line-clamp-3">
                              {item.description}
                            </p>
                          )}
                          {item.distance_km && (
                            <p className="text-xs mt-2 flex items-center gap-1">
                              <MapPin className="w-3 h-3 text-primary" />
                              <span className="text-muted-foreground">Chennai:</span>{' '}
                              <span className="font-medium">{item.distance_km} km</span>
                            </p>
                          )}
                        </div>
                        {/* CTA Button - Always at bottom */}
                        <div className="px-3 pb-3 sm:px-4 sm:pb-4 mt-auto border-t border-border/50 pt-3">
                          <Button 
                            variant="default" 
                            size="sm" 
                            className="w-full bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
                            onClick={() => {
                              navigate(`/?pickup=Chennai Airport&drop=${encodeURIComponent(item.name)}#booking`);
                            }}
                          >
                            Get Quote
                            <ChevronRight className="w-4 h-4 ml-1" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </section>
          ))}

          {/* FAQs - Compact */}
          {faqs.length > 0 && (
            <section className="py-4 md:py-8">
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">
                  Frequently Asked Questions
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, idx) => (
                    <AccordionItem key={faq.id} value={`faq-${idx}`}>
                      <AccordionTrigger className="text-left text-sm sm:text-base py-3">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-sm">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </section>
          )}

          {/* Map - Compact */}
          {location.latitude && location.longitude && (
            <section className="py-4 md:py-8 bg-muted/30">
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 text-center">
                  {locationName} Location
                </h2>
                <div className="aspect-video rounded-lg overflow-hidden border">
                  <iframe
                    src={`https://maps.google.com/maps?q=${location.latitude},${location.longitude}&z=12&output=embed`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`City Cabs Service Area - ${locationName}`}
                  />
                </div>
              </div>
            </section>
          )}

          {regionalHubs.length > 0 && (
            <nav aria-label="Regional district hubs" className="py-6 border-t">
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <h2 className="text-lg sm:text-xl font-bold mb-3">Explore Regional District Cab Guides</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {regionalHubs.map(hub => (
                    <Link key={hub.slug} to={hub.href} className="flex items-center min-h-12 p-3 rounded-lg bg-muted/50 text-sm hover:text-primary">
                      {hub.label} district cab guide
                    </Link>
                  ))}
                </div>
              </div>
            </nav>
          )}

          {/* Nearby Districts - Internal Linking (Phase 5) */}
          {nearbyDistricts.length > 0 && (
            <section className="py-6 md:py-10 bg-background border-t">
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">
                  Cab Service to Nearby Districts
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3">
                  {nearbyDistricts.map((district, idx) => (
                    <Link
                      key={idx}
                      to={district.url}
                      className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg hover:bg-primary/10 transition-colors group"
                    >
                      <MapPin className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-1">
                        {district.text}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Related Routes - Internal Linking (Phase 5) */}
          {relatedRoutes.length > 0 && (
            <section className="py-6 md:py-10 bg-muted/30">
              <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
                <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4">
                  Popular Routes from Chennai
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedRoutes.slice(0, 6).map((route, idx) => (
                    <Link
                      key={idx}
                      to={route.url}
                      className="flex items-center justify-between p-4 bg-background rounded-lg border hover:border-primary/50 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <Car className="w-5 h-5 text-primary" />
                        <span className="font-medium group-hover:text-primary transition-colors">
                          {route.text}
                        </span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Disclaimer */}
          <section className="py-3 bg-muted/20">
            <div className="container-compact px-2 sm:px-4 max-w-4xl mx-auto">
              <p className="text-[10px] sm:text-xs text-muted-foreground text-center">
                <strong>Disclaimer:</strong> Information sourced from official sources. Please verify current details before making decisions.
              </p>
            </div>
          </section>

          {/* CTA - Compact */}
          <section className="py-6 md:py-12 bg-gradient-to-r from-primary/10 to-secondary/10">
            <div className="container-compact px-2 sm:px-4 text-center">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-3">
                Ready to Book Your Cab to {locationName}?
              </h2>
              <p className="text-sm text-muted-foreground mb-4 max-w-xl mx-auto">
                Transparent pricing and advance booking.
              </p>
              <div className="flex flex-wrap gap-2 justify-center">
                <Button size="sm" className="h-9 sm:h-10" onClick={scrollToBooking}>
                  Book Online Now
                </Button>
                <a href="tel:+918428297982">
                  <Button size="sm" variant="outline" className="h-9 sm:h-10">
                    <Phone className="w-4 h-4 mr-1.5" />
                    Call Now
                  </Button>
                </a>
              </div>
            </div>
          </section>
        </main>

        {(() => {
          const dk = getDistrictKnowledge(district);
          return dk && !taluk && !city ? <DistrictKnowledgeBlock data={dk} /> : null;
        })()}

        <Suspense fallback={<div className="h-64 bg-card"></div>}><Footer /></Suspense>
      </div>
    </>
  );
};

export default TNLocationPage;
