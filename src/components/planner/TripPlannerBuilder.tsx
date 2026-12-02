/// <reference types="@types/google.maps" />
import { useCallback, useEffect, useMemo, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Check, Plus, X, MessageCircle, AlertTriangle, MapPin, Flag, CalendarDays, Clock, Car, Info, ShieldCheck, Route as RouteIcon } from "lucide-react";
import { LocationAutocomplete } from "@/components/LocationAutocomplete";
import { BookingForm } from "@/components/booking/BookingForm";
import { ConfirmationModal } from "@/components/booking/ConfirmationModal";
import { trackFunnel } from "@/lib/funnelTelemetry";
import { TimePicker } from "@/components/booking/TimePicker";
import { useGoogleMaps } from "@/hooks/useGoogleMaps";
import { calculateFare, type FareVehicle } from "@/lib/pricing";
import { TRIP_PLANNER_BOOKING } from "@/lib/bookingRecovery";
import { categoryForVehicleType } from "@/data/vehicleCapacity";
import { supabase } from "@/integrations/supabase/client";
import { TripPlannerMap } from "@/components/planner/TripPlannerMap";
import {
  ATTRACTION_CATEGORIES,
  CHENNAI_ATTRACTIONS,
  PLANNER_START_POINTS,
} from "@/data/chennaiAttractions";

const PACKAGE_KEY = "8hr-80km";
const PACKAGE_HOURS = 8;
const PACKAGE_KM = 80;
const WA_NUMBER = "918428297982";
const CUSTOM_STOP_MINUTES = 30;
const DISCLAIMER =
  "Disclaimer: This is for information purposes only. Actual route, distance and travel time may vary depending on the actual journey, traffic, road conditions, stops and usage.";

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

interface Stop {
  id: string;
  name: string;
  area: string;
  lat: number;
  lng: number;
  suggestedVisitMinutes: number;
}

interface RouteResult {
  order: Stop[];
  km: number;
  driveMin: number;
  directions: google.maps.DirectionsResult;
}

export const TripPlannerBuilder = () => {
  const { loaded, error: mapsError } = useGoogleMaps(true);
  const [startId, setStartId] = useState<string>("");
  const [customAddr, setCustomAddr] = useState("");
  const [customCoords, setCustomCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [customStops, setCustomStops] = useState<Stop[]>([]);
  const [stopAddr, setStopAddr] = useState("");
  const [stopCoords, setStopCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [stopKey, setStopKey] = useState(0);
  const [route, setRoute] = useState<RouteResult | null>(null);
  const [routing, setRouting] = useState(false);
  const [routeError, setRouteError] = useState<string | null>(null);
  const [vehicle, setVehicle] = useState<FareVehicle>("sedan");
  const [dbVehicles, setDbVehicles] = useState<{ id: string; name: string; vehicle_type: string }[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [confirmation, setConfirmation] = useState<{ ref: string; date: string; time: string } | null>(null);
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

  // Prefill start point from ?start= (e.g. hotel from an airport booking).
  useEffect(() => {
    const start = new URLSearchParams(window.location.search).get("start")?.trim().slice(0, 200);
    if (!start) return;
    setCustomAddr(start);
    if (!loaded || !window.google?.maps?.Geocoder) return;
    new window.google.maps.Geocoder().geocode({ address: start, region: "in" }, (res, status) => {
      const loc = status === "OK" ? res?.[0]?.geometry?.location : undefined;
      if (loc) setCustomCoords({ lat: loc.lat(), lng: loc.lng() });
    });
  }, [loaded]);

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

  const cart: Stop[] = [
    ...CHENNAI_ATTRACTIONS.filter((a) => selected.includes(a.id)).map((a) => ({
      id: a.id, name: a.name, area: a.area, lat: a.lat, lng: a.lng, suggestedVisitMinutes: a.suggestedVisitMinutes,
    })),
    ...customStops,
  ];
  const visitMin = cart.reduce((s, a) => s + a.suggestedVisitMinutes, 0);

  const toggle = (id: string) => {
    setRoute(null);
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };

  const removeCustom = (id: string) => {
    setRoute(null);
    setCustomStops((s) => s.filter((x) => x.id !== id));
  };

  const onCustom = useCallback((value: string, _p?: string, c?: { lat: number; lng: number }) => {
    setCustomAddr(value);
    setCustomCoords(c ?? null);
    // Typing a custom pickup overrides any fixed start chip
    setStartId((prev) => (PLANNER_START_POINTS.find((s) => s.id === prev)?.coords ? "" : prev));
    setRoute(null);
  }, []);

  const onEnd = useCallback((value: string, _p?: string, c?: { lat: number; lng: number }) => {
    setEndAddr(value);
    setEndCoords(c ?? null);
    setRoute(null);
  }, []);

  const onStop = useCallback((value: string, _p?: string, c?: { lat: number; lng: number }) => {
    setStopAddr(value);
    setStopCoords(c ?? null);
  }, []);

  const addCustomStop = () => {
    if (!stopCoords || !stopAddr) return;
    setCustomStops((s) => [
      ...s,
      { id: `custom-${Date.now()}`, name: stopAddr, area: "Custom stop", lat: stopCoords.lat, lng: stopCoords.lng, suggestedVisitMinutes: CUSTOM_STOP_MINUTES },
    ]);
    setStopAddr("");
    setStopCoords(null);
    setStopKey((k) => k + 1);
    setRoute(null);
  };

  const buildRoute = () => {
    if (!startCoords || cart.length === 0) return;
    if (endMode === "custom" && !endCoords) {
      setRouteError("Choose your drop-off location first.");
      return;
    }
    if (!loaded) return;
    setRouteError(null);
    setRouting(true);
    const stops = cart;
    const origin = new google.maps.LatLng(startCoords.lat, startCoords.lng);
    const destination = endMode === "custom" && endCoords
      ? new google.maps.LatLng(endCoords.lat, endCoords.lng)
      : origin;
    new google.maps.DirectionsService().route(
      {
        origin,
        destination,
        waypoints: stops.map((a) => ({ location: new google.maps.LatLng(a.lat, a.lng), stopover: true })),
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
        const order = (r.waypoint_order ?? stops.map((_, i) => i)).map((i) => stops[i]);
        let m = 0, s = 0;
        r.legs.forEach((l) => { m += l.distance?.value || 0; s += l.duration?.value || 0; });
        setRoute({ order, km: m / 1000, driveMin: s / 60, directions: result });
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
  const endLabel = endMode === "custom" ? endAddr : startLabel;
  const stopNames = useMemo(() => route?.order.map((a) => a.name) ?? [], [route]);

  const waText = route
    ? [
        "Chennai One-Day Trip Plan",
        `Start: ${startLabel}`,
        `Stops: ${route.order.map((a, i) => `${i + 1}. ${a.name}`).join(", ")}`,
        `${endMode === "custom" ? "Drop at" : "Return to"}: ${endLabel}`,
        ...(pickupDate && pickupTime ? [`Pickup: ${pickupDate} ${pickupTime}`] : []),
        `Road distance: ~${Math.round(route.km)} km`,
        `Driving time: ~${fmt(route.driveMin)}`,
        `Visit time: ~${fmt(visitMin)}`,
        `Vehicle: ${vLabel} — ${fits ? "8 hr / 80 km local package" : "custom quote"}`,
        fare ? `Quoted fare: ₹${fare.toLocaleString("en-IN")}` : "Please share the exact fare for this itinerary.",
      ].join("\n")
    : "";
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waText)}`;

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
    ...TRIP_PLANNER_BOOKING,
    pickupLocations: [{ value: startLabel }],
    dropoffLocations: [...route.order.map((a) => ({ value: a.name })), { value: endLabel }],
    pickupDate,
    pickupTime,
    endLocation: endLabel,
    estimatedEndTime: estimatedEnd,
    adults: 1, kids: 0, bags23kg: 0, bags15kg: 0,
    distance: route.km,
  };

  const StepHeader = ({ n, title, sub }: { n: number; title: string; sub?: string }) => (
    <div className="flex items-center gap-3 -mx-4 -mt-4 mb-3 px-4 py-3 rounded-t-lg bg-gradient-to-r from-primary/10 to-secondary/10">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">{n}</span>
      <div>
        <h2 className="font-semibold leading-tight">{title}</h2>
        {sub && <p className="text-xs text-muted-foreground">{sub}</p>}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      {/* 1. Trip setup */}
      <Card className="p-4 space-y-4 overflow-hidden">
        <StepHeader n={1} title="Trip setup" sub="Where and when should we pick you up?" />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2 rounded-lg bg-primary/5 p-3">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">P</span>
              <MapPin className="h-4 w-4 text-primary" />Pickup location
            </span>
            <div className="flex flex-wrap gap-2">
              {PLANNER_START_POINTS.filter((s) => s.coords).map((s) => (
                <Button key={s.id} size="sm" variant={startId === s.id ? "default" : "outline"} className="min-h-[48px]"
                  onClick={() => { setStartId(s.id); setRoute(null); }}>
                  {s.label}
                </Button>
              ))}
            </div>
            <LocationAutocomplete value={start?.coords ? "" : customAddr} onChange={onCustom}
              placeholder="Or search any Chennai hotel / address" />
          </div>
          <div className="space-y-2 rounded-lg bg-secondary/5 p-3">
            <span className="flex items-center gap-2 text-sm font-medium">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">D</span>
              <Flag className="h-4 w-4 text-secondary" />Drop location
            </span>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" variant={endMode === "return" ? "default" : "outline"} className="min-h-[48px]"
                onClick={() => { setEndMode("return"); setRoute(null); }}>Return to starting point</Button>
              <Button size="sm" variant={endMode === "custom" ? "default" : "outline"} className="min-h-[48px]"
                onClick={() => { setEndMode("custom"); setRoute(null); }}>Different drop-off location</Button>
            </div>
            {endMode === "custom" && (
              <LocationAutocomplete value={endAddr} onChange={onEnd} placeholder="Search your drop-off location" />
            )}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="planner-date" className="flex items-center gap-1.5 text-sm font-medium"><CalendarDays className="h-4 w-4 text-primary" />Pickup Date</label>
            <Input id="planner-date" type="date" min={todayStr} value={pickupDate} className="min-h-[48px]"
              onChange={(e) => {
                const v = e.target.value;
                setPickupDate(v && v < todayStr ? todayStr : v);
                setPickupTime("");
              }} />
          </div>
          <div>
            <span className="flex items-center gap-1.5 text-sm font-medium"><Clock className="h-4 w-4 text-primary" />Pickup Time</span>
            <TimePicker value={pickupTime} onChange={setPickupTime} selectedDate={pickupDate} placeholder="Select pickup time" />
          </div>
        </div>
      </Card>

      {/* 2. Places */}
      <Card className="p-4 overflow-hidden">
        <StepHeader n={2} title="Choose places" sub="A curated selection of popular Chennai places — not a complete list." />
        <div className="mb-3 space-y-1 rounded-lg border-2 border-dashed border-border p-3">
          <span className="flex items-center gap-1.5 text-sm font-medium"><Plus className="h-4 w-4 text-primary" />Add Custom Stop</span>
          <div className="flex gap-2">
            <div className="flex-1" key={stopKey}>
              <LocationAutocomplete value={stopAddr} onChange={onStop} placeholder="Search any place to add as a stop" />
            </div>
            <Button className="min-h-[48px]" disabled={!stopCoords || !stopAddr} onClick={addCustomStop}>
              <Plus className="h-4 w-4 mr-1" />Add
            </Button>
          </div>
        </div>
        <Input placeholder="Search places or areas" value={query} onChange={(e) => setQuery(e.target.value)} className="mb-2 min-h-[48px]" />
        <div className="flex flex-wrap gap-1.5 mb-3">
          {["All", ...ATTRACTION_CATEGORIES].map((c) => (
            <Badge key={c} variant={category === c ? "default" : "outline"}
              className={`cursor-pointer py-1.5 px-3 ${category === c ? "" : "hover:bg-primary/10"}`} onClick={() => setCategory(c)}>{c}</Badge>
          ))}
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((a) => {
            const on = selected.includes(a.id);
            return (
              <button key={a.id} type="button" onClick={() => toggle(a.id)} aria-pressed={on}
                className={`text-left rounded-lg border p-3 transition-all ${on ? "border-primary bg-primary/10 ring-2 ring-primary" : "border-border hover:bg-muted hover:shadow-sm"}`}>
                <div className="flex items-start justify-between gap-2">
                  <span className="font-medium">{a.name}</span>
                  {on
                    ? <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0"><Check className="h-4 w-4" /></span>
                    : <span className="flex h-6 w-6 items-center justify-center rounded-full bg-muted shrink-0"><Plus className="h-4 w-4 text-muted-foreground" /></span>}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
                  <span>{a.area}</span>
                  <span className="rounded-full bg-secondary/10 px-2 py-0.5 text-secondary">{a.category}</span>
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-primary">~{a.suggestedVisitMinutes} min</span>
                </div>
                <div className="text-xs mt-1">{a.shortDescription}</div>
              </button>
            );
          })}
        </div>
      </Card>

      {/* 3. Cart */}
      <Card className="p-4 overflow-hidden">
        <StepHeader n={3} title={`Your route — ${cart.length} place${cart.length === 1 ? "" : "s"}`} sub={`Visit time ~${fmt(visitMin)}`} />
        {cart.length === 0 ? <p className="text-sm text-muted-foreground">No places selected yet.</p> : (
          <ul className="flex flex-wrap gap-2">
            {cart.map((a, i) => (
              <li key={a.id} className="flex items-center gap-2 rounded-full bg-muted pl-1 text-sm">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">{i + 1}</span>
                <span>{a.name} <span className="text-muted-foreground">({a.area})</span></span>
                <Button size="icon" variant="ghost" className="min-h-[48px] min-w-[48px] rounded-full" aria-label={`Remove ${a.name}`}
                  onClick={() => (a.id.startsWith("custom-") ? removeCustom(a.id) : toggle(a.id))}><X className="h-4 w-4" /></Button>
              </li>
            ))}
          </ul>
        )}
        <Button size="lg" className="mt-3 w-full min-h-[48px] font-semibold" disabled={!loaded || !startCoords || cart.length === 0 || routing} onClick={buildRoute}>
          <RouteIcon className="h-4 w-4 mr-2" />
          {!loaded && !mapsError ? "Loading maps…" : routing ? "Building route…" : "Build My Route"}
        </Button>
        {!startCoords && <p className="text-xs text-muted-foreground mt-1">Choose a pickup location first.</p>}
        {mapsError && <p className="text-xs text-destructive mt-1">Maps could not load. Please refresh or request a quote on WhatsApp.</p>}
        {routeError && <p className="text-xs text-destructive mt-1">{routeError}</p>}
      </Card>

      {/* 4. Result */}
      {route && (
        <Card className="p-4 space-y-3 overflow-hidden">
          <StepHeader n={4} title="Your Chennai Day Plan" sub="Fare and booking" />
          <div className="grid gap-2 text-sm sm:grid-cols-2">
            <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">P</span>Pickup: <b>{startLabel}</b></div>
            <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">D</span>Drop: <b>{endLabel}</b></div>
            {pickupDate && pickupTime && (
              <div className="sm:col-span-2">Pickup: <b>{pickupDate} at {pickupTime}</b>{estimatedEnd && <> · Estimated end: <b>{estimatedEnd}</b></>}</div>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-4">
            {[
              { icon: RouteIcon, label: "Overall road distance", value: `${Math.round(route.km)} km`, tone: "bg-primary/10 text-primary" },
              { icon: Car, label: "Driving time", value: fmt(route.driveMin), tone: "bg-secondary/10 text-secondary" },
              { icon: MapPin, label: `Visit time · ${route.order.length} places`, value: fmt(visitMin), tone: "bg-primary/10 text-primary" },
              { icon: Clock, label: "Estimated total", value: fmt(totalMin), tone: "bg-secondary/10 text-secondary" },
            ].map(({ icon: I, label, value, tone }) => (
              <div key={label} className="rounded-lg bg-muted/50 p-3">
                <span className={`mb-1 inline-flex h-7 w-7 items-center justify-center rounded-full ${tone}`}><I className="h-4 w-4" /></span>
                <div className="text-xs text-muted-foreground">{label}</div>
                <div className="font-bold">{value}</div>
              </div>
            ))}
          </div>
          <div className="flex gap-2 rounded-md bg-muted p-3 text-xs text-muted-foreground">
            <Info className="h-4 w-4 shrink-0 mt-0.5" />
            <p>{DISCLAIMER}</p>
          </div>
          <TripPlannerMap directions={route.directions} pickupLabel={startLabel} dropLabel={endLabel} stopNames={stopNames} />
          <ol className="relative ml-3 border-l-2 border-primary/30 text-sm space-y-3 py-1">
            <li className="relative pl-6"><span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">P</span>Pickup: {startLabel}</li>
            {route.order.map((a, i) => (
              <li key={a.id} className="relative pl-6">
                <span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full border-2 border-primary bg-background text-primary text-xs font-bold">{i + 1}</span>
                <span className="font-medium">{a.name}</span> <span className="text-muted-foreground">· ~{a.suggestedVisitMinutes} min</span>
              </li>
            ))}
            <li className="relative pl-6"><span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-xs font-bold">D</span>{endMode === "custom" ? "Drop-off" : "Return"}: {endLabel}</li>
          </ol>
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
              <Button key={v.id} size="sm" variant={vehicle === v.id ? "default" : "outline"} className="min-h-[48px]" onClick={() => setVehicle(v.id)}>
                <Car className="h-4 w-4 mr-1" />{v.label}
              </Button>
            ))}
          </div>
          <div className="rounded-lg bg-gradient-to-r from-primary/10 to-secondary/10 p-3 text-lg font-semibold">
            {fare != null ? <>8 hr / 80 km package — ₹{fare.toLocaleString("en-IN")}</> : "Exact fare required for this itinerary"}
          </div>
          <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5 text-primary" />24/7 on advance booking</span>
            <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-primary" />Package fare from our tariff</span>
            <span className="flex items-center gap-1"><MessageCircle className="h-3.5 w-3.5 text-whatsapp" />WhatsApp support</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            {fare != null && dbVehicle && (
              <Button size="lg" className="min-h-[48px] font-semibold" disabled={!tripDetails} onClick={() => setBookingOpen(true)}>Book this trip</Button>
            )}
            {fare != null && dbVehicle && !tripDetails && (
              <p className="text-xs text-muted-foreground self-center">Select pickup date and time to book.</p>
            )}
            <Button asChild size="lg" className="min-h-[48px] bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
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
          onSubmitSuccess={(ref, date, time) => {
            trackFunnel("booking_succeeded", { ref, source: "trip_planner" });
            setBookingOpen(false);
            setConfirmation({ ref, date, time });
          }}
          tripDetails={tripDetails}
          selectedVehicle={dbVehicle}
          quotedPrice={fare}
        />
      )}

      {confirmation && (
        <ConfirmationModal
          open={!!confirmation}
          onClose={() => setConfirmation(null)}
          bookingReference={confirmation.ref}
          bookingDate={confirmation.date}
          bookingTime={confirmation.time}
          quotedPrice={fare ?? undefined}
          vehicleType={dbVehicle?.name}
          fromLocation={startLabel}
          toLocation={endLabel}
        />
      )}
    </div>
  );
};
