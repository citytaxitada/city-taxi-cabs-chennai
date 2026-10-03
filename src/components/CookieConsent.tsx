import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X } from "lucide-react";
import { applyAnalyticsDenial } from "@/lib/funnelTelemetry";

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
    try {
      (window as unknown as { __ccLoadAnalytics?: () => void }).__ccLoadAnalytics?.();
    } catch { /* ignore */ }
  };

  const handleDeny = () => {
    localStorage.setItem("cookieConsent", "denied");
    applyAnalyticsDenial();
    setShowConsent(false);
  };

  if (!showConsent) return null;

  return (
    <div
      className="fixed bottom-4 left-4 max-w-sm z-40 p-4 shadow-2xl border-2 animate-slide-up bg-background rounded-lg"
      style={{ maxWidth: '340px' }}
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
    >
      <div className="flex items-start gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDeny}
          className="h-12 w-12 p-0 min-h-[48px] min-w-[48px] flex-shrink-0 focus:ring-2 focus:ring-primary focus:ring-offset-2"
          aria-label="Close cookie consent dialog"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </Button>
        <div className="flex-1">
          <p id="cookie-consent-title" className="font-semibold text-sm mb-2">
            <span aria-hidden="true">🍪</span> Cookie Consent
          </p>

          <p id="cookie-consent-description" className="text-xs text-muted-foreground mb-4">
            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={handleAccept} 
              size="sm" 
              className="text-xs min-h-[48px] min-w-[48px] px-4 focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Accept cookies"
            >
              Accept
            </Button>
            <Button 
              onClick={handleDeny} 
              variant="outline" 
              size="sm" 
              className="text-xs min-h-[48px] min-w-[48px] px-4 focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Deny cookies"
            >
              Deny
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
