import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { allRoutes } from "../../../data/allRoutes";
import { businessFacts } from "../../../data/businessFacts";
import { SOURCES, provenance } from "../provenance";

export default defineTool({
  name: "get_route_fare",
  title: "Get route fare estimate",
  description: "Get fare estimates (sedan, SUV, maxi cab) for a Chennai → destination route by destination name.",
  inputSchema: {
    destination: z.string().min(2).describe("Destination city/town, e.g. 'Pondicherry', 'Tirupati', 'Bangalore'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ destination }) => {
    const q = destination.trim().toLowerCase();
    const match =
      allRoutes.find((r) => r.to.toLowerCase() === q) ||
      allRoutes.find((r) => r.to.toLowerCase().includes(q) || r.id.includes(q.replace(/\s+/g, "-")));

    if (!match) {
      return {
        content: [{
          type: "text",
          text: `No preset route found for "${destination}". Call +91 84282 97982 or WhatsApp for a custom quote.`,
        }],
        isError: true,
      };
    }

    const result = {
      route: `Chennai → ${match.to}`,
      distance: match.distanceDisplay,
      duration: match.duration,
      destinationType: match.destinationType,
      fares: {
        sedan: `₹${match.sedanFare.min}–₹${match.sedanFare.max}`,
        suv: `₹${match.suvFare.min}–₹${match.suvFare.max}`,
        maxiCab: `₹${match.maxiCabFare.min}–₹${match.maxiCabFare.max}`,
      },
      note: "Estimates include base fare + driver bata. Tolls, permits, parking extra.",
      bookingUrl: `https://cabschennai.in/chennai-to-${match.id}-taxi`,
      whatsapp: businessFacts.whatsapp,
      provenance: provenance({
        source: SOURCES.cityCabs,
        verifiedAt: businessFacts.lastVerified,
        scope: `Chennai → ${match.to} published fare estimate`,
        canonicalUrl: `https://cabschennai.in/chennai-to-${match.id}-taxi`,
      }),
    };

    return {
      content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
      structuredContent: result,
    };
  },
});
