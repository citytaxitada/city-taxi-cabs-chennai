import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin } from "lucide-react";
import { allRoutes, type RouteInfo } from "@/data/allRoutes";
import { chennaiPickupAreas } from "@/data/chennaiPickupAreas";

interface RelatedRoutesProps {
  currentTo: string;
  currentDistanceKm: number;
}

// Stable per-session shuffle nonce that rotates every 10 minutes. Keeps the
// rendered set stable within a render pass (no layout shift) while ensuring
// a different mix on the next visit or page refresh after the window.
const SHUFFLE_WINDOW_MS = 10 * 60 * 1000;
const getShuffleNonce = (): number => {
  if (typeof window === "undefined") return 0;
  try {
    const raw = sessionStorage.getItem("cc_related_nonce");
    if (raw) {
      const [n, t] = raw.split(":").map(Number);
      if (Date.now() - t < SHUFFLE_WINDOW_MS) return n;
    }
    const next = Math.floor(Math.random() * 1e9);
    sessionStorage.setItem("cc_related_nonce", `${next}:${Date.now()}`);
    return next;
  } catch {
    return Math.floor(Math.random() * 1e9);
  }
};

// Seeded shuffle so renders are deterministic per nonce.
const seededShuffle = <T,>(arr: T[], seed: number): T[] => {
  const out = [...arr];
  let s = seed || 1;
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
};

/**
 * Internal link booster: 5 distance-similar routes + 5 Chennai pickup areas.
 * Pool is widened to the 12 nearest routes / all pickup areas, then shuffled
 * with a 10-min session nonce so the same visitor sees a fresh mix each visit
 * without thrashing layout within a single page view.
 */
const RelatedRoutes = ({ currentTo, currentDistanceKm }: RelatedRoutesProps) => {
  const nonce = useMemo(getShuffleNonce, []);

  const related: RouteInfo[] = useMemo(() => {
    const pool = allRoutes
      .filter((r) => r.to.toLowerCase() !== currentTo.toLowerCase())
      .map((r) => ({ ...r, _delta: Math.abs(r.distance - currentDistanceKm) } as RouteInfo & { _delta: number }))
      .sort((a, b) => (a as any)._delta - (b as any)._delta)
      .slice(0, 12);
    return seededShuffle(pool, nonce).slice(0, 5);
  }, [currentTo, currentDistanceKm, nonce]);

  const pickups = useMemo(
    () => seededShuffle(chennaiPickupAreas, nonce + 1).slice(0, 5),
    [nonce],
  );

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Related Routes */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
              <ArrowRight className="h-5 w-5 text-primary" />
              Other Popular Drop Taxi Routes
            </h2>
            <ul className="space-y-2">
              {related.map((r) => {
                const dest = r.id.replace(/^chennai-/, "");
                return (
                  <li key={r.id}>
                    <Link
                      to={`/chennai-to-${dest}-taxi`}
                      className="flex items-center justify-between p-3 rounded-lg border hover:border-primary hover:bg-muted/30 transition-colors group"
                      title={`Book Chennai to ${r.to} one-way drop taxi from ₹${r.sedanFare.min}`}
                    >
                      <span className="font-medium group-hover:text-primary">
                        Book Chennai to {r.to} taxi
                      </span>
                      <Badge variant="outline" className="text-xs">
                        from ₹{r.sedanFare.min}
                      </Badge>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Pickup Areas */}
          <div>
            <h2 className="text-xl md:text-2xl font-bold mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Pickup From Chennai Localities
            </h2>
            <ul className="space-y-2">
              {pickups.map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/${area.slug}`}
                    className="flex items-center justify-between p-3 rounded-lg border hover:border-primary hover:bg-muted/30 transition-colors group"
                    title={`Reserve a one-way drop taxi pickup from ${area.name}, Chennai`}
                  >
                    <span className="font-medium group-hover:text-primary">
                      Reserve drop taxi from {area.name}
                    </span>
                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RelatedRoutes;
