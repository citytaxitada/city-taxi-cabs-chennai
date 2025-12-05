import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react";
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

  // Initialize Google Translate
  const initGoogleTranslate = () => {
    // Create Google Translate element if it doesn't exist
    if (!document.getElementById('google_translate_element')) {
      const translateDiv = document.createElement('div');
      translateDiv.id = 'google_translate_element';
      translateDiv.style.position = 'fixed';
      translateDiv.style.top = '70px';
      translateDiv.style.right = '16px';
      translateDiv.style.zIndex = '9999';
      translateDiv.style.background = 'white';
      translateDiv.style.borderRadius = '8px';
      translateDiv.style.boxShadow = '0 4px 20px rgba(0,0,0,0.15)';
      translateDiv.style.padding = '8px';
      document.body.appendChild(translateDiv);

      // Load Google Translate script
      const script = document.createElement('script');
      script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);

      // Initialize Google Translate
      (window as any).googleTranslateElementInit = () => {
        new (window as any).google.translate.TranslateElement(
          { pageLanguage: 'en', layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE },
          'google_translate_element'
        );
      };
    } else {
      // Toggle visibility
      const translateEl = document.getElementById('google_translate_element');
      if (translateEl) {
        translateEl.style.display = translateEl.style.display === 'none' ? 'block' : 'none';
      }
    }
  };

  return (
    <>
      {/* Google Translate Button */}
      <button
        onClick={initGoogleTranslate}
        className="fixed bottom-72 right-4 md:right-6 z-40 group"
        aria-label="Translate page"
      >
        <div className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all border-2 border-transparent hover:border-primary/30" style={{ borderImage: 'linear-gradient(135deg, #4285F4, #EA4335) 1' }}>
          {/* Google Translate Icon */}
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04z" fill="#4285F4"/>
            <path d="M18.5 10h-2l-4.5 12h2l1.12-3h4.75l1.13 3h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" fill="#EA4335"/>
          </svg>
        </div>
      </button>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/918428297982?text=Hi%2C%20I%20need%20a%20cab%20booking"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-24 right-4 md:right-6 z-40 group"
        aria-label="Contact us on WhatsApp"
      >
        <div className="w-12 h-12 rounded-full bg-[#25D366]/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all hover:bg-[#25D366]">
          <svg viewBox="0 0 24 24" className="h-5 w-5 text-white fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
        </div>
      </a>

      {/* Call Button - positioned below voice assistant */}
      <a
        href="tel:+918428297982"
        className="fixed bottom-40 right-4 md:right-6 z-40 group"
        aria-label="Call us now"
      >
        <div className="w-12 h-12 rounded-full bg-secondary/90 backdrop-blur-sm flex items-center justify-center shadow-lg hover:scale-110 transition-all animate-pulse hover:bg-secondary">
          <Phone className="h-5 w-5 text-white" />
        </div>
      </a>

      {/* Back to Top Button */}
      {showBackToTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-14 h-14 rounded-full bg-transparent border-2 border-secondary shadow-lg hover:scale-110 hover:bg-secondary/10 transition-all animate-fade-in p-0"
          variant="ghost"
        >
          <ArrowUp className="h-6 w-6 text-secondary" />
        </Button>
      )}
    </>
  );
};

export default FloatingButtons;
