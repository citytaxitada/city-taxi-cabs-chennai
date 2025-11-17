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
    <Card className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:max-w-md z-[100] p-4 shadow-2xl border-2 animate-slide-up">
      <div className="flex items-start gap-3">
        <div className="flex-1">
          <h3 className="font-semibold text-sm mb-2">🍪 Cookie Consent</h3>
          <p className="text-xs text-muted-foreground mb-4">
            We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. By clicking "Accept", you consent to our use of cookies.
          </p>
          <div className="flex gap-2">
            <Button onClick={handleAccept} size="sm" className="text-xs">
              Accept
            </Button>
            <Button onClick={handleDeny} variant="outline" size="sm" className="text-xs">
              Deny
            </Button>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDeny}
          className="h-6 w-6 p-0"
          aria-label="Close cookie consent"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};

export default CookieConsent;
