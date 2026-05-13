import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, MapPin } from "lucide-react";
import { allRoutes, type RouteInfo } from "@/data/allRoutes";
import { chennaiPickupAreas } from "@/data/chennaiPickupAreas";

interface RelatedRoutesProps {
  currentTo: string;
  currentDistanceKm: number;
}

/**
 * Internal link booster: 5 distance-similar routes + 5 Chennai pickup areas.
 * Strengthens topical clustering for the drop taxi service across the site.
 */
const RelatedRoutes = ({ currentTo, currentDistanceKm }: RelatedRoutesProps) => {
  const related: RouteInfo[] = allRoutes
    .filter((r) => r.to.toLowerCase() !== currentTo.toLowerCase())
    .map((r) => ({ ...r, _delta: Math.abs(r.distance - currentDistanceKm) } as RouteInfo & { _delta: number }))
    .sort((a, b) => (a as any)._delta - (b as any)._delta)
    .slice(0, 5);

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
                // Route IDs already start with "chennai-" (e.g. "chennai-yercaud"),
                // so strip that prefix before building the URL — otherwise we
                // produce broken /chennai-to-chennai-yercaud-taxi links.
                const dest = r.id.replace(/^chennai-/, "");
                return (
                <li key={r.id}>
                  <Link
                    to={`/chennai-to-${dest}-taxi`}
                    className="flex items-center justify-between p-3 rounded-lg border hover:border-primary hover:bg-muted/30 transition-colors group"
                  >
                    <span className="font-medium group-hover:text-primary">
                      Chennai to {r.to} Taxi
                    </span>
                    <Badge variant="outline" className="text-xs">
                      ₹{r.sedanFare.min}+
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
              {chennaiPickupAreas.slice(0, 5).map((area) => (
                <li key={area.slug}>
                  <Link
                    to={`/${area.slug}`}
                    className="flex items-center justify-between p-3 rounded-lg border hover:border-primary hover:bg-muted/30 transition-colors group"
                  >
                    <span className="font-medium group-hover:text-primary">
                      Drop Taxi from {area.name}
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
