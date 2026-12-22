import { LOCAL_BOOKING_LIMIT_NOTICE } from "@/lib/pricing";
import { rameswaramOption, type RameswaramOptionId } from "@/data/rameswaramFacts";
import { useState, lazy, Suspense, useMemo, useCallback, memo, useEffect } from "react";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import { useLocation } from "react-router-dom";
import { Calendar as CalendarIcon, Search, Plus, Users, Baby, Luggage, Plane, ArrowRight, MapPin, Car, RotateCcw, Crown } from "lucide-react";


import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { trackFunnel } from "@/lib/funnelTelemetry";
import { bookingContext, JOURNEY_TYPES, validCoordinates, routeCallbackDetails } from "@/lib/bookingRecovery";

// Lazy load heavy components for better FCP/LCP
const RouteMap = lazy(() => import("@/components/RouteMap").then(m => ({
  default: m.RouteMap
})));
const QuotationModal = lazy(() => import("@/components/booking/QuotationModal").then(m => ({
  default: m.QuotationModal
})));
const BookingForm = lazy(() => import("@/components/booking/BookingForm").then(m => ({
  default: m.BookingForm
})));
const ConfirmationModal = lazy(() => import("@/components/booking/ConfirmationModal").then(m => ({
  default: m.ConfirmationModal
})));
const TimePicker = lazy(() => import("@/components/booking/TimePicker").then(m => ({
  default: m.TimePicker
})));
const RouteCallbackForm = lazy(() => import("@/components/booking/RouteCallbackForm").then(m => ({ default: m.RouteCallbackForm })));

// Lazy load LocationAutocomplete - heavy due to Google Maps dependency
const LocationAutocomplete = lazy(() => import("@/components/LocationAutocomplete").then(m => ({
  default: m.LocationAutocomplete
})));

// Rental package options
const RENTAL_PACKAGES = [{
  value: "4hr-40km",
  label: "4 Hours 40KM",
  hours: 4,
  km: 40
}, {
  value: "5hr-50km",
  label: "5 Hours 50KM",
  hours: 5,
  km: 50
}, {
  value: "6hr-60km",
  label: "6 Hours 60KM",
  hours: 6,
  km: 60
}, {
  value: "7hr-70km",
  label: "7 Hours 70KM",
  hours: 7,
  km: 70
}, {
  value: "8hr-80km",
  label: "8 Hours 80KM",
  hours: 8,
  km: 80
}, {
  value: "9hr-90km",
  label: "9 Hours 90KM",
  hours: 9,
  km: 90
}, {
  value: "10hr-100km",
  label: "10 Hours 100KM",
  hours: 10,
  km: 100
}, {
  value: "11hr-110km",
  label: "11 Hours 110KM",
  hours: 11,
  km: 110
}, {
  value: "12hr-120km",
  label: "12 Hours 120KM",
  hours: 12,
  km: 120
}];

// Skeleton fallback for location inputs
const LocationSkeleton = () => <div className="relative flex gap-2">
    <div className="relative flex-1">
      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground z-10" />
      <div className="h-10 w-full bg-muted animate-pulse rounded-md pl-10" />
    </div>
  </div>;

// Memoized passenger/baggage selector for better INP
const CountSelector = memo(({
  value,
  onChange,
  label,
  icon: Icon,
  maxCount = 9,
  ariaLabel
}: {
  value: string;
  onChange: (v: string) => void;
  label: string;
  icon: React.ElementType;
  maxCount?: number;
  ariaLabel: string;
}) => <div className="space-y-1">
    <Label className="flex items-center gap-1 text-xs sm:text-sm">
      <Icon className="h-3 w-3" aria-hidden="true" />
      {label}
    </Label>
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={ariaLabel} className="min-h-[40px] focus:ring-2 focus:ring-primary focus:border-primary hover:bg-primary/10 transition-colors text-sm">
        <SelectValue placeholder="0" />
      </SelectTrigger>
      <SelectContent>
        {Array.from({
        length: maxCount
      }, (_, i) => <SelectItem key={i} value={i.toString()}>{i}</SelectItem>)}
      </SelectContent>
    </Select>
  </div>);
CountSelector.displayName = 'CountSelector';
interface Location {
  id: number;
  value: string;
  placeId?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}
const PREFILL_SERVICE_TYPES: readonly string[] = [...JOURNEY_TYPES, "luxury-rental", "luxury"];
/** Parse route-CTA prefill params (?pickup=&drop=&serviceType=&routeId=). Returns null when none present. */
export function parseBookingPrefill(search: string): { pickup: string; drop: string; serviceType: string; routeId: string } | null {
  const p = new URLSearchParams(search);
  const clean = (v: string | null, max = 200) => (v || "").trim().slice(0, max);
  const pickup = clean(p.get("pickup"));
  const drop = clean(p.get("drop"));
  const st = clean(p.get("serviceType"), 40);
  const routeId = clean(p.get("routeId"), 120);
  if (!pickup && !drop && !st && !routeId) return null;
  return { pickup, drop, serviceType: PREFILL_SERVICE_TYPES.includes(st) ? st : (pickup && drop ? "outstation-oneway" : ""), routeId };
}
const HeroBookingPanel = () => {
  // Reactive to SPA navigation: the panel may already be mounted (or mount
  // before the router commits) when a CTA hands off new prefill params.
  const location = useLocation();
  const prefill = useMemo(() => parseBookingPrefill(location.search), [location.search]);
  const [routeId, setRouteId] = useState(prefill?.routeId || "");
  const { loaded: mapsLoaded, loadMaps } = useGoogleMaps();
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [endDate, setEndDate] = useState("");
  const [endTime, setEndTime] = useState("");
  const context = bookingContext(location.pathname, prefill?.serviceType);
  const [serviceType, setServiceType] = useState<string>(context.serviceType);
  const [preferredCategory, setPreferredCategory] = useState<"premium" | undefined>(context.premium ? "premium" : undefined);
  const [validation, setValidation] = useState<"service" | "locations" | "coordinates" | "datetime" | "distance" | "package" | "return" | null>(null);
  const [showRouteCallback, setShowRouteCallback] = useState(false);

  // Control popovers so selecting a date closes them reliably
  const [pickupDateOpen, setPickupDateOpen] = useState(false);
  const [endDateOpen, setEndDateOpen] = useState(false);
  const [pickupLocations, setPickupLocations] = useState<Location[]>([{
    id: 1,
    value: prefill?.pickup || ""
  }]);
  const [dropoffLocations, setDropoffLocations] = useState<Location[]>([{
    id: 1,
    value: prefill?.drop || ""
  }]);

  // Apply new prefill params when the query string changes. Only non-empty
  // values overwrite, so valid user input is never blanked.
  useEffect(() => {
    if (!prefill) return;
    if (prefill.serviceType) {
      const next = bookingContext(location.pathname, prefill.serviceType);
      setServiceType(next.serviceType);
      setPreferredCategory(next.premium ? "premium" : undefined);
      if (prefill.serviceType === "luxury-rental") setRentalPackage("8hr-80km");
    }
    if (prefill.routeId) setRouteId(prefill.routeId);
    if (prefill.pickup) setPickupLocations(prev => prev[0]?.value === prefill.pickup ? prev : [{ id: 1, value: prefill.pickup }]);
    if (prefill.drop) setDropoffLocations(prev => prev[prev.length - 1]?.value === prefill.drop ? prev : [{ id: 1, value: prefill.drop }]);
    if (location.hash === "#booking") {
      requestAnimationFrame(() => document.getElementById("booking")?.scrollIntoView({ block: "start" }));
    }
  }, [prefill, location.hash, location.pathname]);

  // Route CTA prefill: resolve coordinates with the existing Maps loader.
  // Only runs when prefill params exist, so the plain homepage stays lazy.
  useEffect(() => {
    if (prefill && (prefill.pickup || prefill.drop)) loadMaps();
  }, [prefill, loadMaps]);
  useEffect(() => {
    if (!mapsLoaded || !prefill) return;
    const g = (window as any).google?.maps;
    if (!g?.Geocoder) return;
    const geocoder = new g.Geocoder();
    const resolve = (text: string, apply: (coords: { lat: number; lng: number }, placeId?: string, address?: string) => void) => {
      if (!text) return;
      geocoder.geocode({ address: text, componentRestrictions: { country: "in" } }, (results: any, status: string) => {
        const r = status === "OK" ? results?.[0] : null;
        if (!r?.geometry?.location) {
          trackFunnel("search_blocked", { reason: "prefill_geocode_failed", route_id: routeId });
          return; // fields stay filled; customer picks from the existing autocomplete
        }
        apply({ lat: r.geometry.location.lat(), lng: r.geometry.location.lng() }, r.place_id);
      });
    };
    resolve(prefill.pickup, (coordinates, placeId) => setPickupLocations(prev => prev.map((l, i) => i === 0 && !l.coordinates && l.value === prefill.pickup ? { ...l, coordinates, placeId } : l)));
    resolve(prefill.drop, (coordinates, placeId) => setDropoffLocations(prev => prev.map((l, i) => i === 0 && !l.coordinates && l.value === prefill.drop ? { ...l, coordinates, placeId } : l)));
  }, [mapsLoaded, prefill, routeId]);
  const [adults, setAdults] = useState("0");
  const [kids, setKids] = useState("0");
  const [bags23kg, setBags23kg] = useState("0");
  const [bags15kg, setBags15kg] = useState("0");
  const [showItineraryPopup, setShowItineraryPopup] = useState(false);
  const [distance, setDistance] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [estimatedFare, setEstimatedFare] = useState<number>(0);

  // New fields
  const [flightNumber, setFlightNumber] = useState("");
  const [rentalPackage, setRentalPackage] = useState(context.serviceType === "local-cab" ? "8hr-80km" : "");

  // Modal states
  const [showQuotationModal, setShowQuotationModal] = useState(false);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [quotedPrice, setQuotedPrice] = useState(0);
  const [rameswaramRoute, setRameswaramRoute] = useState<RameswaramOptionId | undefined>();
  const [bookingReference, setBookingReference] = useState("");
  const [bookingDate, setBookingDate] = useState("");
  const [bookingTime, setBookingTime] = useState("");
  const addPickupLocation = () => {
    if (pickupLocations.length < 3) {
      setPickupLocations([...pickupLocations, {
        id: Date.now(),
        value: ""
      }]);
    }
  };
  const addDropoffLocation = () => {
    if (dropoffLocations.length < 3) {
      setDropoffLocations([...dropoffLocations, {
        id: Date.now(),
        value: ""
      }]);
    }
  };
  const removePickupLocation = (id: number) => {
    if (pickupLocations.length > 1) {
      setPickupLocations(pickupLocations.filter(loc => loc.id !== id));
    }
  };
  const removeDropoffLocation = (id: number) => {
    if (dropoffLocations.length > 1) {
      setDropoffLocations(dropoffLocations.filter(loc => loc.id !== id));
    }
  };
  const updatePickupLocation = useCallback((id: number, value: string, placeId?: string, coordinates?: {
    lat: number;
    lng: number;
  }) => {
    setPickupLocations(prev => prev.map(loc => loc.id === id ? {
      ...loc,
      value,
      placeId,
      coordinates
    } : loc));
  }, []);
  const updateDropoffLocation = useCallback((id: number, value: string, placeId?: string, coordinates?: {
    lat: number;
    lng: number;
  }) => {
    setDropoffLocations(prev => prev.map(loc => loc.id === id ? {
      ...loc,
      value,
      placeId,
      coordinates
    } : loc));
  }, []);

  // Memoized fare calculation for better INP
  const handleDistanceCalculated = useCallback((distanceKm: number, durationMin: number) => {
    setDistance(distanceKm);
    setDuration(durationMin);

    // Calculate fare based on service type using proper slab-based pricing
    let fare = 0;
    const normalizedType = serviceType.toLowerCase().replace(/-/g, '_');
    if (normalizedType === "airport_transfer" || normalizedType === "airport-transfer") {
      // Airport Transfer - Sedan pricing slabs (Jun 2026)
      if (distanceKm <= 15) fare = 800;
      else if (distanceKm <= 20) fare = 1000;
      else if (distanceKm <= 25) fare = 1200;
      else if (distanceKm <= 30) fare = 1300;
      else if (distanceKm <= 35) fare = 1500;
      else if (distanceKm <= 40) fare = 1500;
      else if (distanceKm <= 45) fare = 1600;
      else if (distanceKm <= 50) fare = 1700;
      else if (distanceKm <= 55) fare = 1800;
      else if (distanceKm <= 60) fare = 1900;
      else if (distanceKm <= 75) fare = 2100;
      else fare = 2300;
    } else if (normalizedType === "outstation_oneway" || normalizedType === "outstation-oneway" || normalizedType === "luxury") {
      // Outstation One-Way / Luxury - Sedan: base 2450 for 130km, then ₹15/km
      fare = distanceKm <= 130 ? 2450 : 2450 + (distanceKm - 130) * 15;
    } else if (normalizedType === "outstation_roundtrip" || normalizedType === "outstation-roundtrip") {
      // Outstation Round Trip - Sedan: base 3500 for 250km, then ₹15/km
      fare = distanceKm <= 250 ? 3500 : 3500 + (distanceKm - 250) * 14;
    } else if (normalizedType === "local_cab" || normalizedType === "local-cab") {
      // Half Day default
      fare = 1800;
    } else {
      // Default to Half Day package
      fare = 1800;
    }
    setEstimatedFare(Math.round(fare));
  }, [serviceType]);

  // Memoize validity check to prevent re-renders
  const hasValidLocations = useMemo(() => [...pickupLocations, ...dropoffLocations].every(l => validCoordinates(l.coordinates)), [pickupLocations, dropoffLocations]);
  const routeWaypoints = useMemo(() => [...pickupLocations.slice(1), ...dropoffLocations.slice(0, -1)].flatMap(l => l.coordinates ? [l.coordinates] : []), [pickupLocations, dropoffLocations]);
  // An edited address invalidates the old route until Maps calculates the new one.
  useEffect(() => { setDistance(0); setDuration(0); }, [pickupLocations, dropoffLocations]);

  const handleSearch = useCallback(() => {
    // Validation
    if (!serviceType) {
      setValidation("service");
      trackFunnel("search_blocked", { reason: "no_service_type" });
      return;
    }
    if ([...pickupLocations, ...dropoffLocations].some(l => !l.value.trim())) {
      setValidation("locations");
      trackFunnel("search_blocked", { reason: "no_location_text" });
      return;
    }
    // SOFTENED GATES (Patch B): if user typed locations but Google didn't
    // attach coordinates (offline / API blocked / typed too fast), don't
    // dead-end — nudge them to the Quick Callback strip instead of silently
    // refusing to book.
    if (!hasValidLocations) {
      setValidation("coordinates");
      trackFunnel("search_blocked", { reason: "no_coords_fallback_callback" });
      return;
    }
    if (!pickupDate || !pickupTime) {
      setValidation("datetime");
      trackFunnel("search_blocked", { reason: "no_datetime" });
      return;
    }
    if (!distance || distance === 0) {
      // Distance calc still pending — instead of blocking, offer callback.
      setValidation("distance");
      trackFunnel("search_blocked", { reason: "no_distance_fallback_callback" });
      return;
    }
    if (serviceType === "local-cab" && !rentalPackage) {
      setValidation("package");
      trackFunnel("search_blocked", { reason: "no_rental_package" });
      return;
    }
    if (serviceType === "outstation-roundtrip" && (!endDate || !endTime || `${endDate}T${endTime}` <= `${pickupDate}T${pickupTime}`)) {
      setValidation("return");
      return;
    }
    setValidation(null);
    trackFunnel("search_clicked", { service_type: serviceType, distance_km: Math.round(distance) });
    setShowQuotationModal(true);
  }, [serviceType, pickupLocations, dropoffLocations, pickupDate, pickupTime, distance, rentalPackage, hasValidLocations, endDate, endTime]);
  const handleVehicleSelect = useCallback((vehicle: any, price: number, _breakdown?: unknown, optionId?: RameswaramOptionId) => {
    trackFunnel("vehicle_selected", { vehicle: vehicle?.name, price });
    setSelectedVehicle(vehicle);
    setQuotedPrice(price);
    setRameswaramRoute(optionId);
    setShowQuotationModal(false);
    setShowBookingForm(true);
    trackFunnel("booking_form_opened");
    trackFunnel("booking_start", { vehicle: vehicle?.vehicle_type, price });
  }, []);
  const handleBookingSuccess = useCallback((ref: string, date: string, time: string) => {
    trackFunnel("booking_succeeded", { ref, route_id: routeId || undefined });
    setBookingReference(ref);
    setBookingDate(date);
    setBookingTime(time);
    setShowBookingForm(false);
    setShowConfirmation(true);
  }, []);

  // Check if section has data for border highlight
  const hasServiceType = !!serviceType;
  const hasPickupLocation = !!pickupLocations[0]?.value;
  const hasDropoffLocation = !!dropoffLocations[0]?.value;
  const hasDateTime = !!pickupDate && !!pickupTime;
  const hasPassengers = parseInt(adults) > 0 || parseInt(kids) > 0;

  // Memoize trip details to prevent recreation on each render
  const tripDetails = useMemo(() => ({
    serviceType,
    pickupLocations,
    dropoffLocations,
    pickupDate,
    pickupTime,
    adults: parseInt(adults),
    kids: parseInt(kids),
    bags23kg: parseInt(bags23kg),
    bags15kg: parseInt(bags15kg),
    distance: rameswaramRoute ? rameswaramOption(rameswaramRoute).distanceKm : distance,
    duration: rameswaramRoute ? rameswaramOption(rameswaramRoute).hours * 60 : duration,
    rameswaramRoute,
    flightNumber,
    rentalPackage,
    endDate,
    endTime,
    preferredCategory,
    routeId: routeId || undefined
  }), [routeId, serviceType, pickupLocations, dropoffLocations, pickupDate, pickupTime, adults, kids, bags23kg, bags15kg, distance, duration, flightNumber, rentalPackage, endDate, endTime, preferredCategory, rameswaramRoute]);
  return <>
        {/* Booking Form - Compact Layout */}
        <Card id="booking" className="max-w-4xl mx-auto p-2 sm:p-3 md:p-4 lg:p-6 border-2 border-primary/20 shadow-xl scroll-mt-24 bg-gradient-to-br from-background via-background to-primary/5">
          <h2 className="booking-title text-lg sm:text-xl font-bold mb-3 md:mb-4 text-center">Book Your Cab Now</h2>
          
          {/* Service Type Selection - Animated Pills with section border */}
          <div className={cn("mb-3 sm:mb-4 p-2 rounded-lg transition-all", hasServiceType && "section-filled")}>
            <Label className="mb-1.5 block text-xs sm:text-sm font-medium">Select Service Type</Label>
            <div className="flex flex-wrap gap-1 sm:gap-1.5">
              {[{
              value: "airport-transfer",
              label: "Airport Transfer",
              icon: Plane
            }, {
              value: "outstation-oneway",
              label: "One Way",
              icon: ArrowRight
            }, {
              value: "outstation-roundtrip",
              label: "Round Trip",
              icon: RotateCcw
            }, {
              value: "local-cab",
              label: "Local Rental",
              icon: Car
            }, {
              value: "luxury",
              label: "Luxury",
              icon: Crown
            }].map(option => <Button key={option.value} type="button" variant={serviceType === option.value || (option.value === "luxury" && preferredCategory === "premium") ? "default" : "outline"} aria-pressed={option.value === "luxury" ? preferredCategory === "premium" : serviceType === option.value} onClick={() => {
              setValidation(null);
              if (option.value === "luxury") setPreferredCategory(prev => prev === "premium" ? undefined : "premium");
              else { setServiceType(option.value); if (option.value === "local-cab" && !rentalPackage) setRentalPackage("8hr-80km"); }
            }} className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 min-h-12 text-[11px] sm:text-xs font-medium">
                  <option.icon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  {option.label}
                </Button>)}
            </div>
            {validation === "service" && <p role="alert" className="mt-2 text-sm text-destructive">Choose a journey type.</p>}
          </div>

          {/* Flight Number for Airport Transfer */}
          {serviceType === "airport-transfer" && <div className="mb-3 sm:mb-4">
              <Label className="mb-1.5 block text-xs sm:text-sm font-medium flex items-center gap-1.5">
                <Plane className="h-3.5 w-3.5" />
                Flight No.
              </Label>
              <Input value={flightNumber} onChange={e => setFlightNumber(e.target.value.toUpperCase())} placeholder="e.g. 6E 1234" className="h-9 text-sm" />
            </div>}

          {/* Rental Package Dropdown for Local Cab */}
          {serviceType === "local-cab" && <div className="mb-3 sm:mb-4">
              <Label className="mb-1.5 block text-xs sm:text-sm font-medium">Select Rental Package</Label>
              <Select value={rentalPackage} onValueChange={setRentalPackage}>
                <SelectTrigger className="h-9 text-sm hover:bg-primary/10 transition-colors">
                  <SelectValue placeholder="Select package" />
                </SelectTrigger>
                <SelectContent>
                  {RENTAL_PACKAGES.map(pkg => <SelectItem key={pkg.value} value={pkg.value}>
                      {pkg.label}
                    </SelectItem>)}
                </SelectContent>
              </Select>
              <p className="mt-1.5 text-xs text-muted-foreground" data-testid="local-limit-notice">{LOCAL_BOOKING_LIMIT_NOTICE}</p>
            </div>}

          {/* Locations Grid */}
          <div className={cn("grid grid-cols-1 md:grid-cols-2 gap-3 mb-3", hasPickupLocation && hasDropoffLocation && "")}>
            {/* Pickup Locations */}
            <div className={cn("space-y-2 p-2 rounded-lg transition-all", hasPickupLocation && "section-filled")}>
              <div className="flex items-center justify-between">
                <Label className="text-xs sm:text-sm">Pickup Location(s)</Label>
                {pickupLocations.length < 3 && <Button type="button" variant="ghost" size="sm" onClick={addPickupLocation} className="h-6 text-xs px-2" aria-label="Add another pickup location">
                    <Plus className="h-3 w-3 mr-0.5" />
                    Add
                  </Button>}
              </div>
              {pickupLocations.map((location, index) => <Suspense key={location.id} fallback={<LocationSkeleton />}>
                  <LocationAutocomplete value={location.value} onChange={(value, placeId, coordinates) => updatePickupLocation(location.id, value, placeId, coordinates)} onRemove={pickupLocations.length > 1 ? () => removePickupLocation(location.id) : undefined} placeholder={`Pickup location ${index + 1}`} showRemove={pickupLocations.length > 1} />
                </Suspense>)}
            </div>
            
            {/* Dropoff Locations */}
            <div className={cn("space-y-2 p-2 rounded-lg transition-all", hasDropoffLocation && "section-filled")}>
              <div className="flex items-center justify-between">
                <Label className="text-xs sm:text-sm">Drop-off Location(s)</Label>
                {dropoffLocations.length < 3 && <Button type="button" variant="ghost" size="sm" onClick={addDropoffLocation} className="h-6 text-xs px-2" aria-label="Add another drop-off location">
                    <Plus className="h-3 w-3 mr-0.5" />
                    Add
                  </Button>}
              </div>
              {dropoffLocations.map((location, index) => <Suspense key={location.id} fallback={<LocationSkeleton />}>
                  <LocationAutocomplete value={location.value} onChange={(value, placeId, coordinates) => updateDropoffLocation(location.id, value, placeId, coordinates)} onRemove={dropoffLocations.length > 1 ? () => removeDropoffLocation(location.id) : undefined} placeholder={`Drop-off location ${index + 1}`} showRemove={dropoffLocations.length > 1} />
                </Suspense>)}
            </div>
          </div>
          {(validation === "locations" || validation === "coordinates") && <p role="alert" className="mb-3 text-sm text-destructive">{validation === "locations" ? "Enter each pickup and drop-off location." : "Please select a location from the dropdown suggestions for an instant fare calculation, or request a call-back."}</p>}

          {/* Date/Time Row - Compact */}
          <div className={cn("grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-3 p-2 rounded-lg transition-all", hasDateTime && "section-filled")}>
            <div className="space-y-1">
              <Label className="text-xs sm:text-sm">Pickup Date</Label>
              <Popover open={pickupDateOpen} onOpenChange={setPickupDateOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" className={cn("w-full justify-start text-left font-normal pl-8 relative h-9 text-xs sm:text-sm", "hover:bg-primary/10 transition-colors", !pickupDate && "text-muted-foreground")}>
                    <CalendarIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                    {pickupDate ? format(new Date(pickupDate + 'T00:00:00'), "MMM d") : "Date"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar mode="single" selected={pickupDate ? new Date(pickupDate + 'T00:00:00') : undefined} onSelect={date => {
                  if (date) {
                    const year = date.getFullYear();
                    const month = String(date.getMonth() + 1).padStart(2, '0');
                    const day = String(date.getDate()).padStart(2, '0');
                    setPickupDate(`${year}-${month}-${day}`);
                    setPickupDateOpen(false);
                  } else {
                    setPickupDate("");
                  }
                }} disabled={date => {
                  const today = new Date();
                  today.setHours(0, 0, 0, 0);
                  return date < today;
                }} initialFocus className="pointer-events-auto" />
                </PopoverContent>
              </Popover>
            </div>
            
            <div className="space-y-1">
              <Label className="text-xs sm:text-sm">Pickup Time</Label>
              <Suspense fallback={<Input placeholder="..." disabled className="h-9" />}>
                <TimePicker value={pickupTime} onChange={setPickupTime} placeholder="Time" selectedDate={pickupDate} />
              </Suspense>
            </div>
            
            {/* End Date & Time for Round Trip */}
            {serviceType === "outstation-roundtrip" ? <>
                <div className="space-y-1">
                  <Label className="text-xs sm:text-sm">End Date</Label>
                  <Popover open={endDateOpen} onOpenChange={setEndDateOpen}>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className={cn("w-full justify-start text-left font-normal pl-8 relative h-9 text-xs sm:text-sm", "hover:bg-primary/10 transition-colors", !endDate && "text-muted-foreground")}>
                        <CalendarIcon className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        {endDate ? format(new Date(endDate + 'T00:00:00'), "MMM d") : "Date"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar mode="single" selected={endDate ? new Date(endDate + 'T00:00:00') : undefined} onSelect={date => {
                    if (date) {
                      const year = date.getFullYear();
                      const month = String(date.getMonth() + 1).padStart(2, '0');
                      const day = String(date.getDate()).padStart(2, '0');
                      const dateStr = `${year}-${month}-${day}`;
                      setEndDate(dateStr);
                      setEndDateOpen(false);
                      setShowItineraryPopup(true);
                      setTimeout(() => setShowItineraryPopup(false), 10000);
                    } else {
                      setEndDate("");
                    }
                  }} disabled={date => {
                    const minDate = pickupDate ? new Date(pickupDate + 'T00:00:00') : new Date();
                    minDate.setHours(0, 0, 0, 0);
                    return date < minDate;
                  }} initialFocus className="pointer-events-auto" />
                    </PopoverContent>
                  </Popover>
                </div>
                
                <div className="space-y-1">
                  <Label className="text-xs sm:text-sm">End Time</Label>
                  <Suspense fallback={<Input placeholder="..." disabled className="h-9" />}>
                    <TimePicker value={endTime} onChange={setEndTime} placeholder="Time" selectedDate={endDate} />
                  </Suspense>
                </div>
              </> : <>
                <div className="col-span-2" />
              </>}
          </div>

          {/* Itinerary popup when end date is selected */}
          {showItineraryPopup && <div className="mb-3 p-2 bg-accent/50 border border-accent rounded-md text-xs text-accent-foreground">
              <strong>⚠️ Important:</strong> Please fill the detailed itinerary in the Customer Note Section (Mandatory)
            </div>}

          {/* Passengers and Baggage - Compact Grid */}
          <div className={cn("grid grid-cols-4 gap-2 mb-3 p-2 rounded-lg transition-all", hasPassengers && "section-filled")}>
            <CountSelector value={adults} onChange={setAdults} label="Adults" icon={Users} maxCount={9} ariaLabel="Select number of adults" />
            <CountSelector value={kids} onChange={setKids} label="Kids" icon={Baby} maxCount={5} ariaLabel="Select number of kids" />
            <CountSelector value={bags23kg} onChange={setBags23kg} label="23kg" icon={Luggage} maxCount={7} ariaLabel="Select number of 23kg bags" />
            <CountSelector value={bags15kg} onChange={setBags15kg} label="15kg" icon={Luggage} maxCount={7} ariaLabel="Select number of 15kg bags" />
          </div>
          
          {/* Map and Route Display - Compact, NO fare display before quotation */}
          {hasValidLocations && <div className="mb-3">
              <Suspense fallback={<div className="h-[200px] bg-muted/50 rounded-lg animate-pulse flex items-center justify-center text-muted-foreground text-sm">Loading map...</div>}>
                <RouteMap origin={pickupLocations[0].coordinates} destination={dropoffLocations[dropoffLocations.length - 1].coordinates} waypoints={routeWaypoints} onDistanceCalculated={handleDistanceCalculated} />
              </Suspense>
            </div>}

          {validation && !["service", "locations", "coordinates"].includes(validation) && <p role="alert" className="mb-3 text-sm text-destructive">{validation === "datetime" ? "Select pickup date and time." : validation === "return" ? "Select a return date and time after pickup." : validation === "package" ? "Select a rental package." : "Route is still calculating. Try again shortly or request a call-back."}</p>}
          <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-sm sm:text-base min-h-12" onClick={handleSearch}>
            <Search className="mr-2 h-4 w-4" />
            Get Quotation
          </Button>
          {(validation === "coordinates" || validation === "distance" || showRouteCallback) && <Button variant="outline" className="w-full min-h-12 mt-2" onClick={() => setShowRouteCallback(true)}>Request Call-back with this Route</Button>}
          {showRouteCallback && <Suspense fallback={null}><RouteCallbackForm details={routeCallbackDetails(tripDetails)} /></Suspense>}

          {/* Important Note with Running Border */}
          <div className="running-border mt-3">
            <div className="running-border-inner flex items-center gap-2 text-xs sm:text-sm text-muted-foreground">
              <span className="text-primary font-medium">📌 Note:</span>
              Any applicable airport parking, entry or other access charge will be disclosed in the quotation where applicable.
            </div>
          </div>
        </Card>

        {/* Modals - Only render when needed */}
        {showQuotationModal && <Suspense fallback={null}>
            <QuotationModal open={showQuotationModal} onClose={() => setShowQuotationModal(false)} onSelectVehicle={handleVehicleSelect} initialRouteOptionId={rameswaramRoute} distance={distance} duration={duration} serviceType={serviceType} adults={parseInt(adults)} rentalPackage={rentalPackage} preferredCategory={preferredCategory} pickup={pickupLocations} dropoff={dropoffLocations} onSwitchToRoundTrip={() => { setServiceType("outstation-roundtrip"); setRameswaramRoute(undefined); setShowQuotationModal(false); setValidation("return"); }} />
          </Suspense>}

        {showBookingForm && <Suspense fallback={null}>
            <BookingForm open={showBookingForm} onClose={() => setShowBookingForm(false)} onBack={() => {
          setShowBookingForm(false);
          setShowQuotationModal(true);
        }} onSubmitSuccess={handleBookingSuccess} tripDetails={tripDetails} selectedVehicle={selectedVehicle} quotedPrice={quotedPrice} />
          </Suspense>}

        {showConfirmation && <Suspense fallback={null}>
            <ConfirmationModal open={showConfirmation} onClose={() => {
          setShowConfirmation(false);
          // Reset form
          setServiceType(context.serviceType);
          setPreferredCategory(context.premium ? "premium" : undefined);
          setValidation(null);
          setShowRouteCallback(false);
          setPickupDate("");
          setPickupTime("");
          setPickupLocations([{
            id: 1,
            value: ""
          }]);
          setDropoffLocations([{
            id: 1,
            value: ""
          }]);
          setDistance(0);
          setDuration(0);
          setFlightNumber("");
          setRentalPackage(context.serviceType === "local-cab" ? "8hr-80km" : "");
        }} bookingReference={bookingReference} bookingDate={bookingDate} bookingTime={bookingTime} quotedPrice={quotedPrice} vehicleType={selectedVehicle?.name} serviceType={serviceType} fromLocation={pickupLocations[0]?.value} toLocation={dropoffLocations[dropoffLocations.length - 1]?.value} />
          </Suspense>}
    </>;

};
export default HeroBookingPanel;
