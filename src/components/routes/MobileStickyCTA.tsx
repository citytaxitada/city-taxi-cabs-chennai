import { Phone, MessageCircle, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { trackEvent } from "@/lib/funnelTelemetry";

interface MobileStickyCTAProps {
  onBook: () => void;
  whatsappMessage?: string;
  routeId?: string;
}

/**
 * Mobile-only sticky bottom CTA bar (Call · WhatsApp · Book).
 * Removes friction on the most common path-to-conversion for the drop taxi service.
 */
const MobileStickyCTA = ({ onBook, whatsappMessage, routeId }: MobileStickyCTAProps) => {
  const track = (cta_type: string) =>
    trackEvent("funnel_cta_clicked", {
      source_page: typeof window !== "undefined" ? window.location.pathname : undefined,
      cta_type,
      route_id: routeId,
      device: "mobile",
    });
  const waUrl = `https://wa.me/918428297982${
    whatsappMessage ? `?text=${encodeURIComponent(whatsappMessage)}` : ""
  }`;

  return (
    <div
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-lg"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      role="region"
      aria-label="Quick booking actions"
    >
      <div className="grid grid-cols-3 gap-2 p-2">
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-12 flex flex-col gap-0.5 text-xs"
        >
          <a href="tel:+918428297982" onClick={() => track("mobile_sticky_call")} aria-label="Call City Cabs Chennai">
            <Phone className="h-4 w-4" />
            <span>Call</span>
          </a>
        </Button>
        <Button
          asChild
          variant="outline"
          size="sm"
          className="h-12 flex flex-col gap-0.5 text-xs"
        >
          <a
            href={waUrl}
            onClick={() => track("mobile_sticky_whatsapp")}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </Button>
        <Button
          size="sm"
          onClick={() => {
            if (!routeId) track("mobile_sticky_book");
            onBook();
          }}
          className="h-12 flex flex-col gap-0.5 text-xs"
        >
          <Car className="h-4 w-4" />
          <span>Book Now</span>
        </Button>
      </div>
    </div>
  );
};

export default MobileStickyCTA;
