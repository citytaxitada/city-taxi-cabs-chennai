import { useParams, Link } from "react-router-dom";
import RoutePageTemplate from "./RoutePageTemplate";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";
import Header from "@/components/Header";
import SEOHead from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertTriangle } from "lucide-react";

interface DynamicRoutePageProps {
  /** Optional explicit destination slug (e.g. "vellore"). When omitted, falls back to useParams. */
  destOverride?: string;
}

interface NotFoundProps {
  routeId: string;
  inAllRoutes: boolean;
  inContentMap: boolean;
}

const RouteNotFound = ({ routeId, inAllRoutes, inContentMap }: NotFoundProps) => {
  const reason = !inAllRoutes && !inContentMap
    ? "missing from both allRoutes and routeContentMap"
    : !inAllRoutes
      ? "missing from allRoutes"
      : "missing from routeContentMap";

  return (
    <>
      <SEOHead path="/routes" noIndex />
      <Header />
      <main className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        <Card className="max-w-lg w-full border-destructive/40">
          <CardHeader className="text-center">
            <div className="mx-auto mb-2 h-12 w-12 rounded-full bg-destructive/10 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6 text-destructive" aria-hidden />
            </div>
            <CardTitle>Route not found</CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-muted-foreground">
              We couldn't load the page for this route. Please pick another destination.
            </p>
            <div className="text-xs font-mono bg-muted rounded p-3 text-left">
              <div><span className="text-muted-foreground">routeId:</span> {routeId}</div>
              <div><span className="text-muted-foreground">reason:</span> {reason}</div>
            </div>
            <Button asChild>
              <Link to="/routes">Browse all routes</Link>
            </Button>
          </CardContent>
        </Card>
      </main>
    </>
  );
};

// Dynamic handler for /chennai-to-{dest}-taxi pages.
// React Router v6 cannot match partial-segment params, so App.tsx registers each route
// explicitly and passes destOverride. The useParams fallback is kept for safety.
const DynamicRoutePage = ({ destOverride }: DynamicRoutePageProps = {}) => {
  const params = useParams<{ dest: string }>();
  const dest = destOverride ?? params.dest;

  if (!dest) {
    console.warn("[DynamicRoutePage] No destination provided");
    return <RouteNotFound routeId="(none)" inAllRoutes={false} inContentMap={false} />;
  }

  const routeId = `chennai-${dest}`;
  const route = allRoutes.find((r) => r.id === routeId);
  const content = routeContentMap[routeId];

  if (!route || !content) {
    const inAllRoutes = !!route;
    const inContentMap = !!content;
    console.warn("[DynamicRoutePage] Missing route", { routeId, inAllRoutes, inContentMap });
    return <RouteNotFound routeId={routeId} inAllRoutes={inAllRoutes} inContentMap={inContentMap} />;
  }

  const fmt = (n: number) => n.toLocaleString("en-IN");

  return (
    <RoutePageTemplate
      from={route.from}
      to={route.to}
      distance={route.distanceDisplay}
      duration={route.duration}
      sedanFare={fmt(route.sedanFare.min)}
      suvFare={fmt(route.suvFare.min)}
      maxiCabFare={fmt(route.maxiCabFare.min)}
      tollCharges={content.tollCharges}
      permitCharges={content.permitCharges}
      highlights={content.highlights}
      faqs={content.faqs}
      popularStops={content.popularStops}
      bestTimeToTravel={content.bestTimeToTravel}
      routeDescription={content.routeDescription}
      slug={`chennai-to-${dest}-taxi`}
      metaTitle={route.metaTitle}
      metaDescription={route.metaDescription}
    />
  );
};

export default DynamicRoutePage;
