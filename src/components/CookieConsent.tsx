import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";

const CookieConsent = () => {
  const [showConsent, setShowConsent] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookieConsent");
    if (!consent) {
      setShowConsent(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "accepted");
    setShowConsent(false);
  };

  const handleDeny = () => {
    localStorage.setItem("cookieConsent", "denied");
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <aside 
      className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-[100] p-4 shadow-2xl border-2 animate-slide-up bg-background rounded-lg"
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h2 id="cookie-consent-title" className="font-semibold text-sm mb-2">
            <span aria-hidden="true">🍪</span> Cookie Consent
          </h2>
          <p id="cookie-consent-description" className="text-xs text-muted-foreground mb-4">
            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={handleAccept} 
              size="sm" 
              className="text-xs min-h-[44px] min-w-[44px] px-4 focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Accept cookies"
            >
              Accept
            </Button>
            <Button 
              onClick={handleDeny} 
              variant="outline" 
              size="sm" 
              className="text-xs min-h-[44px] min-w-[44px] px-4 focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Deny cookies"
            >
              Deny
            </Button>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDeny}
          className="h-10 w-10 p-0 min-h-[44px] min-w-[44px] focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label="Close cookie consent dialog"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>
    </aside>
  );
};

export default CookieConsent;
