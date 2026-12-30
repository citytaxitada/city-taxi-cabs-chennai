import { PONDY_TEMPO, PONDY_TEMPO_SUMMARY } from "../../../data/pondyTempoFacts";
import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { businessFacts } from "../../../data/businessFacts";
import { agentDistanceText, fareSummary, resolveAgentFact, resolveCanonicalFact } from "../../../data/canonicalFacts";
import { SOURCES, provenance } from "../provenance";
import { RAMESWARAM_ROUTE_OPTIONS, RAMESWARAM_INCLUSION } from "../../../data/rameswaramFacts";

export default defineTool({
  name: "get_route_fare",
  title: "Get route fare estimate",
  description: "Get taxi and cab fare estimates (sedan, SUV, Innova Crysta, tempo/maxi cab) for a Chennai → destination one-way drop taxi route by destination name.",
  inputSchema: {
    destination: z.string().min(2).max(120).describe("Destination, optionally with origin, e.g. 'Pondicherry', 'Chennai Airport to Sri City', 'CMBT to Sri City', 'Gummidipoondi to Tada'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ destination }) => {
    // Canonical commercial fact layer — single authority for identity, URL,
    // distance, fare and inclusions. Never string-build a route URL here.
    const fact = resolveAgentFact(destination) ?? resolveCanonicalFact(destination);

    if (!fact) {
      return {
        content: [{
          type: "text",
          text: `No preset route found for "${destination}". Call +91 84282 97982 or WhatsApp for a custom quote.`,
        }],
        isError: true,
      };
    }

    const fares = fareSummary(fact);
    const result = {
      factId: fact.factId,
      ...(["CHENNAI_PONDICHERRY", "CHENNAI_AIRPORT_PONDICHERRY", "PONDICHERRY_CHENNAI"].includes(fact.routeId) ? {
        pondicherryTempo: { ...PONDY_TEMPO, allInclusive: true, description: PONDY_TEMPO_SUMMARY },
      } : {}),
      routeId: fact.routeId,
      ...(fact.routeId.startsWith("CHENNAI_RAMESWARAM") ? {
        routeOptions: RAMESWARAM_ROUTE_OPTIONS,
        routeSelectionRequired: true,
        routeInclusions: RAMESWARAM_INCLUSION,
      } : {}),
      route: `${fact.origin} → ${fact.destination}`,
      distance: agentDistanceText(fact),
      distanceKm: fact.distanceKm,
      distanceType: fact.distanceType,
      duration: fact.duration,
      destinationType: fact.destinationType,
      serviceType: fact.serviceType,
      fares: {
        sedan: fares.sedan.display,
        suv: fares.suv.display,
        crysta: fares.crysta.display,
        maxiCab: fares.tempo.display,
      },
      fareStatus: fares.sedan.fareStatus,
      fareDetail: fares,
      inclusions: fact.inclusions,
      status: fact.status,
      note:
        fares.sedan.fareStatus === "ESTIMATED"
          ? "Calculated estimate from the live City Cabs rate engine (distance × per-km + driver allowance + operational charges). Tolls, permits, parking and GST are extra. Not a fixed published fare."
          : fact.inclusions.tollIncluded && fact.inclusions.gstIncluded
            ? "Owner-published fixed fare, inclusive of all charges. No hidden charges."
            : "Owner-published fixed fare. Tolls, permits, parking and GST are extra.",
      bookingUrl: fact.canonicalUrl,
      whatsapp: businessFacts.whatsapp,
      provenance: provenance({
        source: SOURCES.cityCabs,
        verifiedAt: fact.lastVerified,
        scope: `${fact.origin} → ${fact.destination} ${fares.sedan.fareStatus === "PUBLISHED" ? "published" : "estimated"} fare`,
        confidence: fact.confidence,
        canonicalUrl: fact.canonicalUrl,
        ...(fact.status === "PENDING_VERIFICATION"
          ? { note: "One or more commercial values for this route are awaiting owner re-verification." }
          : {}),
      }),
    };

    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
    };
  },
});
