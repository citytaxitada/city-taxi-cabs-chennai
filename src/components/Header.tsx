import { Menu, LogIn, ChevronDown, Phone } from "lucide-react";
import { companyNAP } from "@/config/seoConfig";
import { Button } from "@/components/ui/button";
import SiteSearchButton from "@/components/search/SiteSearchButton";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Track scroll position for opaque header
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll(); // Check initial state
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Measure header height and set CSS variable for scroll-padding.
  // Deferred to requestIdleCallback so the synchronous offsetHeight read
  // doesn't trigger a forced reflow during the critical render path
  // (PSI "Forced reflow" insight). All consumers have a px fallback in
  // var(--header-h, 64px|80px), so the initial paint never depends on JS.
  useEffect(() => {
    let rafId = 0;
    let observer: ResizeObserver | null = null;

    const measure = () => {
      if (!headerRef.current) return;
      // Batch read into rAF so the write happens in the same frame as
      // the browser's own layout pass — avoids style/layout thrash.
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (!headerRef.current) return;
        const height = headerRef.current.offsetHeight;
        document.documentElement.style.setProperty('--header-h', `${height}px`);
      });
    };

    const schedule = () => {
      measure();
      observer = new ResizeObserver(measure);
      if (headerRef.current) observer.observe(headerRef.current);
    };

    const w = window as any;
    const idleId: number = typeof w.requestIdleCallback === 'function'
      ? w.requestIdleCallback(schedule, { timeout: 1500 })
      : (window.setTimeout(schedule, 600) as unknown as number);

    return () => {
      cancelAnimationFrame(rafId);
      if (typeof w.cancelIdleCallback === 'function') {
        w.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId);
      }
      observer?.disconnect();
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    setIsSheetOpen(false);

    const scrollTo = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        // Use scrollIntoView - CSS scroll-padding-top handles header offset
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    
    // If not on home page, navigate to home first
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollTo, 150);
    } else {
      scrollTo();
    }
  };

  const menuItems = [
    { name: "Home", href: "/", isSection: false },
    { name: "Services", href: "/services", isSection: false },
    { name: "Tariff", href: "/tariff", isSection: false },
    { name: "Locations", href: "/locations", isSection: false },
    { name: "Tamil Nadu", href: "/tamil-nadu", isSection: false },
    { name: "Contact", href: "/contact", isSection: false },
  ];

  const outstationRoutes = [
    { name: "Chennai to Pondicherry", href: "/chennai-to-pondicherry-taxi" },
    { name: "Chennai to Tirupati", href: "/chennai-to-tirupati-taxi" },
    { name: "Chennai to Bangalore", href: "/chennai-to-bangalore-taxi" },
    { name: "All Routes", href: "/routes" },
  ];

  const servicePages = [
    { name: "Outstation Taxi", href: "/outstation-taxi-chennai" },
    { name: "One Way Cab", href: "/one-way-cab-chennai" },
    { name: "Round Trip Taxi", href: "/round-trip-taxi-chennai" },
    { name: "Airport Transfers", href: "/airport-transfers" },
    { name: "Luxury Car Rental", href: "/luxury-car-rental-chennai" },
  ];

  return (
    <header id="site-header"
      ref={headerRef} 
      className={`site-header sticky top-0 z-50 w-full border-b transition-all duration-200 ${
        isScrolled 
          ? 'bg-background shadow-sm' 
          : 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
      }`}
    >
      <div style={{ height: "auto" }} className="container flex min-h-16 flex-wrap gap-y-1 py-2 items-center justify-between px-3 sm:flex-nowrap sm:px-4">
        {/* Logo */}
        <Link to="/" className="flex w-full min-w-0 items-center justify-center gap-2 sm:w-auto sm:justify-start sm:gap-3" aria-label="City Cabs Chennai - Go to homepage">
          <img 
            src="/city-cabs-logo-64.webp" 
            alt="City Cabs Chennai Logo" 
            className="w-12 h-12 sm:w-16 sm:h-16 object-contain flex-shrink-0"
            width="64"
            height="64"
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="flex flex-col justify-center min-w-0">
            <div className="whitespace-nowrap text-lg sm:text-xl md:text-2xl font-bold leading-tight">
              <span className="text-primary">City Cabs Chennai</span>
            </div>
            <p className="whitespace-nowrap text-[10px] sm:text-xs md:text-sm text-secondary font-medium leading-tight italic">Urban Rides, Seamless Journeys</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center gap-4" aria-label="Main navigation">
          {menuItems.map((item) => (
            item.isSection ? (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.name}
              </button>
            ) : (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => window.scrollTo(0, 0)}
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                {item.name}
              </Link>
            )
          ))}
          
          {/* Outstation Routes Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary">
              Routes
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56">
              {outstationRoutes.map((route) => (
                <DropdownMenuItem key={route.name} asChild>
                  <Link to={route.href} className="w-full cursor-pointer">
                    {route.name}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </nav>

        {/* CTA Buttons */}
        <div className="flex w-full shrink-0 items-center justify-center gap-2 sm:w-auto">
          <SiteSearchButton />
          <Button asChild size="icon" className="h-12 w-12 shrink-0 rounded-full shadow-sm xl:w-auto xl:rounded-md xl:px-3">
            <a href={`tel:${companyNAP.telephone}`} aria-label="Call City Cabs Chennai">
              <Phone className="h-5 w-5" aria-hidden="true" />
              <span className="hidden xl:inline">Call Now</span>
            </a>
          </Button>
          <Link to="/auth" rel="nofollow" aria-label="Admin login page">
            <Button variant="ghost" size="sm" className="hidden lg:flex items-center gap-2">
              <LogIn className="h-4 w-4" aria-hidden="true" />
              Admin
            </Button>
          </Link>
          
          <a 
            href="https://maps.google.com/?cid=13392160875195607514"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center justify-center w-12 h-12 rounded-full border border-border/60 bg-muted/40 hover:bg-muted transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label="View our Google Business Profile"
          >
            <svg className="w-[22px] h-[22px]" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </a>

          {/* Mobile Menu */}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="h-12 w-12 shrink-0 rounded-full border border-border/60 bg-muted/40 hover:bg-muted" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background/95 backdrop-blur-md border-l"
>
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  to="/auth"
                  rel="nofollow"
                  className="text-lg font-medium transition-colors hover:text-primary flex items-center gap-2"
                  onClick={() => {
                    setIsSheetOpen(false);
                    window.scrollTo(0, 0);
                  }}
                >
                  <LogIn className="h-4 w-4" />
                  Admin Login
                </Link>
                {menuItems.map((item) => (
                  item.isSection ? (
                    <button
                      key={item.name}
                      onClick={() => scrollToSection(item.href)}
                      className="text-lg font-medium transition-colors hover:text-primary text-left"
                    >
                      {item.name}
                    </button>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="text-lg font-medium transition-colors hover:text-primary"
                      onClick={() => {
                        setIsSheetOpen(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      {item.name}
                    </Link>
                  )
                ))}
                
                {/* Mobile Outstation Routes */}
                <div className="border-t pt-4 mt-2">
                  <p className="text-sm text-muted-foreground mb-2">Popular Routes</p>
                  {outstationRoutes.map((route) => (
                    <Link
                      key={route.name}
                      to={route.href}
                      className="block py-2 text-base font-medium transition-colors hover:text-primary"
                      onClick={() => {
                        setIsSheetOpen(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      {route.name}
                    </Link>
                  ))}
                </div>
                
                {/* Mobile Service Pages */}
                <div className="border-t pt-4 mt-2">
                  <p className="text-sm text-muted-foreground mb-2">Our Services</p>
                  {servicePages.map((page) => (
                    <Link
                      key={page.name}
                      to={page.href}
                      className="block py-2 text-base font-medium transition-colors hover:text-primary"
                      onClick={() => {
                        setIsSheetOpen(false);
                        window.scrollTo(0, 0);
                      }}
                    >
                      {page.name}
                    </Link>
                  ))}
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
