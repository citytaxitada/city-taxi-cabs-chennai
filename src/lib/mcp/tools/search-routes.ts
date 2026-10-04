import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { allRoutes } from "../../../data/allRoutes";
import { businessFacts } from "../../../data/businessFacts";
import { fareSummary, resolveCanonicalFact } from "../../../data/canonicalFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

/** Strip origin phrasing so "Chennai Airport to Sri City" resolves to "sri city". */
function extractDestination(query: string): string {
  let q = query.toLowerCase().trim();
  q = q.replace(/[?.!]+$/g, "");
  q = q.replace(/^(what\s+is\s+the\s+|whats\s+the\s+|how\s+much\s+is\s+(a\s+)?)/, "");
  q = q.replace(/\b(taxi|cab|fare|price|rate|cost|drop|one\s*way|oneway|round\s*trip)\b/g, " ");
  const toMatch = q.match(/\bto\s+(.+)$/);
  if (toMatch) q = toMatch[1];
  q = q.replace(/\b(chennai\s+airport|maa\s+airport|airport|chennai|from)\b/g, " ");
  q = q.replace(/\bpuducherry\b/g, "pondicherry");
  q = q.replace(/\bbengaluru\b/g, "bangalore");
  return q.replace(/\s+/g, " ").trim();
}

export default defineTool({
  name: "search_routes",
  title: "Search outstation routes",
  description:
    "Use this tool when the user names a trip in natural language, such as 'Chennai Airport to Sri City' or 'Chennai to Pondicherry', and you need the matching published City Cabs routes with distance, duration and fare range.",
  inputSchema: {
    query: z
      .string()
      .min(2)
      .describe("Natural-language trip phrase, e.g. 'Chennai Airport to Tada' or 'Pondicherry'."),
    limit: z.number().int().positive().max(25).optional().describe("Max results (default 5)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ query, limit }) => {
    const needle = extractDestination(query);
    const slug = needle.replace(/\s+/g, "-");

    const scored = allRoutes
      .map((r) => {
        const to = r.to.toLowerCase();
        let score = 0;
        if (needle && to === needle) score = 100;
        else if (needle && to.startsWith(needle)) score = 80;
        else if (needle && to.includes(needle)) score = 60;
        else if (needle && needle.includes(to)) score = 55;
        else if (slug && r.id.includes(slug)) score = 50;
        return { r, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit ?? 5)
      // Canonical commercial fact layer is the authority for fare + URL.
      .map(({ r }) => {
        const fact = resolveCanonicalFact(r.id);
        const fares = fact ? fareSummary(fact) : null;
        return {
          route: `${r.from} → ${r.to}`,
          routeId: fact?.routeId ?? r.id,
          distance: fact ? `${fact.distanceKm} km` : r.distanceDisplay,
          duration: r.duration,
          destinationType: r.destinationType,
          fares: {
            sedan: fares?.sedan.display ?? null,
            suv: fares?.suv.display ?? null,
            maxiCab: fares?.tempo.display ?? null,
          },
          fareStatus: fares?.sedan.fareStatus ?? null,
          url: fact?.canonicalUrl ?? null,
        };
      })
      .filter((r) => r.url !== null);

    const data = {
      query,
      interpretedDestination: needle || null,
      count: scored.length,
      routes: scored,
      ...(scored.length === 0
        ? {
            fallback: `No published route matched. A custom quotation is available on ${businessFacts.phone} or ${businessFacts.email}.`,
          }
        : {}),
      note: "Airport pickups use the same outstation route pricing; the pickup point differs, not the route.",
    };

    return factResult(
      withProvenance(
        scored.length
          ? `${scored.length} published City Cabs route(s) match "${query}".`
          : `No published City Cabs route matches "${query}"; a custom quotation is available.`,
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs published outstation route dataset",
          canonicalUrl: `${businessFacts.website}/routes`,
        },
      ),
    );
  },
});
