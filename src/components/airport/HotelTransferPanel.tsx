import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeftRight, Hotel, Map, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { HotelSearchAutocomplete } from "@/components/HotelSearchAutocomplete";
import { trackFunnel } from "@/lib/funnelTelemetry";
import {
  CHENNAI_HOTELS, arrivalTransferHref, departureTransferHref,
  googleMapsHref, appleMapsHref,
} from "@/data/chennaiHotels";

/**
 * Hotel transfer picker for /airport-transfers. Hands off to the existing
 * homepage booking funnel via prefill params — no fares are computed here.
 */
export const HotelTransferPanel = () => {
  const [direction, setDirection] = useState<"arrival" | "departure">("arrival");
  const [dest, setDest] = useState<{ name: string; area?: string } | null>(null);
  const [freeText, setFreeText] = useState("");

  const pick = (name: string, area?: string, source = "curated") => {
    setDest({ name, area });
    trackFunnel("cta_clicked" as never, { source_page: "/airport-transfers", cta_type: `hotel_selected_${source}` } as never);
  };

  const target = dest ?? (freeText.trim() ? { name: freeText.trim().slice(0, 200) } : null);
  const href = target
    ? (direction === "arrival" ? arrivalTransferHref : departureTransferHref)(target.name, target.area)
    : "";

  return (
    <section id="hotel-transfers" className="py-10" aria-labelledby="hotel-transfers-heading">
      <div className="container mx-auto px-4 max-w-5xl">
        <h2 id="hotel-transfers-heading" className="text-2xl md:text-3xl font-bold mb-2">
          Popular Hotel Transfers from Chennai MAA Airport
        </h2>
        <p className="text-muted-foreground mb-5">
          Choose your hotel and we open the booking form with the airport and hotel filled in. Your fare is
          calculated from the actual road route for your direction before you confirm. Hotels listed are
          popular destinations, not partners of City Cabs.
        </p>

        <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 mb-6">
          {CHENNAI_HOTELS.map((h) => (
            <li key={h.id}>
              <button
                type="button"
                onClick={() => pick(h.name, h.area)}
                aria-pressed={dest?.name === h.name}
                className={`w-full min-h-12 text-left rounded-lg border px-3 py-2 transition-colors ${dest?.name === h.name ? "border-primary bg-primary/10" : "border-border hover:bg-muted"}`}
              >
                <span className="font-semibold block">{h.name}</span>
                <span className="text-xs text-muted-foreground">{h.area}, Chennai</span>
              </button>
            </li>
          ))}
        </ul>

        <Card>
          <CardContent className="p-5 space-y-4">
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="text-sm font-medium mb-1 block">Search another hotel</label>
                <HotelSearchAutocomplete onSelect={(h) => pick(h.name, h.address?.split(",")[1]?.trim(), "search")} />
              </div>
              <div>
                <label htmlFor="hotel-free-text" className="text-sm font-medium mb-1 block">Or type a hotel name / address</label>
                <Input id="hotel-free-text" value={freeText} maxLength={200}
                  onChange={(e) => { setFreeText(e.target.value); setDest(null); }}
                  placeholder="e.g. hotel name, street, area" />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" variant={direction === "arrival" ? "default" : "outline"} onClick={() => setDirection("arrival")}>
                Airport → Hotel
              </Button>
              <Button type="button" variant={direction === "departure" ? "default" : "outline"} onClick={() => setDirection("departure")}>
                <ArrowLeftRight className="h-4 w-4 mr-1" /> Hotel → Airport
              </Button>
            </div>

            {target ? (
              <div className="rounded-lg bg-muted/50 p-4 space-y-3">
                <p className="text-sm">
                  <Hotel className="inline h-4 w-4 mr-1" />
                  {direction === "arrival"
                    ? <>Pickup: <strong>Chennai Airport (MAA)</strong> → Drop: <strong>{target.name}</strong></>
                    : <>Pickup: <strong>{target.name}</strong> → Drop: <strong>Chennai Airport (MAA)</strong></>}
                </p>
                <p className="text-xs text-muted-foreground">
                  {direction === "arrival"
                    ? "Add your flight number and terminal in the booking remarks so we can monitor your arrival."
                    : "Add your departure flight and time in the booking remarks; choose a pickup time that leaves enough time for check-in."}
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button asChild size="lg">
                    <Link to={href} onClick={() => trackFunnel("cta_clicked" as never, { source_page: "/airport-transfers", cta_type: `hotel_transfer_${direction}` } as never)}>
                      Get fare & book
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={googleMapsHref(target.name, target.area)} target="_blank" rel="noopener noreferrer">
                      <Map className="h-4 w-4 mr-1" /> Google Maps
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <a href={appleMapsHref(target.name, target.area)} target="_blank" rel="noopener noreferrer">
                      <Navigation className="h-4 w-4 mr-1" /> Apple Maps
                    </a>
                  </Button>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Pick or type a hotel to continue.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HotelTransferPanel;
