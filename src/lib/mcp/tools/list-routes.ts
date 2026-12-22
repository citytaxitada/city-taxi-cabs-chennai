import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { allRoutes, type DestinationType, type DistanceRange } from "../../../data/allRoutes";
import { businessFacts } from "../../../data/businessFacts";
import { fareSummary, resolveCanonicalFact } from "../../../data/canonicalFacts";
import { SOURCES, provenance } from "../provenance";
import { RAMESWARAM_ROUTE_OPTIONS } from "../../../data/rameswaramFacts";

export default defineTool({
  name: "list_routes",
  title: "List outstation routes",
  description: "List Chennai outstation taxi and cab routes with optional filtering by destination type or distance range.",
  inputSchema: {
    destinationType: z
      .enum(["pilgrimage", "beach", "hillstation", "city", "industrial"])
      .optional()
      .describe("Filter by destination type."),
    distanceRange: z
      .enum(["short", "medium", "long", "verylong"])
      .optional()
      .describe("short=0-100km, medium=100-200km, long=200-400km, verylong=400+km."),
    limit: z.number().int().positive().optional().describe("Max routes to return (default 25)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ destinationType, distanceRange, limit }) => {
    const inRange = (km: number, r?: DistanceRange) =>
      !r ||
      (r === "short" && km <= 100) ||
      (r === "medium" && km > 100 && km <= 200) ||
      (r === "long" && km > 200 && km <= 400) ||
      (r === "verylong" && km > 400);

    const filtered = allRoutes
      .filter((r) => (!destinationType || r.destinationType === (destinationType as DestinationType)))
      .filter((r) => inRange(r.distance, distanceRange as DistanceRange | undefined))
      .slice(0, limit ?? 25)
      // Canonical commercial fact layer supplies fare + URL. Never string-build
      // a route URL from an id (that produced /chennai-to-chennai-*-taxi).
      .map((r) => {
        const fact = resolveCanonicalFact(r.id);
        const fares = fact ? fareSummary(fact) : null;
        return {
          routeId: fact?.routeId ?? null,
          ...(r.id === "chennai-rameswaram" ? { routeOptions: RAMESWARAM_ROUTE_OPTIONS, allInclusive: true } : {}),
          route: `Chennai → ${r.to}`,
          distance: fact ? `${fact.distanceKm} km` : r.distanceDisplay,
          duration: r.duration,
          type: r.destinationType,
          sedanFare: fares?.sedan.display ?? null,
          suvFare: fares?.suv.display ?? null,
          fareStatus: fares?.sedan.fareStatus ?? null,
          url: fact?.canonicalUrl ?? null,
        };
      })
      .filter((r) => r.url !== null);

    return {
      content: [{ type: "text", text: JSON.stringify(filtered, null, 2) }],
      structuredContent: {
        count: filtered.length,
        routes: filtered,
        provenance: provenance({
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs published outstation route dataset",
          canonicalUrl: `${businessFacts.website}/routes`,
        }),
      },
    };
  },
});
