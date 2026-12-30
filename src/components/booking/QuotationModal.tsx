import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, X, ChevronDown, ChevronUp, ArrowLeft, Users, Briefcase } from "lucide-react";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { VEHICLE_CATALOGUE, needsRoundTripSwitch, type CatalogueVehicle } from "@/data/vehicleCatalogue";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Skeleton } from "@/components/ui/skeleton";
import { calculateFare, isInterstateTrip, LOCAL_BOOKING_LIMIT_NOTICE, quotedLocalPackageNote, type FareBreakdown, isLocalQuoteOnly } from "@/lib/pricing";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { isRameswaramCorridor, RAMESWARAM_ROUTE_OPTIONS, rameswaramOption, type RameswaramOptionId } from "@/data/rameswaramFacts";
import { Label } from "@/components/ui/label";
import { InterstateNoticeBanner } from "@/components/InterstateNoticeBanner";
import { trackFunnel } from "@/lib/funnelTelemetry";
import { QuoteCallbackForm } from "@/components/booking/QuoteCallbackForm";
import { categoryForVehicleType } from "@/data/vehicleCapacity";
import { preferredVehicles } from "@/lib/bookingRecovery";
import { useMemo } from "react";

type Vehicle = CatalogueVehicle;

interface QuotationModalProps {
  open: boolean;
  onClose: () => void;
  onSelectVehicle: (vehicle: Vehicle, quotedPrice: number, breakdown?: FareBreakdown, routeOptionId?: RameswaramOptionId) => void;
  distance: number;
  duration?: number;
  serviceType: string;
  adults: number;
  rentalPackage?: string;
  days?: number;
  pickup?: unknown;
  dropoff?: unknown;
  preferredCategory?: "premium";
  initialRouteOptionId?: RameswaramOptionId;
  /** Called when the customer agrees to switch a One Way trip to Round Trip. */
  onSwitchToRoundTrip?: () => void;
}

// Boot space in liters (petrol/diesel variants, not CNG)
const BOOT_SPACE: Record<string, { liters: number; label: string }> = {
  sedan: { liters: 378, label: "378L Boot" },
  suv: { liters: 300, label: "300L Boot" },
  crysta: { liters: 300, label: "300L Boot" },
  maxi_cab: { liters: 500, label: "500L Boot" },
};


export const QuotationModal = ({
  open,
  onClose,
  onSelectVehicle,
  distance,
  duration = 0,
  serviceType,
  adults,
  rentalPackage,
  days = 1,
  pickup,
  dropoff,
  preferredCategory,
  initialRouteOptionId,
  onSwitchToRoundTrip,
}: QuotationModalProps) => {
  // Local catalogue: never depends on the database, so the step never renders empty.
  const vehicles = useMemo(() => preferredVehicles(VEHICLE_CATALOGUE, preferredCategory === "premium"), [preferredCategory]);
  const loading = false;
  const [switchFor, setSwitchFor] = useState<Vehicle | null>(null);
  const [expandedInclusions, setExpandedInclusions] = useState<string | null>(null);
  const [showBreakdown, setShowBreakdown] = useState<string | null>(null);
  const [callbackFor, setCallbackFor] = useState<string | null>(null);
  const [rameswaramRoute, setRameswaramRoute] = useState<RameswaramOptionId>(initialRouteOptionId ?? "via-pudukkottai-karaikudi");
  const rameswaramTrip = isRameswaramCorridor(pickup, dropoff) && ["outstation_oneway", "airport_transfer"].includes(serviceType.replace(/-/g, "_"));
  const selectedRoute = rameswaramOption(rameswaramRoute);
  const locLabel = (v: unknown): string => {
    const first = Array.isArray(v) ? v[0] : v;
    if (typeof first === "string") return first.slice(0, 300);
    const o = first as { value?: string; address?: string } | undefined;
    return String(o?.value ?? o?.address ?? "").slice(0, 300);
  };

  const exceedsCapacity = (vehiclePax: number) => adults > vehiclePax;

  const getPinned = (vehicleType: string) =>
    pinnedFareFor(pickup, dropoff, vehicleType, serviceType, rameswaramTrip ? rameswaramRoute : undefined, days, distance * 2);

  const getBreakdown = (vehicleType: string): FareBreakdown =>
    calculateFare({
      serviceType,
      vehicleType,
      distanceKm: distance,
      days,
      packageKey: rentalPackage,
    });

  const approvedFixedTransfer = (vehicleType: string) => {
    const pin = getPinned(vehicleType);
    return !!pin?.routeId.endsWith("_EKAM") || (pin?.routeId === "CHENNAI_PONDICHERRY" && /tempo|maxi|travell?er/i.test(vehicleType));
  };
  const interstate = isInterstateTrip(pickup, dropoff);

  // Analytics: one funnel_quote_shown per real displayed vehicle quote (fare > 0).
  useEffect(() => {
    if (!open || vehicles.length === 0) return;
    const locText = (v: unknown): string => {
      const first = Array.isArray(v) ? v[0] : v;
      if (typeof first === "string") return first.slice(0, 120);
      const o = first as { value?: string; address?: string } | undefined;
      return String(o?.value ?? o?.address ?? "").slice(0, 120);
    };
    for (const v of vehicles) {
      if (needsRoundTripSwitch(v, serviceType, approvedFixedTransfer(v.vehicle_type))) continue;
      if (isLocalQuoteOnly(v.vehicle_type, rentalPackage) && /^local[-_]cab$/.test(serviceType)) continue;
      const quoted = Math.round(getPinned(v.vehicle_type)?.total ?? getBreakdown(v.vehicle_type).total);
      if (!(quoted > 0)) continue;
      trackFunnel("quote_shown", {
        vehicle: v.vehicle_type,
        quoted_amount: quoted,
        currency: "INR",
        service_type: serviceType,
        pickup: locText(pickup),
        drop: locText(dropoff),
        page_location: window.location.href.split("?")[0],
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, vehicles, serviceType, rameswaramRoute]);


  const getVehicleInclusions = (vehicleType: string) => {
    const baseInclusions = [
      "Cab charges",
      "Fuel Charges",
      "Driver Charges",
      "Air Conditioning",
    ];

    if (vehicleType === "sedan") {
      return [...baseInclusions, "15km (Extra KM Rs. 25 for local only)"];
    } else if (vehicleType === "suv") {
      return [...baseInclusions, "20km (Extra KM Rs. 35 for local only)"];
    } else if (vehicleType === "maxi_cab") {
      return [...baseInclusions, "20km (Extra KM Rs. 35 for local only)"];
    }
    return baseInclusions;
  };

  const getVehicleExclusions = (vehicleType: string) => {
    const baseExclusions = [
      "Airport Parking",
      "Toll Plaza Fee",
      "Interstate Permits if required",
      "Rooftop Carrier",
    ];

    if (vehicleType === "sedan") {
      return [...baseExclusions, "Waiting Charges (Rs.150/hour)"];
    } else if (vehicleType === "suv") {
      return [...baseExclusions, "Waiting Charges (Rs.200/hour)"];
    }
    return baseExclusions;
  };


  const getServiceLabel = () => {
    const normalizedType = serviceType.toLowerCase().replace(/-/g, '_');
    switch (normalizedType) {
      case "airport_transfer":
        return "Airport Transfer";
      case "outstation_oneway":
        return "Outstation One Way";
      case "outstation_roundtrip":
        return `Outstation Round Trip${days > 1 ? ` (${days} days)` : ''}`;
      case "local_cab":
        return `Local Rental${rentalPackage ? ` (${rentalPackage.replace('-', ' / ')})` : ''}`;
      case "halfday":
        return "Local Half Day";
      case "fullday":
        return "Local Full Day";
      default:
        return serviceType || "Custom";
    }
  };

  const formatDuration = (mins: number) => {
    if (mins < 60) return `${Math.round(mins)} min`;
    const hours = Math.floor(mins / 60);
    const remainingMins = Math.round(mins % 60);
    return remainingMins > 0 ? `${hours}h ${remainingMins}m` : `${hours}h`;
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto p-3 sm:p-4 md:p-6">
        <DialogHeader className="pb-2">
          <div className="flex items-center gap-2 mb-2">
            <Button variant="ghost" size="sm" onClick={onClose} className="h-8 px-2">
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
          </div>
          <DialogTitle className="text-xl md:text-2xl font-bold text-center">
            Select Your Vehicle
          </DialogTitle>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 text-sm mt-2 p-3 bg-muted/50 rounded-lg">
            <div className="text-center">
              <span className="text-muted-foreground">Distance</span>
              <p className="font-bold text-primary">{(rameswaramTrip ? selectedRoute.distanceKm : distance).toFixed(1)} km</p>
            </div>
            {duration > 0 && (
              <div className="text-center">
                <span className="text-muted-foreground">Duration</span>
                <p className="font-bold">{rameswaramTrip ? `About ${selectedRoute.hours} hours` : formatDuration(duration)}</p>
              </div>
            )}
            <div className="text-center">
              <span className="text-muted-foreground">Service</span>
              <p className="font-bold">{getServiceLabel()}</p>
            </div>
          </div>
          {rameswaramTrip && (
            <div className="mt-3">
              <Label htmlFor="rameswaram-route">Rameswaram road route</Label>
              <select id="rameswaram-route" className="w-full min-h-12 rounded-md border bg-background px-3" value={rameswaramRoute} onChange={e => setRameswaramRoute(e.target.value as RameswaramOptionId)}>
                {RAMESWARAM_ROUTE_OPTIONS.map(o => <option key={o.id} value={o.id}>{o.distanceKm} km via {o.via} — about {o.hours} hours — Sedan ₹{o.sedan.toLocaleString("en-IN")} / SUV ₹{o.suv.toLocaleString("en-IN")} — all charges included</option>)}
              </select>
            </div>
          )}
          {(serviceType === "local-cab" || serviceType === "local_cab") && (
            <p className="mt-2 text-xs text-muted-foreground text-center" data-testid="local-limit-notice">{LOCAL_BOOKING_LIMIT_NOTICE}</p>
          )}
        </DialogHeader>

        {interstate && <InterstateNoticeBanner className="mt-2" pickup={pickup} drop={dropoff} />}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="p-4">
                <Skeleton className="w-full h-20 mb-3" />
                <Skeleton className="h-5 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-3" />
                <Skeleton className="h-8 w-full" />
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-4">
            {vehicles.map((vehicle) => {
              const engineBreakdown = getBreakdown(vehicle.vehicle_type);
              const pinned = getPinned(vehicle.vehicle_type);
              const breakdown: FareBreakdown = pinned
                ? {
                    ...engineBreakdown,
                    total: pinned.total,
                    baseFare: pinned.total,
                    perKm: 0,
                    driverBata: 0,
                    tollEstimate: 0,
                    billableKm: pinned.distanceKm ?? engineBreakdown.billableKm,
                    formula: pinned.routeId.endsWith("_EKAM") ? "Owner-published all-inclusive one-way Ekam transfer; gate distance confirmed at booking" : pinned.note ?? `Owner-published fixed one-way fare (${pinned.distanceKm ?? engineBreakdown.billableKm} km) — fare inclusive of all charges`,
                  }
                : engineBreakdown;
              const quotedPrice = breakdown.total;
              const isExpanded = expandedInclusions === vehicle.id;
              const isBreakdownOpen = showBreakdown === vehicle.id;
              const inclusions = (rameswaramTrip || pinned?.routeId.endsWith("_EKAM")) && pinned?.allInclusive ? ["Cab and fuel", "Driver allowance", "Highway tolls", "Parking, permits and GST", "All charges for the booked one-way route"] : getVehicleInclusions(vehicle.vehicle_type);
              const exclusions = pinned?.allInclusive
                ? []
                : getVehicleExclusions(vehicle.vehicle_type);
              const category = categoryForVehicleType(vehicle.vehicle_type);
              const recommended = category.recommendedPassengers;
              const isOverCapacity = exceedsCapacity(recommended);
              const bootSpace = BOOT_SPACE[vehicle.vehicle_type];
              const locked = needsRoundTripSwitch(vehicle, serviceType, approvedFixedTransfer(vehicle.vehicle_type));
              // No published price for this package (Tempo Traveller 9–11 hr): quote on request.
              const quoteOnly = !locked && (serviceType === "local-cab" || serviceType === "local_cab") && isLocalQuoteOnly(vehicle.vehicle_type, rentalPackage);
              const quoteOnlyUrl = `https://wa.me/918428297982?text=${encodeURIComponent(`Hi City Cabs, please quote a ${vehicle.name} local package (${(rentalPackage || "").replace("hr-", " hr / ").replace("km", " km")}).`)}`;

              return (
                <Card key={vehicle.id} className={`p-3 sm:p-4 flex flex-col ${isOverCapacity ? 'border-amber-500/50' : 'hover:border-primary/50 transition-colors'}`}>
                  {isOverCapacity && (
                    <div className="bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-200 text-[10px] px-2 py-1 rounded-full mb-2 text-center">
                      ⚠️ Recommended: {recommended} (You: {adults})
                    </div>
                  )}

                  {vehicle.image ? (
                    <figure className="mb-2">
                      <img
                        src={vehicle.image}
                        alt={`${vehicle.imageCaption?.replace(/^(Pictured|Representative image): /, "") ?? vehicle.name} — ${vehicle.name} taxi, City Cabs Chennai`}
                        title={`${vehicle.name} cab — City Cabs Chennai`}
                        className="w-full h-20 sm:h-24 object-cover rounded-lg"
                        loading="lazy"
                        decoding="async"
                        width={200}
                        height={96}
                      />
                      <figcaption className="text-[10px] text-muted-foreground mt-0.5">{vehicle.imageCaption}</figcaption>
                    </figure>
                  ) : (
                    <div className="w-full h-20 sm:h-24 rounded-lg mb-2 bg-muted flex items-center justify-center text-center px-2 text-[11px] text-muted-foreground" role="img" aria-label={`Placeholder — no verified image for ${vehicle.name}`}>
                      Representative image unavailable
                    </div>
                  )}

                  <h3 className="text-base sm:text-lg font-bold mb-0.5">{vehicle.name}</h3>
                  <p className="text-xs text-muted-foreground mb-1">{vehicle.models}</p>
                  {vehicle.roundTripOnly && !approvedFixedTransfer(vehicle.vehicle_type) && (
                    <span className="inline-block self-start text-[10px] font-medium px-2 py-0.5 rounded-full bg-primary/10 text-primary mb-1">Round Trip only</span>
                  )}

                  <div className="flex items-center gap-3 text-xs sm:text-sm text-muted-foreground mb-1">
                    <span className="flex items-center gap-1" title="City Cabs recommended booking capacity">
                      <Users className="h-3.5 w-3.5" />
                      Up to {recommended} passengers
                    </span>
                    {bootSpace && (
                      <span className="flex items-center gap-1">
                        <Briefcase className="h-3.5 w-3.5" />
                        {bootSpace.label}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground mb-2 leading-snug">{vehicle.description}</p>


                  {locked ? (
                    <p className="text-sm font-medium mb-2">Available for Round Trip only. Fare shown after switching.</p>
                  ) : quoteOnly ? (
                    <p className="text-sm font-medium mb-2" data-testid="quote-on-request">Quote on request for this package. Published prices cover the 4 to 8 hour and 12 hour packages — call or WhatsApp +91 84282 97982.</p>
                  ) : (<>
                  <div className="mb-1">
                    <span className="text-2xl sm:text-3xl font-bold text-primary">
                      ₹{Math.round(quotedPrice).toLocaleString('en-IN')}
                    </span>
                  </div>
                  {(() => {
                    const pkgNote = (serviceType === "local-cab" || serviceType === "local_cab")
                      ? quotedLocalPackageNote(vehicle.vehicle_type, rentalPackage)
                      : null;
                    return pkgNote ? (
                      <p className="text-[11px] font-medium text-primary mb-1 leading-snug" data-testid="quoted-package-note">{pkgNote.note}</p>
                    ) : null;
                  })()}

                  <Collapsible open={isBreakdownOpen} onOpenChange={(o) => setShowBreakdown(o ? vehicle.id : null)}>
                    <CollapsibleTrigger asChild>
                      <button className="text-[11px] text-muted-foreground underline underline-offset-2 mb-2 text-left">
                        {isBreakdownOpen ? 'Hide' : 'Show'} fare breakdown
                      </button>
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="text-[11px] bg-muted/40 rounded p-2 mb-2 space-y-0.5">
                        <div className="font-mono">{breakdown.formula}</div>
                        {breakdown.perKm > 0 && (
                          <div className="flex justify-between"><span>Base ({breakdown.billableKm} km × ₹{breakdown.perKm})</span><span>₹{breakdown.baseFare.toLocaleString('en-IN')}</span></div>
                        )}
                        {breakdown.driverBata > 0 && (
                          <div className="flex justify-between"><span>Driver bata{breakdown.days > 1 ? ` × ${breakdown.days}` : ''}</span><span>₹{breakdown.driverBata.toLocaleString('en-IN')}</span></div>
                        )}
                        {breakdown.tollEstimate > 0 && (
                          <div className="flex justify-between"><span>Toll estimate</span><span>₹{breakdown.tollEstimate.toLocaleString('en-IN')}</span></div>
                        )}
                        <div className="flex justify-between font-semibold pt-1 border-t border-border/40"><span>Total</span><span>₹{breakdown.total.toLocaleString('en-IN')}</span></div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>

                  </>)}

                  <Collapsible open={isExpanded} onOpenChange={(open) => setExpandedInclusions(open ? vehicle.id : null)}>
                    <CollapsibleTrigger asChild>
                      <Button variant="ghost" size="sm" className="w-full mb-2 text-xs h-8">
                        <span className="flex items-center gap-1">
                          Inclusions
                          {isExpanded ? <ChevronUp className="h-3 w-3" /> : <ChevronDown className="h-3 w-3" />}
                        </span>
                      </Button>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="space-y-3 mt-2">
                      <div>
                        <h4 className="font-semibold text-xs mb-1.5 text-green-600">✓ Included</h4>
                        <ul className="space-y-0.5">
                          {inclusions.map((item, idx) => (
                            <li key={idx} className="text-[10px] sm:text-xs flex items-start gap-1.5">
                              <Check className="h-2.5 w-2.5 text-green-600 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {pinned?.allInclusive && (
                        <p className="text-[10px] sm:text-xs text-green-700 dark:text-green-400">
                          Fare inclusive of all charges — toll, permit, GST, parking and driver bata included.
                        </p>
                      )}

                      {exclusions.length > 0 && (
                      <div>
                        <h4 className="font-semibold text-xs mb-1.5 text-red-600">✗ Excluded</h4>
                        <ul className="space-y-0.5">
                          {exclusions.map((item, idx) => (
                            <li key={idx} className="text-[10px] sm:text-xs flex items-start gap-1.5">
                              <X className="h-2.5 w-2.5 text-red-600 mt-0.5 flex-shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      )}
                    </CollapsibleContent>
                  </Collapsible>

                  <Button
                    className="w-full mt-auto text-sm h-9"
                    onClick={() => locked ? setSwitchFor(vehicle) : quoteOnly ? window.open(quoteOnlyUrl, "_blank", "noopener") : onSelectVehicle(vehicle, quotedPrice, breakdown, rameswaramTrip && pinned?.allInclusive ? rameswaramRoute : undefined)}
                  >
                    {locked ? "Switch to Round Trip" : quoteOnly ? "Get quote on WhatsApp" : "Select"}
                  </Button>
                  {callbackFor === vehicle.id ? (
                    <QuoteCallbackForm
                      snapshot={{
                        vehicle: vehicle.vehicle_type,
                        vehicle_name: `${vehicle.name} (${vehicle.models})`,
                        quoted_amount: Math.round(quotedPrice),
                        currency: "INR",
                        service_type: serviceType,
                        distance_km: rameswaramTrip ? selectedRoute.distanceKm : Number(distance.toFixed(1)),
                        duration_min: rameswaramTrip ? selectedRoute.hours * 60 : duration || undefined,
                        pickup: locLabel(pickup),
                        drop: locLabel(dropoff),
                        all_inclusive: !!pinned?.allInclusive,
                        formula: breakdown.formula,
                        shown_at: new Date().toISOString(),
                      }}
                    />
                  ) : (
                    <button
                      type="button"
                      className="text-xs text-primary underline underline-offset-2 mt-2 min-h-[32px]"
                      onClick={() => setCallbackFor(vehicle.id)}
                    >
                      Request a callback for this quote
                    </button>
                  )}
                </Card>
              );
            })}
          </div>
        )}
      </DialogContent>
      <AlertDialog open={!!switchFor} onOpenChange={(o) => !o && setSwitchFor(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{switchFor?.name} is available for Round Trip only</AlertDialogTitle>
            <AlertDialogDescription>
              Switch this booking to Round Trip? Your pickup, drop, date, time and passenger details stay as entered, and the fare is recalculated for Round Trip.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep One Way</AlertDialogCancel>
            <AlertDialogAction onClick={() => { setSwitchFor(null); onSwitchToRoundTrip?.(); }}>
              Switch to Round Trip
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Dialog>
  );
};
