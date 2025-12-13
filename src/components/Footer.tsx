import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVisitorCounter } from "@/hooks/useVisitorCounter";
import { Link } from "react-router-dom";
import { memo, useState, useEffect } from "react";

// Memoize the Footer to prevent unnecessary re-renders
const Footer = memo(() => {
  const [shouldLoadCounter, setShouldLoadCounter] = useState(false);
  
  // Defer loading the visitor counter until after initial paint
  useEffect(() => {
    const timer = setTimeout(() => setShouldLoadCounter(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const { visitorCount, loading, formatCount } = useVisitorCounter(shouldLoadCounter);
  
  const popularRoutes = [
    "Chennai to Pondicherry",
    "Chennai to Tirupati",
    "Chennai to Nellore",
    "Chennai to Bangalore",
    "Chennai to Gummidipoondi",
    "Chennai to Sullurupeta",
    "Chennai to Sri City",
    "Chennai to Kanchipuram",
    "Chennai to Vellore"
  ];

  const scrollToBooking = () => {
    const element = document.querySelector('#home');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t" role="contentinfo">
      {/* Book Now CTA */}
      <div className="container px-4 py-8 text-center border-b">
        <p className="text-xl font-bold mb-4">Ready to Book Your Cab?</p>
        <Button 
          onClick={scrollToBooking}
          size="lg"
          className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 min-h-[44px] focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label="Book your cab now"
        >
          Book Now
        </Button>
      </div>

      <div className="container px-4 py-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Company Info */}
          <div>
            <p className="text-base font-bold mb-2">
              <span className="text-primary">City Cabs</span>{" "}
              <span className="text-secondary">Outstation</span>
            </p>
            <p className="text-xs text-muted-foreground mb-2 text-justify leading-tight">
              Chennai's most trusted outstation cab service provider. Safe, comfortable, and affordable rides across Tamil Nadu.
            </p>
            <nav className="flex gap-1.5" aria-label="Social media links">
              <a href="https://www.facebook.com/www.citytaxi.co.in/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on Facebook">
                <Facebook className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
              <a href="https://x.com/AirportTaxi_Cab?mx=2" target="_blank" rel="noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on Twitter">
                <Twitter className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/city_taxi_chennai/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on Instagram">
                <Instagram className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
              <a href="https://www.linkedin.com/in/city-taxi-461053227/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on LinkedIn">
                <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
              <a href="https://www.youtube.com/watch?v=KdbiEkFErcQ" target="_blank" rel="noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Watch us on YouTube">
                <Youtube className="h-4 w-4 text-primary" aria-hidden="true" />
              </a>
            </nav>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick links">
            <p className="font-semibold mb-1.5 text-xs">Quick Links</p>
            <ul className="space-y-0 text-xs">
              <li><Link to="/" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">Home</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">About Us</Link></li>
              <li><Link to="/tariff" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">Tariff</Link></li>
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">Blog</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">Contact</Link></li>
              <li>
                <button 
                  onClick={scrollToBooking} 
                  className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all text-left inline-block min-h-[36px] py-1.5 px-1 rounded-sm"
                  aria-label="Go to services section"
                >
                  Services
                </button>
              </li>
              <li><Link to="/sri-city" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">Sri City Service</Link></li>
              <li><a href="https://www.citytaxi.co.in" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">Taxi Service</a></li>
            </ul>
          </nav>

          {/* Popular Routes - Split into 2 columns for mobile */}
          <nav className="md:col-span-2 lg:col-span-1" aria-label="Popular routes">
            <p className="font-semibold mb-1.5 text-xs">Popular Routes</p>
            <div className="grid grid-cols-2 gap-x-2">
              <ul className="space-y-0 text-xs">
                {popularRoutes.slice(0, 5).map((route, index) => (
                  <li key={index}>
                    <button 
                      onClick={scrollToBooking} 
                      className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all text-left inline-block min-h-[36px] py-1.5 px-1 rounded-sm"
                      aria-label={`Book ${route} cab`}
                    >
                      {route}
                    </button>
                  </li>
                ))}
              </ul>
              <ul className="space-y-0 text-xs">
                {popularRoutes.slice(5).map((route, index) => (
                  <li key={index + 5}>
                    <button 
                      onClick={scrollToBooking} 
                      className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all text-left inline-block min-h-[36px] py-1.5 px-1 rounded-sm"
                      aria-label={`Book ${route} cab`}
                    >
                      {route}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* Contact Info */}
          <address className="not-italic">
            <p className="font-semibold mb-1.5 text-xs">Contact Us</p>
            <ul className="space-y-0.5 text-xs">
              <li className="flex items-start gap-1.5">
                <Phone className="h-3 w-3 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                <a href="tel:+918428297982" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all min-h-[36px] py-1 px-1 rounded-sm inline-block" aria-label="Call us at +91 8428297982">
                  +91 8428297982
                </a>
              </li>
              <li className="flex items-start gap-1.5">
                <Mail className="h-3 w-3 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                <a href="mailto:booking@cabschennai.in" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all break-all min-h-[36px] py-1 px-1 rounded-sm inline-block" aria-label="Email us at booking@cabschennai.in">
                  booking@cabschennai.in
                </a>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="h-3 w-3 text-primary mt-1 flex-shrink-0" aria-hidden="true" />
                <span className="text-muted-foreground leading-tight">
                  #W 303, 20th St, C-Sector,<br />
                  Anna Nagar West Extension,<br />
                  Chennai, TN 600101
                </span>
              </li>
            </ul>
          </address>

          {/* Useful Links */}
          <nav className="md:col-span-2 lg:col-span-2" aria-label="Useful links">
            <p className="font-semibold mb-1.5 text-xs">Useful Links</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-0 text-xs">
              <li>
                <a href="https://www.flightradar24.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm" aria-label="Track flights on Flightradar24">
                  Flight Tracking
                </a>
              </li>
              <li>
                <a href="https://www.railyatri.in/live-train-status" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm" aria-label="Track trains on RailYatri">
                  Rail Tracking
                </a>
              </li>
            </ul>
          </nav>

          {/* Policies */}
          <nav className="md:col-span-2 lg:col-span-2" aria-label="Policies and guidelines">
            <p className="font-semibold mb-1.5 text-xs">Policies & Guidelines</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-0 text-xs">
              <li>
                <Link to="/privacy-policy" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cancellation-policy" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/delivery-policy" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/best-practices" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Best Practices
                </Link>
              </li>
              <li>
                <Link to="/data-deletion" className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all inline-block min-h-[36px] py-1.5 px-1 rounded-sm">
                  Data Deletion
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Visitor Counter */}
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
              <Eye className="h-4 w-4 text-primary animate-pulse" aria-hidden="true" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground">Total Visitors</p>
                <p className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" aria-label={`${loading ? "Loading" : formatCount(visitorCount)} total visitors`}>
                  {loading ? "..." : formatCount(visitorCount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-3 pt-3 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} City Cabs Chennai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
