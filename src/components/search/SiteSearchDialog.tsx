import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, X, MapPin, Route as RouteIcon, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { allRoutes } from "@/data/allRoutes";
import { chennaiLocalities } from "@/data/chennaiLocalities";

type Item = { label: string; sub?: string; href: string; group: "Routes" | "Areas" | "Pages" };

const PAGES: Item[] = [
  ["Airport Transfers", "/airport-transfers", "Chennai Airport pickup & drop"],
  ["Tariff & Local Packages", "/tariff", "Per-km rates and hourly rentals"],
  ["All Services", "/services", "Outstation, airport, local, corporate"],
  ["All Routes", "/routes", "Outstation routes from Chennai"],
  ["One Way Cab", "/one-way-cab-chennai"],
  ["Round Trip Taxi", "/round-trip-taxi-chennai"],
  ["Tempo Traveller", "/tempo-traveller-chennai"],
  ["Corporate Cab", "/corporate-cab-chennai"],
  ["Luxury Car Rental", "/luxury-car-rental-chennai"],
  ["Night Taxi", "/night-taxi-chennai"],
  ["Wedding Car Hire", "/wedding-car-hire-chennai"],
  ["Sri City Cabs", "/sri-city"],
  ["Tamil Nadu Districts", "/tamil-nadu"],
  ["FAQ", "/faq"],
  ["Contact Us", "/contact"],
].map(([label, href, sub]) => ({ label, href, sub, group: "Pages" as const }));

const ROUTES: Item[] = allRoutes.map((r) => ({
  label: `${r.from} to ${r.to}`,
  sub: `${r.distanceDisplay} · Sedan from ₹${r.sedanFare.min.toLocaleString("en-IN")}`,
  href: `/chennai-to-${r.id.replace(/^chennai-/, "")}-taxi`,
  group: "Routes",
}));

const AREAS: Item[] = chennaiLocalities.map((l) => ({
  label: l.name,
  sub: "Chennai area cabs",
  href: `/chennai/${l.slug}`,
  group: "Areas",
}));

const ALL = [...PAGES, ...ROUTES, ...AREAS];
const PILLS = ["Bangalore", "Pondicherry", "Airport", "Tariff"];
const ICONS = { Routes: RouteIcon, Areas: MapPin, Pages: Sparkles };

export default function SiteSearchDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return ALL.filter((i) => `${i.label} ${i.sub ?? ""}`.toLowerCase().includes(t)).slice(0, 8);
  }, [q]);

  const go = (href: string) => {
    onOpenChange(false);
    setQ("");
    navigate(href);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[18%] translate-y-0 max-w-[calc(100%-2rem)] sm:max-w-lg rounded-2xl bg-background border-border/60 p-0 gap-0 shadow-xl shadow-primary/10 overflow-hidden [&>button]:hidden">
        <DialogTitle className="sr-only">Search City Cabs Chennai</DialogTitle>
        <DialogDescription className="sr-only">Find routes, fares, areas and services</DialogDescription>
        <div className="flex items-center gap-2 px-4 py-3 border-b border-border/60">
          <Search className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && results[0] && go(results[0].href)}
            placeholder="Search routes, areas, services…"
            aria-label="Search the website"
            className="flex-1 bg-transparent text-base border-0 outline-none shadow-none focus:outline-none focus-visible:outline-none focus:ring-0 focus-visible:ring-0 focus-visible:ring-offset-0 placeholder:text-muted-foreground/70"
          />
          <button
            type="button"
            onClick={() => (q ? setQ("") : onOpenChange(false))}
            aria-label={q ? "Clear search" : "Close search"}
            className="h-9 w-9 inline-flex items-center justify-center rounded-full text-muted-foreground hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {results.length === 0 ? (
          <div className="px-4 py-4">
            {q.trim().length >= 2 && (
              <p className="text-sm text-muted-foreground mb-3">No matches. Try one of these:</p>
            )}
            <div className="flex flex-wrap gap-2">
              {PILLS.map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setQ(p)}
                  className="min-h-9 px-3.5 rounded-full bg-primary/5 text-sm text-foreground/80 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <ul className="max-h-[50vh] overflow-y-auto py-1.5" role="listbox" aria-label="Search results">
            {results.map((r) => {
              const Icon = ICONS[r.group];
              return (
                <li key={r.href + r.label}>
                  <button
                    type="button"
                    onClick={() => go(r.href)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-primary/5 focus:bg-primary/5 outline-none"
                  >
                    <span className="h-8 w-8 shrink-0 rounded-full bg-muted inline-flex items-center justify-center">
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-medium truncate">{r.label}</span>
                      {r.sub && <span className="block text-xs text-muted-foreground truncate">{r.sub}</span>}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}
