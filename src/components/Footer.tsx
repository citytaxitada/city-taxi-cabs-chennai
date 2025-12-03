import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Youtube, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVisitorCounter } from "@/hooks/useVisitorCounter";
import { Link } from "react-router-dom";

const Footer = () => {
  const { visitorCount, loading, formatCount } = useVisitorCounter();
  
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
    <footer className="bg-card border-t">
      {/* Book Now CTA */}
      <div className="container px-4 py-8 text-center border-b">
        <h3 className="text-xl font-bold mb-4">Ready to Book Your Cab?</h3>
        <Button 
          onClick={scrollToBooking}
          size="lg"
          className="bg-gradient-to-r from-primary to-secondary hover:opacity-90"
        >
          Book Now
        </Button>
      </div>

      <div className="container px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-3">
              <span className="text-primary">City Cabs</span>{" "}
              <span className="text-secondary">Outstation</span>
            </h3>
            <p className="text-xs text-muted-foreground mb-2 text-justify">
              Chennai's most trusted outstation cab service provider. Safe, comfortable, and affordable rides across Tamil Nadu.
            </p>
            <div className="flex gap-2">
              <a href="https://www.facebook.com/www.citytaxi.co.in/" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Follow us on Facebook">
                <Facebook className="h-4 w-4 text-primary" />
              </a>
              <a href="https://x.com/AirportTaxi_Cab?mx=2" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Follow us on Twitter">
                <Twitter className="h-4 w-4 text-primary" />
              </a>
              <a href="https://www.instagram.com/city_taxi_chennai/" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Follow us on Instagram">
                <Instagram className="h-4 w-4 text-primary" />
              </a>
              <a href="https://www.linkedin.com/in/city-taxi-461053227/?originalSubdomain=in" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Follow us on LinkedIn">
                <Linkedin className="h-4 w-4 text-primary" />
              </a>
              <a href="https://www.youtube.com/watch?v=KdbiEkFErcQ" target="_blank" rel="noopener noreferrer" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Watch us on YouTube">
                <Youtube className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-2 text-xs">Quick Links</h4>
            <ul className="space-y-1 text-xs">
              <li><Link to="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link to="/tariff" className="text-muted-foreground hover:text-primary transition-colors">Tariff</Link></li>
              <li><Link to="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
              <li>
                <button 
                  onClick={scrollToBooking} 
                  className="text-muted-foreground hover:text-primary transition-colors text-left"
                >
                  Services
                </button>
              </li>
              <li><Link to="/sri-city" className="text-muted-foreground hover:text-primary transition-colors">Sri City Service</Link></li>
              <li><a href="https://www.citytaxi.co.in" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">Taxi Service</a></li>
            </ul>
          </div>

          {/* Popular Routes - Split into 2 columns for mobile */}
          <div className="md:col-span-2 lg:col-span-1">
            <h4 className="font-semibold mb-2 text-xs">Popular Routes</h4>
            <div className="grid grid-cols-2 gap-x-4">
              <ul className="space-y-1 text-xs">
                {popularRoutes.slice(0, 5).map((route, index) => (
                  <li key={index}>
                    <button onClick={scrollToBooking} className="text-muted-foreground hover:text-primary transition-colors text-left">
                      {route}
                    </button>
                  </li>
                ))}
              </ul>
              <ul className="space-y-1 text-xs">
                {popularRoutes.slice(5).map((route, index) => (
                  <li key={index + 5}>
                    <button onClick={scrollToBooking} className="text-muted-foreground hover:text-primary transition-colors text-left">
                      {route}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-2 text-xs">Contact Us</h4>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-start gap-1.5">
                <Phone className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+918428297982" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 8428297982
                </a>
              </li>
              <li className="flex items-start gap-1.5">
                <Mail className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:booking@cabschennai.in" className="text-muted-foreground hover:text-primary transition-colors break-all">
                  booking@cabschennai.in
                </a>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  #W 303, 20th St, C-Sector,<br />
                  Anna Nagar West Extension,<br />
                  Chennai, Tamil Nadu 600101, India
                </span>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="font-semibold mb-2 text-xs">Useful Links</h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
              <li>
                <a href="https://www.flightradar24.com" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  Flight Tracking
                </a>
              </li>
              <li>
                <a href="https://www.railyatri.in/live-train-status" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  Rail Tracking
                </a>
              </li>
            </ul>
          </div>

          {/* Policies */}
          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="font-semibold mb-2 text-xs">Policies & Guidelines</h4>
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-xs">
              <li>
                <Link to="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/cancellation-policy" className="text-muted-foreground hover:text-primary transition-colors">
                  Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="text-muted-foreground hover:text-primary transition-colors">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link to="/delivery-policy" className="text-muted-foreground hover:text-primary transition-colors">
                  Delivery Policy
                </Link>
              </li>
              <li>
                <Link to="/terms-conditions" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/best-practices" className="text-muted-foreground hover:text-primary transition-colors">
                  Best Practices
                </Link>
              </li>
              <li>
                <Link to="/data-deletion" className="text-muted-foreground hover:text-primary transition-colors">
                  Data Deletion
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Visitor Counter */}
        <div className="mt-6 pt-6 border-t">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg border border-primary/20">
              <Eye className="h-5 w-5 text-primary animate-pulse" />
              <div className="text-left">
                <p className="text-xs text-muted-foreground">Total Visitors</p>
                <p className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {loading ? "..." : formatCount(visitorCount)}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t mt-4 pt-4 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} City Cabs Chennai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
