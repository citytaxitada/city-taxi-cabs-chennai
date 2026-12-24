import { lazy, Suspense, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plane, ArrowRight, MapPin, Crown, IndianRupee } from "lucide-react";
import HeroValueStrip from "@/components/home/HeroValueStrip";


// Booking widget pulls in date-picker, popover, select, radix dialogs etc.
// Code-split below the LCP element so the homepage's critical JS chunk
// only contains the H1, paragraph and quick-link nav.
const HeroBookingPanel = lazy(() => import("@/components/HeroBookingPanel"));
const HomepageQuickCallback = lazy(() => import("@/components/HomepageQuickCallback"));

// PSI (31 Jul 2026) flagged `supabase-*.js` (53 KiB, 43.6 KiB unused) on the
// homepage critical path. Only the quick-callback widget needs it, so we
// mount it after the browser is idle instead of during hydration.
const useIdleMount = (timeout = 3000) => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    let cancelled = false;
    const run = () => !cancelled && setReady(true);
    if ("requestIdleCallback" in window) {
      const id = (window as any).requestIdleCallback(run, { timeout });
      return () => {
        cancelled = true;
        (window as any).cancelIdleCallback?.(id);
      };
    }
    const t = setTimeout(run, timeout);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [timeout]);
  return ready;
};


// Skeleton matches the booking-card box dimensions exactly so CLS stays 0
// while the panel hydrates. Heights are MEASURED from the hydrated panel
// (683px @360, 562px @768, 578px @1350) — do not guess.
const BookingPanelSkeleton = () => (
  <div
    className="max-w-4xl mx-auto rounded-xl border-2 border-primary/20 shadow-xl bg-gradient-to-br from-background via-background to-primary/5 min-h-[683px] md:min-h-[562px] lg:min-h-[578px]"
    aria-hidden="true"
  />
);

const QUICK_LINKS = [
  { to: "/airport-transfers", label: "Airport Transfers", icon: Plane },
  { to: "/one-way-cab-chennai", label: "One Way Cab", icon: ArrowRight },
  { to: "/routes", label: "Popular Routes", icon: MapPin },
  { to: "/luxury-car-rental-chennai", label: "Luxury Cars", icon: Crown },
  { to: "/tariff", label: "View Tariff", icon: IndianRupee },
];

const Hero = () => {
  const showQuickCallback = useIdleMount();

  return (
  <section

    id="home"
    className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-6 md:py-12 lg:py-20"
  >
    <div className="container px-2 sm:px-4">
      <div className="max-w-4xl mx-auto text-center mb-6 md:mb-10">
{/*
          LCP-critical H1: must match the prerendered #static-home-hero H1
          BYTE-FOR-BYTE (same em-dash, same string) so the browser keeps
          its initial LCP candidate after React mounts. Solid `text-primary`
          color — DO NOT use `text-transparent bg-clip-text` here, Chrome
          excludes transparent text from LCP candidates and the score
          collapses to the lazy booking panel (~2.5s+ on mobile).
        */}
        <h1 className="hero-title text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-5 text-primary text-center px-2">
          Cabs in Chennai — Outstation &amp; Airport Drop Taxi Service
        </h1>
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground mb-4 md:mb-6 text-center px-2 hero-description">
          Book Chennai airport transfers, one-way outstation taxis, round trips, local hourly rentals and corporate travel across Chennai, with services to destinations including Sri City, Gummidipoondi, Ponneri, Tada and Sullurupeta, plus travel across Tamil Nadu, Andhra Pradesh, Karnataka and Puducherry. Sedan outstation rates start at ₹15/km for one-way trips and ₹14/km for round trips, with fixed fares available on selected routes. WhatsApp confirmation is available. 24/7 service on advance booking. 05:00–22:00 human dispatch/support. 22:01–04:59 AI support.
        </p>

        <HeroValueStrip />

        <nav aria-label="Quick links" className="flex flex-wrap justify-center gap-2 mb-4">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-full text-xs sm:text-sm font-medium transition-all hover:scale-105 border border-primary/20"
            >
              <link.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {link.label}
            </Link>
          ))}
        </nav>
      </div>

      <Suspense fallback={<BookingPanelSkeleton />}>
        <HeroBookingPanel />
      </Suspense>

      {/* Reserve the quick-callback widget's measured box (331px @360, 131px
          >=768, plus its own mb-3) from first paint. It idle-mounts, and
          without this reservation it pushed #booking down by ~342px — the
          largest measured CLS source on mobile. `flex` prevents the child's
          bottom margin collapsing out of the reserved box. Keep this below
          booking so its idle mount never pushes the calculator down. */}
      <div className="flex flex-col min-h-[343px] md:min-h-[143px]">
        {showQuickCallback && (
          <Suspense fallback={null}>
            <HomepageQuickCallback />
          </Suspense>
        )}
      </div>



    </div>
  </section>
  );
};


export default Hero;
