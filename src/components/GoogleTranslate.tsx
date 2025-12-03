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
  const [isLoaded, setIsLoaded] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Only load script once
    if (window.google?.translate) {
      setIsLoaded(true);
      return;
    }

    // Define the callback function
    window.googleTranslateElementInit = () => {
      if (document.getElementById('google_translate_element')) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,ta,te,kn,ml,bn,mr,gu,pa,ur,ar,fr,de,es,zh-CN,ja,ko,ru',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
      setIsLoaded(true);
    };

    // Load the Google Translate script
    const script = document.createElement('script');
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup
      const existingScript = document.querySelector('script[src*="translate.google.com"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  // Re-initialize when popover opens
  useEffect(() => {
    if (isOpen && window.google?.translate && document.getElementById('google_translate_element')) {
      const existingWidget = document.getElementById('google_translate_element');
      if (existingWidget && !existingWidget.hasChildNodes()) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'en',
            includedLanguages: 'en,hi,ta,te,kn,ml,bn,mr,gu,pa,ur,ar,fr,de,es,zh-CN,ja,ko,ru',
            layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    }
  }, [isOpen]);

  return (
    <div className="fixed top-20 right-4 z-40">
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full shadow-md bg-background/95 backdrop-blur-sm hover:bg-background"
            aria-label="Translate page"
            title="Translate this page"
          >
            <Globe className="h-4 w-4 mr-1" />
            <span className="text-xs">Translate</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72 p-4" side="bottom" align="end">
          <div className="space-y-3">
            <div className="text-sm font-medium flex items-center gap-2">
              <Globe className="h-4 w-4" />
              Translate Page
            </div>
            
            {/* Google Translate Widget Container */}
            <div 
              id="google_translate_element" 
              className="translate-widget"
            />
            
            {!isLoaded && (
              <p className="text-xs text-muted-foreground">
                Loading translator...
              </p>
            )}
            
            <p className="text-xs text-muted-foreground">
              Select your preferred language to translate the entire website.
            </p>
            
            {/* Popular Languages Quick Links */}
            <div className="flex flex-wrap gap-1">
              {[
                { code: 'hi', name: 'हिंदी' },
                { code: 'ta', name: 'தமிழ்' },
                { code: 'te', name: 'తెలుగు' },
                { code: 'kn', name: 'ಕನ್ನಡ' },
                { code: 'ml', name: 'മലയാളം' },
              ].map((lang) => (
                <button
                  key={lang.code}
                  className="text-xs px-2 py-1 bg-muted hover:bg-muted/80 rounded transition-colors"
                  onClick={() => {
                    // Trigger Google Translate for this language
                    const select = document.querySelector('.goog-te-combo') as HTMLSelectElement;
                    if (select) {
                      select.value = lang.code;
                      select.dispatchEvent(new Event('change'));
                    }
                  }}
                >
                  {lang.name}
                </button>
              ))}
            </div>
          </div>
        </PopoverContent>
      </Popover>
      
      {/* Hide Google Translate banner */}
      <style>{`
        .goog-te-banner-frame,
        .goog-te-balloon-frame,
        #goog-gt-tt,
        .goog-te-spinner-pos,
        .goog-tooltip,
        .goog-tooltip:hover {
          display: none !important;
        }
        
        body {
          top: 0 !important;
        }
        
        .goog-te-gadget {
          font-family: inherit !important;
        }
        
        .goog-te-gadget-simple {
          background-color: transparent !important;
          border: 1px solid hsl(var(--border)) !important;
          padding: 4px 8px !important;
          border-radius: 6px !important;
          font-size: 12px !important;
        }
        
        .goog-te-gadget-simple .goog-te-menu-value {
          color: hsl(var(--foreground)) !important;
        }
        
        .goog-te-gadget-simple .goog-te-menu-value span {
          color: hsl(var(--foreground)) !important;
        }
        
        .goog-te-menu-frame {
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
        }
        
        .translate-widget .goog-te-gadget {
          margin: 0 !important;
        }
        
        .skiptranslate {
          display: none !important;
        }
        
        body > .skiptranslate {
          display: none !important;
        }
        
        .translated-ltr, .translated-rtl {
          margin-top: 0 !important;
        }
      `}</style>
    </div>
  );
};

export default GoogleTranslate;
