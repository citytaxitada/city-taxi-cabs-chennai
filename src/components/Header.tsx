import { Menu, LogIn } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "@/assets/city-cabs-logo.webp";
import { useState } from "react";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    setIsSheetOpen(false);

    const scrollTo = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        const headerOffset = 80; // Account for sticky header height
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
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
    { name: "Routes", href: "/routes", isSection: false },
    { name: "Tariff", href: "/tariff", isSection: false },
    { name: "FAQ", href: "/faq", isSection: false },
    { name: "About", href: "/about", isSection: false },
    { name: "Hotels", href: "/hotel-comparison", isSection: false },
    { name: "Blog", href: "/blog", isSection: false },
    { name: "Contact", href: "/contact", isSection: false },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img 
            src={logo} 
            alt="City Cabs Chennai - Outstation Taxi Service Logo" 
            className="w-16 h-16 object-contain"
            width="64"
            height="64"
            fetchPriority="high"
          />
          <div className="flex flex-col justify-center">
            <div className="text-xl md:text-2xl font-bold leading-tight">
              <span className="text-primary">City Cabs Chennai</span>
            </div>
            <p className="text-[10px] sm:text-xs md:text-sm text-secondary font-medium leading-tight italic whitespace-nowrap">Urban Rides, Seamless Journeys</p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-6">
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
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-2">
          <Link to="/auth">
            <Button variant="outline" size="sm" className="hidden md:flex items-center gap-2">
              <LogIn className="h-4 w-4" />
              Admin
            </Button>
          </Link>
          
          <a 
            href="https://www.google.com/search?q=City+Cabs+Chennai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-6 h-6 rounded-full hover:bg-muted transition-colors"
            aria-label="View our Google Business Profile"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </a>

          {/* Mobile Menu */}
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Open navigation menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] bg-background/95 backdrop-blur-md border-l"
>
              <nav className="flex flex-col gap-4 mt-8">
                <Link
                  to="/auth"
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
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
