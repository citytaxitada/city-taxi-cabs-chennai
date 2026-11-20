import { lazy, Suspense, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { allRoutes } from "@/data/allRoutes";

// Eagerly loaded - critical for initial render
import Index from "./pages/Index";
import ScrollToTop from "./components/ScrollToTop";
import ErrorBoundary from "./components/ErrorBoundary";

// Lazy loaded - non-critical pages
const Auth = lazy(() => import("./pages/Auth"));
const Admin = lazy(() => import("./pages/Admin"));
const AdminSettings = lazy(() => import("./pages/AdminSettings"));
const Reports = lazy(() => import("./pages/Reports"));
const About = lazy(() => import("./pages/About"));
const AboutOfficialProfiles = lazy(() => import("./pages/AboutOfficialProfiles"));
const Resources = lazy(() => import("./pages/Resources"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogArticle = lazy(() => import("./pages/BlogArticle"));
const Tariff = lazy(() => import("./pages/Tariff"));
const TripPlanner = lazy(() => import("./pages/TripPlanner"));
const SriCity = lazy(() => import("./pages/SriCity"));
const SriCityCorporateCab = lazy(() => import("./pages/SriCityCorporateCab"));
const Sullurupeta = lazy(() => import("./pages/Sullurupeta"));
const Gummidipoondi = lazy(() => import("./pages/Gummidipoondi"));
const FareClusterPage = lazy(() => import("./pages/FareClusterPage"));
const SriCityHubPage = lazy(() => import("./pages/SriCityHubPage"));
const TravelGuide = lazy(() => import("./pages/TravelGuide"));
const BookReliableCab = lazy(() => import("./pages/BookReliableCab"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const CancellationPolicy = lazy(() => import("./pages/CancellationPolicy"));
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));
const DeliveryPolicy = lazy(() => import("./pages/DeliveryPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const BestPractices = lazy(() => import("./pages/BestPractices"));
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const DataDeletion = lazy(() => import("./pages/DataDeletion"));
const HotelComparison = lazy(() => import("./pages/HotelComparison"));
const RoutesPage = lazy(() => import("./pages/Routes"));
const Locations = lazy(() => import("./pages/Locations"));
const LocalityPage = lazy(() => import("./pages/LocalityPage"));
const TNLocationsIndex = lazy(() => import("./pages/TNLocationsIndex"));
const TNLocationPage = lazy(() => import("./pages/TNLocationPage"));
const ChennaiToTrichyLanding = lazy(() => import("./pages/ChennaiToTrichyLanding"));
const Sitemap = lazy(() => import("./pages/Sitemap"));
const AirportTransfers = lazy(() => import("./pages/AirportTransfers"));
const IndexNowKey = lazy(() => import("./pages/IndexNowKey"));
const Review = lazy(() => import("./pages/Review"));
const ServiceNetwork = lazy(() => import("./pages/ServiceNetwork"));

// New Route & Service Pages
const ChennaiToPondicherryTaxi = lazy(() => import("./pages/ChennaiToPondicherryTaxi"));
const ChennaiToPondicherryOneWay = lazy(() => import("./pages/ChennaiToPondicherryOneWay"));
const ChennaiToPondicherryRoundTrip = lazy(() => import("./pages/ChennaiToPondicherryRoundTrip"));
const ChennaiToPondicherryTourPackage = lazy(() => import("./pages/ChennaiToPondicherryTourPackage"));
const PondicherryToChennaiTaxi = lazy(() => import("./pages/PondicherryToChennaiTaxi"));
const ChennaiAirportToPondicherryTaxi = lazy(() => import("./pages/ChennaiAirportToPondicherryTaxi"));
const ChennaiToTirupatiCab = lazy(() => import("./pages/ChennaiToTirupatiCab"));
const ChennaiToBangaloreTaxi = lazy(() => import("./pages/ChennaiToBangaloreTaxi"));
const DynamicRoutePage = lazy(() => import("./pages/routes/DynamicRoutePage"));
const ReverseRoutePage = lazy(() => import("./pages/routes/ReverseRoutePage"));
const OutstationTaxiChennai = lazy(() => import("./pages/OutstationTaxiChennai"));
const OneWayCabChennai = lazy(() => import("./pages/OneWayCabChennai"));
const RoundTripTaxiChennai = lazy(() => import("./pages/RoundTripTaxiChennai"));
const LuxuryCarRental = lazy(() => import("./pages/LuxuryCarRental"));

// New keyword cluster landing pages
const TempoTravellerChennai = lazy(() => import("./pages/TempoTravellerChennai"));
const CorporateCabChennai = lazy(() => import("./pages/CorporateCabChennai"));
const NightTaxiChennai = lazy(() => import("./pages/NightTaxiChennai"));
const WeddingCarHireChennai = lazy(() => import("./pages/WeddingCarHireChennai"));
const DropTaxiChennai = lazy(() => import("./pages/DropTaxiChennai"));
const ChennaiAirportDropTaxi = lazy(() => import("./pages/ChennaiAirportDropTaxi"));
const BookReliableCabsAlias = lazy(() => import("./pages/BookReliableCabsAlias"));
const ReliableCabBookingServiceAlias = lazy(() => import("./pages/ReliableCabBookingServiceAlias"));
const Shop = lazy(() => import("./pages/Shop"));

const NotFound = lazy(() => import("./pages/NotFound"));

// Perf Recovery Plan v2 · step 5: deferred providers (Query, Tooltip, Toaster,
// Sonner) + heavy floating UI live in a single lazy chunk so they never appear
// in the modulepreload set on `/`.
const DeferredProviders = lazy(() => import("./components/DeferredProviders"));

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="space-y-4 w-full max-w-md px-4">
      <Skeleton className="h-8 w-3/4 mx-auto" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-32 w-full" />
    </div>
  </div>
);

// Idle-triggered gate around the deferred provider tree. We render nothing
// until requestIdleCallback fires (or 1.5 s timeout), keeping the initial
// LCP frame free of Radix / React-Query / Sonner / Toaster JS.
const DeferredGate = () => {
  const [shouldRender, setShouldRender] = useState(false);
  useEffect(() => {
    const loadDeferred = () => setShouldRender(true);
    if ('requestIdleCallback' in window) {
      const id = (window as any).requestIdleCallback(loadDeferred, { timeout: 2000 });
      return () => (window as any).cancelIdleCallback(id);
    }
    const timer = setTimeout(loadDeferred, 1500);
    return () => clearTimeout(timer);
  }, []);
  if (!shouldRender) return null;
  return (
    <Suspense fallback={null}>
      <DeferredProviders />
    </Suspense>
  );
};

const App = () => (
  <BrowserRouter>
    <ErrorBoundary>
    <ScrollToTop />
    {/* Deferred providers + heavy UI - load after page is interactive */}
    <DeferredGate />


        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Suspense fallback={<PageLoader />}><Auth /></Suspense>} />
          <Route path="/admin" element={<Suspense fallback={<PageLoader />}><Admin /></Suspense>} />
          <Route path="/admin/settings" element={<Suspense fallback={<PageLoader />}><AdminSettings /></Suspense>} />
          <Route path="/admin/reports" element={<Suspense fallback={<PageLoader />}><Reports /></Suspense>} />
          <Route path="/about" element={<Suspense fallback={<PageLoader />}><About /></Suspense>} />
          <Route path="/about/official-profiles" element={<Suspense fallback={<PageLoader />}><AboutOfficialProfiles /></Suspense>} />
          <Route path="/resources" element={<Suspense fallback={<PageLoader />}><Resources /></Suspense>} />
          <Route path="/blog" element={<Suspense fallback={<PageLoader />}><Blog /></Suspense>} />
          <Route path="/blog/:slug" element={<Suspense fallback={<PageLoader />}><BlogArticle /></Suspense>} />
          <Route path="/contact" element={<Suspense fallback={<PageLoader />}><Contact /></Suspense>} />
          <Route path="/tariff" element={<Suspense fallback={<PageLoader />}><Tariff /></Suspense>} />
          <Route path="/trip-planner" element={<Suspense fallback={<PageLoader />}><TripPlanner /></Suspense>} />
          <Route path="/services" element={<Suspense fallback={<PageLoader />}><ServicesPage /></Suspense>} />
          <Route path="/faq" element={<Suspense fallback={<PageLoader />}><FAQPage /></Suspense>} />
          <Route path="/sri-city" element={<Suspense fallback={<PageLoader />}><SriCity /></Suspense>} />
          <Route path="/sri-city-corporate-cab" element={<Suspense fallback={<PageLoader />}><SriCityCorporateCab /></Suspense>} />
          {/* Patch 3: Sri City authority hub — 6 spoke pages */}
          <Route path="/chennai-airport-to-sri-city"   element={<Suspense fallback={<PageLoader />}><SriCityHubPage /></Suspense>} />
          <Route path="/sri-city-airport-transfer"     element={<Suspense fallback={<PageLoader />}><SriCityHubPage /></Suspense>} />
          <Route path="/sri-city-employee-transport"   element={<Suspense fallback={<PageLoader />}><SriCityHubPage /></Suspense>} />
          <Route path="/sri-city-vendor-transport"     element={<Suspense fallback={<PageLoader />}><SriCityHubPage /></Suspense>} />
          <Route path="/sri-city-factory-visit-taxi"   element={<Suspense fallback={<PageLoader />}><SriCityHubPage /></Suspense>} />
          <Route path="/sri-city-executive-cab"        element={<Suspense fallback={<PageLoader />}><SriCityHubPage /></Suspense>} />
          <Route path="/sullurupeta" element={<Suspense fallback={<PageLoader />}><Sullurupeta /></Suspense>} />
          {/* Gummidipoondi local service hub — the single indexable page for
              local "Gummidipoondi taxi / cab" intent. The two directional
              Chennai route pages stay separate route-intent pages. */}
          <Route path="/gummidipoondi" element={<Suspense fallback={<PageLoader />}><Gummidipoondi /></Suspense>} />
          {/* Spelling alias — the page already canonicalises to /sullurupeta,
              so serve it as a real redirect instead of a duplicate 200. */}
          <Route path="/sullurpet" element={<Navigate to="/sullurupeta" replace />} />

          {/* Patch 2: Fare cluster — 7 indexable per-destination fare pages.
              React Router v6 needs each colon-param to be its own full segment,
              so we register 7 explicit routes that all render FareClusterPage
              (which reads the destination from useParams via a wrapper). */}
          <Route path="/fare-from-chennai-to-bangalore"   element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/fare-from-chennai-to-pondicherry" element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/fare-from-chennai-to-tirupati"    element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/fare-from-chennai-to-vellore"     element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/fare-from-chennai-to-coimbatore"  element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/fare-from-chennai-to-madurai"     element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/fare-from-chennai-to-trichy"      element={<Suspense fallback={<PageLoader />}><FareClusterPage /></Suspense>} />
          <Route path="/travel-guide" element={<Suspense fallback={<PageLoader />}><TravelGuide /></Suspense>} />
          {/* Consolidated cab-booking landing (canonical). Legacy slugs below
              are redirected client-side by <Navigate>, AND the prerender
              manifest in dist/index.html injects a canonical→/cab-booking-chennai
              on first paint so Googlebot resolves them correctly even before JS.
              This combination fixes the May 2026 "Soft 404" / "Page with
              redirect — Failed" reports in GSC. */}
          <Route path="/cab-booking-chennai" element={<Suspense fallback={<PageLoader />}><BookReliableCab /></Suspense>} />
          {/* These two long-tail booking URLs are kept as REAL indexable
              pages (June-2026 GSC recovery). They were previously 301'd to
              /cab-booking-chennai which made GSC mark them as
              "Page with redirect". Each has unique copy + self canonical. */}
          <Route path="/book-reliable-cab-in-chennai" element={<Navigate to="/cab-booking-chennai" replace />} />
          <Route path="/book-reliable-cabs-in-chennai" element={<Suspense fallback={<PageLoader />}><BookReliableCabsAlias /></Suspense>} />
          <Route path="/reliable-cab-booking-service" element={<Navigate to="/cab-booking-chennai" replace />} />
          <Route path="/reliable-cab-booking-service-in-chennai" element={<Suspense fallback={<PageLoader />}><ReliableCabBookingServiceAlias /></Suspense>} />
          <Route path="/reliable-cab-booking-in-chennai" element={<Navigate to="/cab-booking-chennai" replace />} />
          <Route path="/shop" element={<Suspense fallback={<PageLoader />}><Shop /></Suspense>} />
          <Route path="/book" element={<Navigate to="/cab-booking-chennai" replace />} />
          <Route path="/booking" element={<Navigate to="/cab-booking-chennai" replace />} />

          <Route path="/privacy-policy" element={<Suspense fallback={<PageLoader />}><PrivacyPolicy /></Suspense>} />
          <Route path="/cancellation-policy" element={<Suspense fallback={<PageLoader />}><CancellationPolicy /></Suspense>} />
          <Route path="/refund-policy" element={<Suspense fallback={<PageLoader />}><RefundPolicy /></Suspense>} />
          <Route path="/delivery-policy" element={<Suspense fallback={<PageLoader />}><DeliveryPolicy /></Suspense>} />
          <Route path="/terms-conditions" element={<Suspense fallback={<PageLoader />}><TermsConditions /></Suspense>} />
          <Route path="/best-practices" element={<Suspense fallback={<PageLoader />}><BestPractices /></Suspense>} />
          <Route path="/data-deletion" element={<Suspense fallback={<PageLoader />}><DataDeletion /></Suspense>} />
          <Route path="/hotel-comparison" element={<Suspense fallback={<PageLoader />}><HotelComparison /></Suspense>} />
          <Route path="/routes" element={<Suspense fallback={<PageLoader />}><RoutesPage /></Suspense>} />
          <Route path="/locations" element={<Suspense fallback={<PageLoader />}><Locations /></Suspense>} />
          {/* Misspelled locality alias → canonical locality hub */}
          <Route path="/chennai/chrompet" element={<Navigate to="/chennai/chromepet" replace />} />
          <Route path="/chennai/:locality" element={<Suspense fallback={<PageLoader />}><LocalityPage /></Suspense>} />
          {/* Tamil Nadu District Routes */}
          <Route path="/tamil-nadu" element={<Suspense fallback={<PageLoader />}><TNLocationsIndex /></Suspense>} />
          {/* Money/landing page override — MUST come before the dynamic :district route */}
          <Route path="/tamil-nadu/tiruchirappalli" element={<Suspense fallback={<PageLoader />}><ChennaiToTrichyLanding /></Suspense>} />
          {/* Alternate spelling → canonical district slug */}
          <Route path="/tamil-nadu/pudukottai" element={<Navigate to="/tamil-nadu/pudukkottai" replace />} />
          <Route path="/tamil-nadu/tiruvallur" element={<Navigate to="/tamil-nadu/thiruvallur" replace />} />
          {/* Legacy taluk URL → canonical Gummidipoondi hub (single hop, no chain) */}
          <Route path="/tamil-nadu/thiruvallur/gummidipoondi" element={<Navigate to="/gummidipoondi" replace />} />
          <Route path="/tamil-nadu/:district" element={<Suspense fallback={<PageLoader />}><TNLocationPage /></Suspense>} />
          <Route path="/tamil-nadu/:district/:taluk" element={<Suspense fallback={<PageLoader />}><TNLocationPage /></Suspense>} />
          {/* Deep nesting (/tamil-nadu/d/t/city) removed — 3-segment URLs forbidden per SEO plan.
              Direct hits are 301'd inside TNLocationPage; SPA catch-all handles unknowns. */}
          <Route path="/sitemap" element={<Suspense fallback={<PageLoader />}><Sitemap /></Suspense>} />
          <Route path="/airport-transfers" element={<Suspense fallback={<PageLoader />}><AirportTransfers /></Suspense>} />
          <Route path="/service-network" element={<Suspense fallback={<PageLoader />}><ServiceNetwork /></Suspense>} />
          
          {/* Outstation Route Pages — unified pattern: /chennai-to-{dest}-taxi */}
          <Route path="/chennai-to-pondicherry-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiToPondicherryTaxi /></Suspense>} />
          <Route path="/chennai-to-pondicherry-one-way-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiToPondicherryOneWay /></Suspense>} />
          <Route path="/chennai-to-pondicherry-round-trip-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiToPondicherryRoundTrip /></Suspense>} />
          <Route path="/chennai-to-pondicherry-tour-package" element={<Suspense fallback={<PageLoader />}><ChennaiToPondicherryTourPackage /></Suspense>} />
          <Route path="/pondicherry-to-chennai-taxi" element={<Suspense fallback={<PageLoader />}><PondicherryToChennaiTaxi /></Suspense>} />
          <Route path="/chennai-airport-to-pondicherry-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiAirportToPondicherryTaxi /></Suspense>} />
          <Route path="/chennai-to-tirupati-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiToTirupatiCab /></Suspense>} />
          <Route path="/chennai-to-tirupati-cab" element={<Navigate to="/chennai-to-tirupati-taxi" replace />} />
          <Route path="/chennai-to-bangalore-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiToBangaloreTaxi /></Suspense>} />
          {/* Explicit routes for the remaining 45 /chennai-to-{dest}-taxi pages.
              React Router v6 cannot match partial-segment params (e.g. /chennai-to-:dest-taxi),
              so we register one Route per destination from allRoutes. Bespoke pages above take precedence. */}
          {allRoutes
            .filter((r) => !["chennai-pondicherry", "chennai-tirupati", "chennai-bangalore"].includes(r.id))
            .map((r) => {
              const dest = r.id.replace(/^chennai-/, "");
              return (
                <Route
                  key={r.id}
                  path={`/chennai-to-${dest}-taxi`}
                  element={<Suspense fallback={<PageLoader />}><DynamicRoutePage destOverride={dest} /></Suspense>}
                />
              );
            })}
          
          {/* Service Landing Pages */}
          <Route path="/outstation-taxi-chennai" element={<Suspense fallback={<PageLoader />}><OutstationTaxiChennai /></Suspense>} />
          <Route path="/one-way-cab-chennai" element={<Suspense fallback={<PageLoader />}><OneWayCabChennai /></Suspense>} />
          <Route path="/round-trip-taxi-chennai" element={<Suspense fallback={<PageLoader />}><RoundTripTaxiChennai /></Suspense>} />
          <Route path="/luxury-car-rental-chennai" element={<Suspense fallback={<PageLoader />}><LuxuryCarRental /></Suspense>} />
          
          {/* New Keyword Cluster Landing Pages */}
          <Route path="/tempo-traveller-chennai" element={<Suspense fallback={<PageLoader />}><TempoTravellerChennai /></Suspense>} />
          <Route path="/corporate-cab-chennai" element={<Suspense fallback={<PageLoader />}><CorporateCabChennai /></Suspense>} />
          <Route path="/night-taxi-chennai" element={<Suspense fallback={<PageLoader />}><NightTaxiChennai /></Suspense>} />
          <Route path="/wedding-car-hire-chennai" element={<Suspense fallback={<PageLoader />}><WeddingCarHireChennai /></Suspense>} />
          <Route path="/drop-taxi-chennai" element={<Suspense fallback={<PageLoader />}><DropTaxiChennai /></Suspense>} />
          <Route path="/chennai-airport-drop-taxi" element={<Suspense fallback={<PageLoader />}><ChennaiAirportDropTaxi /></Suspense>} />

          {/* Reverse-direction routes (origin city → Chennai). Phase 2 of June-2026
              SEO recovery plan — restores symmetric SEO for satellite-city pickups. */}
          <Route path="/sricity-to-chennai-taxi" element={<Suspense fallback={<PageLoader />}><ReverseRoutePage slugOverride="sricity-to-chennai-taxi" /></Suspense>} />
          <Route path="/gummidipoondi-to-chennai-taxi" element={<Suspense fallback={<PageLoader />}><ReverseRoutePage slugOverride="gummidipoondi-to-chennai-taxi" /></Suspense>} />
          <Route path="/sullurupeta-to-chennai-taxi" element={<Suspense fallback={<PageLoader />}><ReverseRoutePage slugOverride="sullurupeta-to-chennai-taxi" /></Suspense>} />
          <Route path="/nellore-to-chennai-taxi" element={<Suspense fallback={<PageLoader />}><ReverseRoutePage slugOverride="nellore-to-chennai-taxi" /></Suspense>} />
          <Route path="/tada-to-chennai-taxi" element={<Suspense fallback={<PageLoader />}><ReverseRoutePage slugOverride="tada-to-chennai-taxi" /></Suspense>} />
          
          {/* IndexNow key verification */}
          <Route path="/dd6a039fe78d4a1e9ac833c53719014a.txt" element={<Suspense fallback={null}><IndexNowKey /></Suspense>} />
          {/* Google review redirect (QR card / post-trip WhatsApp) — noindex */}
          <Route path="/review" element={<Suspense fallback={null}><Review /></Suspense>} />
          {/* Legacy slugs /book, /booking, /shop, /reliable-cab-booking-*,
              /book-reliable-cabs-in-chennai are intentionally NOT registered.
              Lovable hosting has no .htaccess/_redirects support, so these
              requests fall through to NotFound which emits noindex + 404 hint
              + canonical→home. This consolidates signal toward / and lets
              Google drop them as "Crawled - currently not indexed" cleanly. */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<Suspense fallback={<PageLoader />}><NotFound /></Suspense>} />
        </Routes>
        </ErrorBoundary>
      </BrowserRouter>
);


export default App;