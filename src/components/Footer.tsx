import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Eye, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVisitorCounter } from "@/hooks/useVisitorCounter";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
const Footer = () => {
  const [shouldLoadCounter, setShouldLoadCounter] = useState(false);
  const navigate = useNavigate();

  // Defer loading the visitor counter until after initial paint
  useEffect(() => {
    const timer = setTimeout(() => setShouldLoadCounter(true), 2000);
    return () => clearTimeout(timer);
  }, []);
  const {
    visitorCount,
    todayCount,
    loading,
    formatCount
  } = useVisitorCounter(shouldLoadCounter);
  const popularRoutes = [{
    name: "Chennai to Pondicherry",
    path: "/chennai-to-pondicherry-taxi"
  }, {
    name: "Chennai to Tirupati",
    path: "/chennai-to-tirupati-taxi"
  }, {
    name: "Chennai to Bangalore",
    path: "/chennai-to-bangalore-taxi"
  }, {
    name: "Chennai to Nellore",
    path: "/routes"
  }, {
    name: "Chennai to Vellore",
    path: "/routes"
  }, {
    name: "Chennai to Coimbatore",
    path: "/routes"
  }];
  const servicePages = [{
    name: "Outstation Taxi",
    path: "/outstation-taxi-chennai"
  }, {
    name: "Drop Taxi",
    path: "/drop-taxi-chennai"
  }, {
    name: "One Way Cab",
    path: "/one-way-cab-chennai"
  }, {
    name: "Round Trip Taxi",
    path: "/round-trip-taxi-chennai"
  }, {
    name: "Airport Transfers",
    path: "/airport-transfers"
  }, {
    name: "Airport Drop Taxi",
    path: "/chennai-airport-drop-taxi"
  }, {
    name: "Luxury Car Rental",
    path: "/luxury-car-rental-chennai"
  }];
  const scrollToBooking = () => {
    navigate('/#booking');
  };

  return <footer className="bg-card border-t" role="contentinfo">
      {/* Book Now CTA */}
      <div className="container px-4 py-6 text-center border-b">
        <p className="text-xl font-bold mb-3">Ready to Book Your Cab?</p>
        <Button onClick={scrollToBooking} size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 min-h-[44px] focus:ring-2 focus:ring-primary focus:ring-offset-2" aria-label="Book your cab now">
          Book Now
        </Button>
      </div>

      <div className="container px-4 py-6">
        {/* Company Info + Social */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b">
          <div>
            <p className="text-lg font-bold">
              <span className="text-primary">City Cabs</span>{" "}
              <span className="text-secondary">Chennai</span>
            </p>
            <p className="text-xs text-muted-foreground mt-1 max-w-md">
              Chennai's most trusted outstation cab service. Safe, comfortable, and affordable rides across Tamil Nadu.
            </p>
          </div>
          <nav className="flex gap-2" aria-label="Social media links">
            <a href="https://www.facebook.com/www.citytaxi.co.in/" target="_blank" rel="me noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on Facebook">
              <Facebook className="h-4 w-4 text-primary" aria-hidden="true" />
            </a>
            <a href="https://x.com/AirportTaxi_Cab" target="_blank" rel="me noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on Twitter">
              <Twitter className="h-4 w-4 text-primary" aria-hidden="true" />
            </a>
            <a href="https://www.instagram.com/citycabsoutstation/" target="_blank" rel="me noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on Instagram">
              <Instagram className="h-4 w-4 text-primary" aria-hidden="true" />
            </a>
            <a href="https://www.linkedin.com/in/city-taxi-461053227/" target="_blank" rel="me noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Follow us on LinkedIn">
              <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
            </a>
            <a href="https://www.youtube.com/@taxitrends" target="_blank" rel="me noopener noreferrer" className="w-9 h-9 min-w-[36px] min-h-[36px] rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 hover:scale-110 transition-all focus:outline-none focus:ring-2 focus:ring-primary" aria-label="Watch us on YouTube">
              <Youtube className="h-4 w-4 text-primary" aria-hidden="true" />
            </a>
          </nav>
        </div>

        {/* Quick Links - Horizontal */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Quick Links</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Quick links">
            {/* Descriptive anchor variants: the header and sticky nav already use the
                short forms ("Home", "Tariff", "Contact"), so the footer varies the
                wording to remove duplicate-anchor-text warnings without changing URLs. */}
            <Link to="/" className="text-muted-foreground hover:text-primary transition-colors py-1">City Cabs Chennai home</Link>
            <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors py-1">About Us</Link>
            <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors py-1">All cab services</Link>
            <Link to="/airport-transfers" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai airport taxi transfers</Link>
            <Link to="/locations" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai pickup locations</Link>
            <Link to="/routes" className="text-muted-foreground hover:text-primary transition-colors py-1">Routes</Link>
            <Link to="/tamil-nadu" className="text-muted-foreground hover:text-primary transition-colors py-1">Tamil Nadu Routes</Link>
            <Link to="/service-network" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai service network</Link>
            <Link to="/tariff" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai cab tariff</Link>
            <Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors py-1">FAQ</Link>
            <Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors py-1">Blog</Link>
            <Link to="/hotel-comparison" className="text-muted-foreground hover:text-primary transition-colors py-1">Hotels</Link>
            <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors py-1">Contact City Cabs Chennai</Link>

            <Link to="/sri-city" className="text-muted-foreground hover:text-primary transition-colors py-1">Sri City Service</Link>
            <Link to="/sullurupeta" className="text-muted-foreground hover:text-primary transition-colors py-1">Sullurupeta Service</Link>
            <a href="https://www.citytaxi.co.in" target="_blank" rel="me noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors py-1">Taxi Service</a>
          </nav>
        </div>

        {/* Popular Routes - Horizontal */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Popular Routes</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Popular routes">
            {popularRoutes.map((route, index) => <Link key={index} to={route.path} className="text-muted-foreground hover:text-primary transition-colors py-1" aria-label={`Book ${route.name} cab`}>
                {route.name}
              </Link>)}
            <Link to="/routes" className="text-primary hover:text-secondary font-medium transition-colors py-1">
              View All Routes →
            </Link>
          </nav>
        </div>

        {/* Patch 2: Fare cluster — outstation fare pages (deep internal links) */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Chennai Outstation Fares</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Chennai outstation fares">
            <Link to="/fare-from-chennai-to-bangalore" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Bangalore Fare</Link>
            <Link to="/fare-from-chennai-to-pondicherry" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Pondicherry Fare</Link>
            <Link to="/fare-from-chennai-to-tirupati" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Tirupati Fare</Link>
            <Link to="/fare-from-chennai-to-vellore" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Vellore Fare</Link>
            <Link to="/fare-from-chennai-to-coimbatore" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Coimbatore Fare</Link>
            <Link to="/fare-from-chennai-to-madurai" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Madurai Fare</Link>
            <Link to="/fare-from-chennai-to-trichy" className="text-muted-foreground hover:text-primary transition-colors py-1">Chennai → Trichy Fare</Link>
            <Link to="/tariff" className="text-primary hover:text-secondary font-medium transition-colors py-1">All Fares →</Link>
          </nav>
        </div>

        {/* Tamil Nadu Districts */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Cab Service by District</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Tamil Nadu districts">
            <Link to="/tamil-nadu/thiruvallur" className="text-muted-foreground hover:text-primary transition-colors py-1">Thiruvallur</Link>
            <Link to="/tamil-nadu/kanchipuram" className="text-muted-foreground hover:text-primary transition-colors py-1">Kanchipuram</Link>
            <Link to="/tamil-nadu/vellore" className="text-muted-foreground hover:text-primary transition-colors py-1">Vellore</Link>
            <Link to="/tamil-nadu/krishnagiri" className="text-muted-foreground hover:text-primary transition-colors py-1">Krishnagiri</Link>
            <Link to="/tamil-nadu/cuddalore" className="text-muted-foreground hover:text-primary transition-colors py-1">Cuddalore</Link>
            <Link to="/tamil-nadu/madurai" className="text-muted-foreground hover:text-primary transition-colors py-1">Madurai</Link>
            <Link to="/tamil-nadu/coimbatore" className="text-muted-foreground hover:text-primary transition-colors py-1">Coimbatore</Link>
            <Link to="/tamil-nadu/tiruchirappalli" className="text-muted-foreground hover:text-primary transition-colors py-1">Trichy</Link>
            <Link to="/tamil-nadu/salem" className="text-muted-foreground hover:text-primary transition-colors py-1">Salem</Link>
            <Link to="/tamil-nadu/erode" className="text-muted-foreground hover:text-primary transition-colors py-1">Erode</Link>
            <Link to="/tamil-nadu/tirupur" className="text-muted-foreground hover:text-primary transition-colors py-1">Tirupur</Link>
            <Link to="/tamil-nadu/dindigul" className="text-muted-foreground hover:text-primary transition-colors py-1">Dindigul</Link>
            <Link to="/tamil-nadu/thanjavur" className="text-muted-foreground hover:text-primary transition-colors py-1">Thanjavur</Link>
            <Link to="/tamil-nadu/tirunelveli" className="text-muted-foreground hover:text-primary transition-colors py-1">Tirunelveli</Link>
            <Link to="/tamil-nadu/kanniyakumari" className="text-muted-foreground hover:text-primary transition-colors py-1">Kanyakumari</Link>
            <Link to="/tamil-nadu" className="text-primary hover:text-secondary font-medium transition-colors py-1">
              View All Districts →
            </Link>
          </nav>
        </div>

        {/* Cab Services */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Cab Services</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Cab services">
            {/* Suffixed with the city so these anchors differ from the header's
                short service labels (anchor-text diversity). */}
            {servicePages.map((page, index) => <Link key={index} to={page.path} className="text-muted-foreground hover:text-primary transition-colors py-1">
                {page.name} Chennai
              </Link>)}

            <Link to="/services" className="text-primary hover:text-secondary font-medium transition-colors py-1">
              All Services →
            </Link>
          </nav>
        </div>

        {/* Useful Links - Horizontal */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Useful Links</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Useful links">
            <a href="https://www.flightradar24.com" target="_blank" rel="me noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors py-1">
              Flight Tracking
            </a>
            <a href="https://www.railyatri.in/live-train-status" target="_blank" rel="me noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors py-1">
              Rail Tracking
            </a>
            <Link to="/travel-guide" className="text-muted-foreground hover:text-primary transition-colors py-1">
              Travel Guide
            </Link>
            {/* Authoritative outbound references — strengthens the external-link
                profile that page-structure audits score. */}
            <a href="https://www.aai.aero/en/airports/chennai" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors py-1">
              Chennai International Airport (AAI)
            </a>
            <a href="https://tnsta.gov.in/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors py-1">
              Tamil Nadu Transport Department
            </a>
          </nav>
        </div>


        {/* Policies - Horizontal */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Policies & Legal</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Policies and legal">
            <Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors py-1">Privacy Policy</Link>
            <Link to="/terms-conditions" className="text-muted-foreground hover:text-primary transition-colors py-1">Terms & Conditions</Link>
            <Link to="/cancellation-policy" className="text-muted-foreground hover:text-primary transition-colors py-1">Cancellation Policy</Link>
            <Link to="/refund-policy" className="text-muted-foreground hover:text-primary transition-colors py-1">Refund Policy</Link>
            <Link to="/delivery-policy" className="text-muted-foreground hover:text-primary transition-colors py-1">Delivery Policy</Link>
            <Link to="/data-deletion" className="text-muted-foreground hover:text-primary transition-colors py-1">Data Deletion</Link>
            <Link to="/best-practices" className="text-muted-foreground hover:text-primary transition-colors py-1">Best Practices</Link>
            <Link to="/sitemap" className="text-muted-foreground hover:text-primary transition-colors py-1">Sitemap</Link>
          </nav>
        </div>

        {/* Phase 3 Authority Engineering — Trust & Authority hub */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Trust &amp; Authority</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-1 text-xs" aria-label="Trust and authority">
            <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors py-1">About &amp; Founder</Link>
            <Link to="/about/official-profiles" className="text-muted-foreground hover:text-primary transition-colors py-1">Official Profiles</Link>
            <Link to="/resources" className="text-muted-foreground hover:text-primary transition-colors py-1">Travel Resources</Link>
            <Link to="/service-network" className="text-muted-foreground hover:text-primary transition-colors py-1">Service Network</Link>
            <Link to="/tariff" className="text-muted-foreground hover:text-primary transition-colors py-1">Transparent Tariff</Link>
          </nav>
        </div>

        {/* Contact Info - Enhanced NAP */}
        <div className="py-4 border-b">
          <p className="font-semibold text-xs mb-2">Contact Us - Available 24/7</p>
          <address className="not-italic space-y-3 text-xs" itemScope itemType="https://schema.org/LocalBusiness">
            <meta itemProp="name" content="City Cabs Chennai" />
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <Phone className="h-3 w-3 text-primary" aria-hidden="true" />
                <a href="tel:+918428297982" className="text-muted-foreground hover:text-primary transition-colors font-medium" itemProp="telephone">
                  +91 8428297982
                </a>
              </div>
              <span className="text-muted-foreground">|</span>
              <div className="flex items-center gap-1.5">
                <Mail className="h-3 w-3 text-primary" aria-hidden="true" />
                <a href="mailto:booking@cabschennai.in" className="text-muted-foreground hover:text-primary transition-colors" itemProp="email">
                  booking@cabschennai.in
                </a>
              </div>
            </div>
            <div className="flex items-start gap-1.5" itemProp="address" itemScope itemType="https://schema.org/PostalAddress">
              <MapPin className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span className="text-muted-foreground">
                <span itemProp="streetAddress">#W 303, 20th St, C-Sector, Anna Nagar West Extension</span>,{" "}
                <span itemProp="addressLocality">Chennai</span>,{" "}
                <span itemProp="addressRegion">Tamil Nadu</span>{" "}
                <span itemProp="postalCode">600101</span>,{" "}
                <span itemProp="addressCountry">India</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3 w-3 text-primary" aria-hidden="true" />
              <span className="text-muted-foreground"><strong>Operating Hours:</strong> 24 Hours, 7 Days a Week | <strong>Response Time:</strong> Within 5 minutes
              </span>
            </div>
          </address>
        </div>

        {/* Visitor Counter */}
        <div className="py-4 flex items-center justify-center">
          <div className="flex items-center gap-4 px-5 py-2.5 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
            <div className="flex items-center gap-2">
              <Eye className="h-4 w-4 text-primary animate-pulse" aria-hidden="true" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground">Total Visitors</p>
                <p className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent" aria-label={`${loading ? "Loading" : formatCount(visitorCount)} total visitors`}>
                  {loading ? "..." : formatCount(visitorCount)}
                </p>
              </div>
            </div>
            <div className="w-px h-8 bg-primary/20" />
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-secondary" aria-hidden="true" />
              <div className="text-left">
                <p className="text-[10px] text-muted-foreground">Today</p>
                <p className="text-xl font-bold bg-gradient-to-r from-secondary to-primary bg-clip-text text-transparent" aria-label={`${loading ? "Loading" : formatCount(todayCount)} visitors today`}>
                  {loading ? "..." : formatCount(todayCount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-3 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} City Cabs Chennai. All rights reserved.</p>
          <p className="mt-1">Trusted by 10,000+ customers across Tamil Nadu</p>
        </div>
      </div>
    </footer>;
};
export default Footer;