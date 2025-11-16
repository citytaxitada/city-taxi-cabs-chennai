import { useState, useEffect } from "react";
import { ArrowUp, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const FloatingButtons = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* WhatsApp Button */}
      <a
        href="https://api.whatsapp.com/send/?phone=447424366129&text&type=phone_number&app_absent=0"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-4 md:right-6 z-40 group"
      >
        <div className="w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
          <MessageCircle className="h-7 w-7 text-white" />
        </div>
      </a>

      {/* Call Button */}
      <a
        href="tel:+918428297982"
        className="fixed bottom-40 right-4 md:right-6 z-40 group"
      >
        <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center shadow-lg hover:scale-110 transition-transform animate-pulse">
          <Phone className="h-7 w-7 text-white" />
        </div>
      </a>

      {/* Back to Top Button */}
      {showBackToTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-14 h-14 rounded-full bg-background border-2 border-secondary shadow-lg hover:scale-110 transition-all animate-fade-in p-0"
          variant="outline"
        >
          <ArrowUp className="h-6 w-6 text-secondary" />
        </Button>
      )}
    </>
  );
};

export default FloatingButtons;
