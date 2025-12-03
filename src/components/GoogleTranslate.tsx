import { useEffect, useState } from "react";
import { Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

declare global {
  interface Window {
    google: any;
    googleTranslateElementInit: () => void;
  }
}

const GoogleTranslate = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Only load once
    if (window.google?.translate) {
      setIsLoaded(true);
      return;
    }

    // Define callback
    window.googleTranslateElementInit = () => {
      if (window.google?.translate && document.getElementById('google_translate_element')) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,ta,te,kn,ml,bn,mr,gu,pa',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element'
        );
        setIsLoaded(true);
      }
    };

    // Load script
    const script = document.createElement('script');
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      const existingScript = document.querySelector('script[src*="translate.google.com"]');
      if (existingScript) existingScript.remove();
    };
  }, []);

  const selectLanguage = (langCode: string) => {
    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
    if (select) {
      select.value = langCode;
      select.dispatchEvent(new Event('change'));
    }
  };

  return (
    <div className="fixed bottom-[270px] right-4 z-40">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            size="icon"
            className="h-10 w-10 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 shadow-lg"
            aria-label="Translate page"
          >
            <Globe className="h-4 w-4 text-foreground" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-48 p-3" side="left" align="end">
          <div className="space-y-2">
            <p className="text-xs font-medium flex items-center gap-1">
              <Globe className="h-3 w-3" /> Translate
            </p>
            
            <div id="google_translate_element" className="translate-widget min-h-[30px]" />
            
            <div className="grid grid-cols-2 gap-1">
              {[
                { code: 'hi', name: 'हिंदी' },
                { code: 'ta', name: 'தமிழ்' },
                { code: 'te', name: 'తెలుగు' },
                { code: 'kn', name: 'ಕನ್ನಡ' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  className="text-xs px-2 py-1.5 bg-muted hover:bg-muted/80 rounded transition-colors"
                  onClick={() => selectLanguage(lang.code)}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
      
      <style>{`
        .goog-te-banner-frame { display: none !important; }
        body { top: 0 !important; }
        .goog-te-gadget { font-family: inherit !important; font-size: 11px !important; }
        .goog-te-gadget-simple {
          background: transparent !important;
          border: 1px solid hsl(var(--border)) !important;
          padding: 4px 6px !important;
          border-radius: 4px !important;
          line-height: 1.2 !important;
        }
        .goog-te-gadget-simple .goog-te-menu-value { color: hsl(var(--foreground)) !important; }
        .goog-te-gadget-simple .goog-te-menu-value span { color: hsl(var(--foreground)) !important; }
        .goog-te-gadget-icon { display: none !important; }
        #google_translate_element .goog-te-gadget { margin: 0 !important; }
        .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
        .translated-ltr, .translated-rtl { margin-top: 0 !important; }
        body > .skiptranslate { display: none !important; }
        .skiptranslate iframe { display: none !important; }
      `}</style>
    </div>
  );
};

export default GoogleTranslate;
