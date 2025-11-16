import { Phone, Mail, MapPin, Facebook, Twitter, Instagram } from "lucide-react";

const Footer = () => {
  const popularRoutes = [
    "Chennai to Pondicherry",
    "Chennai to Tirupati",
    "Chennai to Nellore",
    "Chennai to Bangalore",
    "Chennai to Gummidipoondi",
    "Chennai to Sullurupeta",
    "Chennai to Sri City"
  ];

  return (
    <footer className="bg-card border-t">
      <div className="container px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-primary">City Cabs</span>{" "}
              <span className="text-secondary">Outstation</span>
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Chennai's most trusted outstation cab service provider. Safe, comfortable, and affordable rides across Tamil Nadu.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Facebook className="h-4 w-4 text-primary" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Twitter className="h-4 w-4 text-primary" />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors">
                <Instagram className="h-4 w-4 text-primary" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a></li>
              <li><a href="#tariff" className="text-muted-foreground hover:text-primary transition-colors">Tariff</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="https://citytaxi.co.in" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">City Taxi</a></li>
            </ul>
          </div>

          {/* Popular Routes */}
          <div>
            <h4 className="font-semibold mb-4">Popular Routes</h4>
            <ul className="space-y-2 text-sm">
              {popularRoutes.map((route, index) => (
                <li key={index}>
                  <a href={`#route-${index}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {route}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+918428297982" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 84282 97982
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:info@citycabsoutstation.com" className="text-muted-foreground hover:text-primary transition-colors">
                  info@citycabsoutstation.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Chennai, Tamil Nadu<br />Pin: 600001-600200
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} City Cabs Outstation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
