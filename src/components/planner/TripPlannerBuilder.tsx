/// <reference types="@types/google.maps" />
import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Check, Plus, X, MessageCircle, AlertTriangle } from "lucide-react";
import { LocationAutocomplete } from "@/components/LocationAutocomplete";
import { BookingForm } from "@/components/booking/BookingForm";
import { TimePicker } from "@/components/booking/TimePicker";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import { calculateFare, type FareVehicle } from "@/lib/pricing";
import { categoryForVehicleType } from "@/data/vehicleCapacity";
import { supabase } from "@/integrations/supabase/client";
import {
  ATTRACTION_CATEGORIES,
  CHENNAI_ATTRACTIONS,
  PLANNER_START_POINTS,
  type ChennaiAttraction,
} from "@/data/chennaiAttractions";

const PACKAGE_KEY = "8hr-80km";
const PACKAGE_HOURS = 8;
const PACKAGE_KM = 80;
const WA_NUMBER = "918428297982";

const VEHICLES: { id: FareVehicle; label: string }[] = [
  { id: "sedan", label: "Sedan" },
  { id: "suv", label: "SUV" },
  { id: "crysta", label: "Innova Crysta" },
  { id: "tempo", label: "Tempo Traveller" },
];

const fmt = (min: number) => {
  const h = Math.floor(min / 60);
  const m = Math.round(min % 60);
  return h ? `${h}h ${m}m` : `${m}m`;
};

interface RouteResult {
  order: ChennaiAttraction[];
  km: number;
  driveMin: number;
}

export const TripPlannerBuilder = () => {
  const { loaded, error: mapsError } = useGoogleMaps(true);
  const [startId, setStartId] = useState<string>("");
  const [customAddr, setCustomAddr] = useState("");
  const [customCoords, setCustomCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [routing, setRouting] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [vehicle, setVehicle] = useState<FareVehicle>("sedan");
  const [dbVehicles, setDbVehicles] = useState<{ id: string; name: string; vehicle_type: string }[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [endMode, setEndMode] = useState<"return" | "custom">("return");
  const [endAddr, setEndAddr] = useState("");
  const [endCoords, setEndCoords] = useState<{ lat: number; lng: number } | null>(null);
  const todayStr = (() => {
    const t = new Date();
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, "0")}-${String(t.getDate()).padStart(2, "0")}`;
  })();

  const start = PLANNER_START_POINTS.find((s) => s.id === startId);
  const startCoords = start?.coords ?? customCoords;
  const startLabel = start?.coords ? start.label : customAddr || start?.label || "";

  useEffect(() => {
    supabase.from("vehicles").select("id,name,vehicle_type").then(({ data }) => {
      if (data) setDbVehicles(data as typeof dbVehicles);
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHENNAI_ATTRACTIONS.filter(
      (a) =>
        (category === "All" || a.category === category) &&
        (!q || a.name.toLowerCase().includes(q) || a.area.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const cart = CHENNAI_ATTRACTIONS.filter((a) => selected.includes(a.id));
  const visitMin = cart.reduce((s, a) => s + a.suggestedVisitMinutes, 0);

  const toggle = (id: string) => {
    setRoute(null);
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  const onCustom = useCallback((value: string, _p?: string, c?: { lat: number; lng: number }) => {
    setCustomAddr(value);
    if (c) setCustomCoords(c);
    setRoute(null);
  }, []);

  const onEnd = useCallback((value: string, _p?: string, c?: { lat: number; lng: number }) => {
    setEndAddr(value);
    setEndCoords(c ?? null);
    setRoute(null);
  }, []);

  const buildRoute = () => {
    if (!startCoords || cart.length === 0) return;
    if (endMode === "custom" && !endCoords) {
      setRouteError("Choose your drop-off location first.");
      return;
    }
    if (!loaded) return;
    setRouteError(null);
    setRouting(true);
    const origin = new google.maps.LatLng(startCoords.lat, startCoords.lng);
    const destination = endMode === "custom" && endCoords
      ? new google.maps.LatLng(endCoords.lat, endCoords.lng)
      : origin;
    new google.maps.DirectionsService().route(
      {
        origin,
        destination,
        waypoints: cart.map((a) => ({ location: new google.maps.LatLng(a.lat, a.lng), stopover: true })),
        optimizeWaypoints: true,
        travelMode: google.maps.TravelMode.DRIVING,
      },
      (result, status) => {
        setRouting(false);
        if (status !== google.maps.DirectionsStatus.OK || !result) {
          setRouteError("Could not build a road route. Please try again or request a quote on WhatsApp.");
          return;
        }
        const r = result.routes[0];
        const order = (r.waypoint_order ?? cart.map((_, i) => i)).map((i) => cart[i]);
        let m = 0, s = 0;
        r.legs.forEach((l) => { m += l.distance?.value || 0; s += l.duration?.value || 0; });
        setRoute({ order, km: m / 1000, driveMin: s / 60 });
      },
    );
  };

  const totalMin = route ? route.driveMin + visitMin : 0;
  const fits = route ? totalMin <= PACKAGE_HOURS * 60 && route.km <= PACKAGE_KM : false;
  const fare = route && fits
    ? calculateFare({ serviceType: "local_package", vehicleType: vehicle, distanceKm: route.km, packageKey: PACKAGE_KEY }).total
    : null;
  const vLabel = VEHICLES.find((v) => v.id === vehicle)!.label;
  const dbVehicle = dbVehicles.find((v) => categoryForVehicleType(v.vehicle_type).id === vehicle);

  const waText = route
    ? [
        "Chennai One-Day Trip Plan",
        `Start: ${startLabel}`,
        `Stops: ${route.order.map((a, i) => `${i + 1}. ${a.name}`).join(", ")}`,
        `${endMode === "custom" ? "Drop at" : "Return to"}: ${endMode === "custom" ? endAddr : startLabel}`,
        ...(pickupDate && pickupTime ? [`Pickup: ${pickupDate} ${pickupTime}`] : []),
        `Road distance: ~${Math.round(route.km)} km`,
        `Driving time: ~${fmt(route.driveMin)}`,
        `Visit time: ~${fmt(visitMin)}`,
        `Vehicle: ${vLabel} — ${fits ? "8 hr / 80 km local package" : "custom quote"}`,
        fare ? `Quoted fare: ₹${fare.toLocaleString("en-IN")}` : "Please share the exact fare for this itinerary.",
      ].join("\n")
    : "";
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;

  const endLabel = endMode === "custom" ? endAddr : startLabel;
  const estimatedEnd = (() => {
    if (!route || !pickupDate || !pickupTime) return null;
    const d = new Date(`${pickupDate}T${pickupTime}:00`);
    if (isNaN(d.getTime())) return null;
    d.setMinutes(d.getMinutes() + Math.round(totalMin));
    const sameDay = d.toDateString() === new Date(`${pickupDate}T00:00:00`).toDateString();
    const t = d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
    return sameDay ? t : `${t}, ${d.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`;
  })();
  const tripDetails = route && pickupDate && pickupTime && {
    serviceType: "local-cab",
    pickupLocations: [{ value: startLabel }],
    dropoffLocations: [...route.order.map((a) => ({ value: a.name })), { value: endLabel }],
    pickupDate,
    pickupTime,
    endLocation: endLabel,
    estimatedEndTime: estimatedEnd,
    adults: 1, kids: 0, bags23kg: 0, bags15kg: 0,
    distance: route.km,
  };

  return (
    <div className="space-y-4">
      {/* Step 1 */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">1. Start point</h2>
        <div className="flex flex-wrap gap-2">
          {PLANNER_START_POINTS.map((s) => (
            <Button key={s.id} size="sm" variant={startId === s.id ? "default" : "outline"} className="min-h-[44px]"
              onClick={() => { setStartId(s.id); setRoute(null); }}>
              {s.label}
            </Button>
          ))}
        </div>
        {start && !start.coords && (
          <div className="mt-3">
            <LocationAutocomplete value={customAddr} onChange={onCustom}
              placeholder={start.id === "hotel" ? "Search your Chennai hotel" : "Search a Chennai address"} />
          </div>
        )}
      </Card>

      {/* Step 2 */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">2. Choose places</h2>
        <p className="text-xs text-muted-foreground mb-2">A curated selection of popular Chennai places — not a complete list.</p>
        <Input placeholder="Search places or areas" value={query} onChange={(e) => setQuery(e.target.value)} className="mb-2" />
        <div className="flex flex-wrap gap-1.5 mb-3">
          {["All", ...ATTRACTION_CATEGORIES].map((c) => (
            <Badge key={c} variant={category === c ? "default" : "outline"} className="cursor-pointer py-1" onClick={() => setCategory(c)}>{c}</Badge>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => {
            const on = selected.includes(a.id);
            return (
              <button key={a.id} type="button" onClick={() => toggle(a.id)} aria-pressed={on}
                className={`text-left rounded-lg border p-3 transition-colors ${on ? "border-primary bg-primary/10" : "border-border hover:bg-muted"}`}>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium">{a.name}</span>
                  {on ? <Check className="h-4 w-4 text-primary shrink-0" /> : <Plus className="h-4 w-4 text-muted-foreground shrink-0" />}
                </div>
                <div className="text-xs text-muted-foreground">{a.area} · {a.category} · ~{a.suggestedVisitMinutes} min</div>
                <div className="text-xs mt-1">{a.shortDescription}</div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* Pickup date/time + end location */}
      <Card className="p-4 space-y-3">
        <h2 className="font-semibold">Pickup &amp; trip end</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="planner-date" className="text-sm font-medium">Pickup Date</label>
            <Input id="planner-date" type="date" min={todayStr} value={pickupDate} className="min-h-[44px]"
              onChange={(e) => {
                const v = e.target.value;
                setPickupDate(v && v < todayStr ? todayStr : v);
                setPickupTime("");
              }} />
          </div>
          <div>
            <span className="text-sm font-medium">Pickup Time</span>
            <TimePicker value={pickupTime} onChange={setPickupTime} selectedDate={pickupDate} placeholder="Select pickup time" />
          </div>
        </div>
        <div>
          <span className="text-sm font-medium">End Location</span>
          <div className="flex flex-wrap gap-2 mt-1">
            <Button size="sm" variant={endMode === "return" ? "default" : "outline"} className="min-h-[44px]"
              onClick={() => { setEndMode("return"); setRoute(null); }}>Return to starting point</Button>
            <Button size="sm" variant={endMode === "custom" ? "default" : "outline"} className="min-h-[44px]"
              onClick={() => { setEndMode("custom"); setRoute(null); }}>Different drop-off location</Button>
          </div>
          {endMode === "custom" && (
            <div className="mt-2">
              <LocationAutocomplete value={endAddr} onChange={onEnd} placeholder="Search your drop-off location" />
            </div>
          )}
        </div>
      </Card>

      {/* Step 3 */}
      <Card className="p-4">
        <h2 className="font-semibold mb-2">3. Trip cart — {cart.length} place{cart.length === 1 ? "" : "s"} · visit ~{fmt(visitMin)}</h2>
        {cart.length === 0 ? <p className="text-sm text-muted-foreground">No places selected yet.</p> : (
          <ul className="space-y-1">
            {cart.map((a) => (
              <li key={a.id} className="flex items-center justify-between text-sm">
                <span>{a.name} <span className="text-muted-foreground">({a.area})</span></span>
                <Button size="icon" variant="ghost" className="min-h-[44px] min-w-[44px]" aria-label={`Remove ${a.name}`} onClick={() => toggle(a.id)}><X className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        )}
        <Button className="mt-3 w-full min-h-[48px]" disabled={!loaded || !startCoords || cart.length === 0 || routing} onClick={buildRoute}>
          {!loaded && !mapsError ? "Loading maps…" : routing ? "Building route…" : "Build My Route"}
        </Button>
        {!startCoords && <p className="text-xs text-muted-foreground mt-1">Choose a start point first.</p>}
        {mapsError && <p className="text-xs text-destructive mt-1">Maps could not load. Please refresh or request a quote on WhatsApp.</p>}
        {routeError && <p className="text-xs text-destructive mt-1">{routeError}</p>}
      </Card>

      {/* Step 4 */}
      {route && (
        <Card className="p-4 space-y-3">
          <h2 className="font-semibold">Your Chennai Day Plan</h2>
          <ol className="text-sm list-decimal pl-5">
            <li className="list-none -ml-5 text-muted-foreground">Start: {startLabel}</li>
            {route.order.map((a) => <li key={a.id}>{a.name}</li>)}
            <li className="list-none -ml-5 text-muted-foreground">{endMode === "custom" ? "Drop-off" : "Return"}: {endLabel}</li>
          </ol>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>Places: <b>{route.order.length}</b></div>
            <div>Road distance: <b>{Math.round(route.km)} km</b></div>
            <div>Driving time: <b>{fmt(route.driveMin)}</b></div>
            <div>Visit time: <b>{fmt(visitMin)}</b></div>
            <div className="col-span-2">Estimated total: <b>{fmt(totalMin)}</b></div>
            {pickupDate && pickupTime && (
              <div className="col-span-2">Pickup: <b>{pickupDate} at {pickupTime}</b>{estimatedEnd && <> · Estimated end: <b>{estimatedEnd}</b></>}</div>
            )}
          </div>
          {!fits && (
            <div className="flex gap-2 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">
              <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
              <div>
                <p className="font-medium">This itinerary may be too long for a one-day Chennai tour.</p>
                <p>Remove some stops, or request a longer/custom quotation.</p>
              </div>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {VEHICLES.map((v) => (
              <Button key={v.id} size="sm" variant={vehicle === v.id ? "default" : "outline"} className="min-h-[44px]" onClick={() => setVehicle(v.id)}>{v.label}</Button>
            ))}
          </div>
          <div className="text-lg font-semibold">
            {fare != null ? <>8 hr / 80 km package — ₹{fare.toLocaleString("en-IN")}</> : "Exact fare required for this itinerary"}
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            {fare != null && dbVehicle && (
              <Button className="min-h-[48px]" disabled={!tripDetails} onClick={() => setBookingOpen(true)}>Book this trip</Button>
            )}
            {fare != null && dbVehicle && !tripDetails && (
              <p className="text-xs text-muted-foreground self-center">Select pickup date and time to book.</p>
            )}
            <Button asChild variant="outline" className="min-h-[48px]">
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 mr-2" />{fare != null ? "Share on WhatsApp" : "Request Quote on WhatsApp"}
              </a>
            </Button>
          </div>
        </Card>
      )}

      {bookingOpen && tripDetails && dbVehicle && fare != null && (
        <BookingForm
          open={bookingOpen}
          onClose={() => setBookingOpen(false)}
          onSubmitSuccess={() => setBookingOpen(false)}
          tripDetails={tripDetails}
          selectedVehicle={dbVehicle}
          quotedPrice={fare}
        />
      )}
    </div>
  );
};
