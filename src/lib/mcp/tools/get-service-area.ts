import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts } from "../../../data/businessFacts";
import { allRoutes } from "../../../data/allRoutes";
import { regionalAuthoritySummary, destinationScopes } from "../../../data/regionalAuthority";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_service_area",
  title: "Get service area coverage",
  description:
    "Use this tool when the user asks which cities, districts or states City Cabs Chennai serves, or whether a particular destination is covered.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const destinations = Array.from(new Set(allRoutes.map((r) => r.to))).sort();
    const authority = regionalAuthoritySummary();
    const data = {
      primaryStates: businessFacts.primaryStates,
      namedServiceAreas: businessFacts.serviceAreas,
      publishedOutstationDestinations: destinations,
      publishedDestinationCount: destinations.length,
      coverageStatement: `${destinations.length} published Chennai outstation destinations across ${businessFacts.primaryStates.join(", ")}.`,
      note: "Destination count is derived from the published route dataset, not a marketing estimate. Destinations outside this list may still be served on request as a custom quotation.",
      // Additive, backward-compatible authority classification. Geographic
      // scope only — fares, distances and inclusions remain in the canonical
      // commercial fact layer and are not restated here.
      serviceAuthority: authority,
    };


    return factResult(
      withProvenance(
        `City Cabs Chennai serves ${businessFacts.primaryStates.join(", ")}, with ${destinations.length} published outstation destinations from Chennai.`,
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai geographic coverage",
          canonicalUrl: `${businessFacts.website}/routes`,
        },
      ),
    );
  },
});
