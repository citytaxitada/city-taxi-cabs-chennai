import { useParams, Navigate } from "react-router-dom";
import RoutePageTemplate from "./RoutePageTemplate";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";

// Dynamic handler for /chennai-to-:dest-taxi pages.
// Reads route metadata from allRoutes.ts and unique content from routeContent.ts.
const DynamicRoutePage = () => {
  const { dest } = useParams<{ dest: string }>();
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
