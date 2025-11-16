import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const Footer = () => {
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

  return (
    <footer className="bg-card border-t">
      <div className="container px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-bold mb-3">
              <span className="text-primary">City Cabs</span>{" "}
              <span className="text-secondary">Outstation</span>
            </h3>
            <p className="text-xs text-muted-foreground mb-2">
              Chennai's most trusted outstation cab service provider. Safe, comfortable, and affordable rides across Tamil Nadu.
            </p>
            <div className="flex gap-2">
              <a href="#" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Facebook">
                <Facebook className="h-3 w-3 text-primary" />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Twitter">
                <Twitter className="h-3 w-3 text-primary" />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Instagram">
                <Instagram className="h-3 w-3 text-primary" />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="LinkedIn">
                <Linkedin className="h-3 w-3 text-primary" />
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="TripAdvisor">
                <svg className="h-3 w-3 text-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 4.075-1.6L12 19.705l1.922-2.09a5.972 5.972 0 0 0 4.072 1.6 6 6 0 0 0 4.039-10.429L24 6.647h-4.361a15.97 15.97 0 0 0-7.633-2.352zm-6.002 7.91a4.174 4.174 0 1 1 8.347.002 4.174 4.174 0 0 1-8.347-.001zm12 0a4.174 4.174 0 1 1 8.347.002 4.174 4.174 0 0 1-8.347-.001z"/>
                </svg>
              </a>
              <a href="#" className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors" aria-label="Pinterest">
                <svg className="h-3 w-3 text-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 0a12 12 0 0 0-4.37 23.17c-.05-.46-.1-1.15.02-1.64.1-.44.67-2.84.67-2.84s-.17-.34-.17-.84c0-.79.46-1.38 1.03-1.38.49 0 .72.37.72.8 0 .49-.31 1.22-.47 1.9-.13.56.28 1.01.83 1.01 1 0 1.76-1.05 1.76-2.56 0-1.34-.96-2.28-2.34-2.28-1.59 0-2.53 1.19-2.53 2.43 0 .48.19.99.42 1.27.05.05.05.1.04.16-.04.18-.15.61-.17.7-.02.11-.09.14-.2.08-.7-.33-1.15-1.36-1.15-2.18 0-1.77 1.29-3.39 3.71-3.39 1.95 0 3.47 1.39 3.47 3.24 0 1.93-1.22 3.49-2.91 3.49-.57 0-1.1-.29-1.29-.64 0 0-.28 1.07-.35 1.33-.13.49-.48 1.11-.71 1.49A12 12 0 1 0 12 0z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-2 text-xs">Quick Links</h4>
            <ul className="space-y-1 text-xs">
              <li><a href="#home" className="text-muted-foreground hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a></li>
              <li><a href="#tariff" className="text-muted-foreground hover:text-primary transition-colors">Tariff</a></li>
              <li><a href="#blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
              <li><a href="https://www.citytaxi.co.in" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">City Taxi</a></li>
            </ul>
          </div>

          {/* Popular Routes */}
          <div>
            <h4 className="font-semibold mb-2 text-xs">Popular Routes</h4>
            <ul className="space-y-1 text-xs">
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
            <h4 className="font-semibold mb-2 text-xs">Contact Us</h4>
            <ul className="space-y-1.5 text-xs">
              <li className="flex items-start gap-1.5">
                <Phone className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+918428297982" className="text-muted-foreground hover:text-primary transition-colors">
                  +91 84282 97982
                </a>
              </li>
              <li className="flex items-start gap-1.5">
                <Mail className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <a href="mailto:support@citytaxi.co.in" className="text-muted-foreground hover:text-primary transition-colors break-all">
                  support@citytaxi.co.in
                </a>
              </li>
              <li className="flex items-start gap-1.5">
                <MapPin className="h-3 w-3 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">
                  Chennai, Tamil Nadu<br />Pin: 600001-600200
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t mt-4 pt-4 text-center text-xs text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} City Cabs Outstation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
