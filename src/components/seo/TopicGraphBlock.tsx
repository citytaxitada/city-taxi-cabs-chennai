import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Network } from "lucide-react";
import type { TopicGraph } from "@/data/topicGraph";

/**
 * Topic Graph Block — Phase 1 SEO/AEO v3 (Section I).
 *
 * Renders the contextual internal-link surfaces produced by topicGraph.ts.
 * Helps users + crawlers traverse the site by topic affinity rather than
 * repeated "Book Now" anchors.
 */
export default function TopicGraphBlock({ graph, title = "Related Pages & Nearby Topics" }: { graph: TopicGraph; title?: string }) {
  const groups: Array<{ label: string; links: typeof graph.nearbyRoutes }> = [
    { label: "Nearby Routes", links: graph.nearbyRoutes },
    { label: "Nearby Districts", links: graph.nearbyDistricts },
    { label: "Airports", links: graph.nearbyAirports },
    { label: "Round Trips", links: graph.popularRoundTrips },
    { label: "Guides", links: graph.recentGuides },
  ].filter((g) => g.links.length > 0);

  if (groups.length === 0 && !graph.parent) return null;

  return (
    <section aria-labelledby="topic-graph-heading" className="container px-4 py-6 md:py-8">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle id="topic-graph-heading" className="text-base flex items-center gap-2">
            <Network className="w-4 h-4 text-primary" aria-hidden />
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {graph.parent && (
            <div className="text-xs text-muted-foreground">
              ↑ <Link to={graph.parent.href} className="text-primary hover:underline">{graph.parent.label}</Link>
            </div>
          )}
          {groups.map((g) => (
            <div key={g.label}>
              <div className="text-xs uppercase tracking-wide text-muted-foreground mb-1">{g.label}</div>
              <ul className="flex flex-wrap gap-x-3 gap-y-1 text-sm">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link to={l.href} className="text-primary hover:underline">
                      {l.label}
                    </Link>
                    {l.hint && <span className="text-muted-foreground text-xs ml-1">({l.hint})</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  );
}
