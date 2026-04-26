import { useParams, Navigate } from "react-router-dom";
import RoutePageTemplate from "./RoutePageTemplate";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";

interface DynamicRoutePageProps {
  /** Optional explicit destination slug (e.g. "vellore"). When omitted, falls back to useParams. */
  destOverride?: string;
}

// Dynamic handler for /chennai-to-{dest}-taxi pages.
// React Router v6 cannot match partial-segment params, so App.tsx registers each route
// explicitly and passes destOverride. The useParams fallback is kept for safety.
const DynamicRoutePage = ({ destOverride }: DynamicRoutePageProps = {}) => {
  const params = useParams<{ dest: string }>();
  const dest = destOverride ?? params.dest;
  if (!dest) return <Navigate to="/routes" replace />;

  const routeId = `chennai-${dest}`;
  const route = allRoutes.find((r) => r.id === routeId);
  const content = routeContentMap[routeId];

  if (!route || !content) return <Navigate to="/routes" replace />;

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
    />
  );
};

export default DynamicRoutePage;
