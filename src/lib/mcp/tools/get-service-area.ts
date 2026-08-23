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
    // `src/data/regionalAuthority.ts` is the authoritative coverage layer.
    // Operating states are derived from it, never from the business record, so
    // this tool cannot contradict the authority classification.
    const operatingStates = authority.regionalStates.map((s) => s.name);
    const dropOffOnly = destinationScopes.map((s) => ({
      state: s.state,
      serviceMode: s.serviceMode,
      allowedOriginStates: s.allowedOriginStates,
      originServiceStatus: s.originServiceStatus,
      localServiceStatus: s.localServiceStatus,
      note: s.note,
    }));
    const data = {
      primaryStates: operatingStates,
      namedServiceAreas: businessFacts.serviceAreas,
      namedServiceAreasNote:
        "Supporting business-record input. It never widens the authoritative coverage above.",
      dropOffOnlyDestinations: dropOffOnly,
      publishedOutstationDestinations: destinations,
      publishedDestinationCount: destinations.length,
      coverageStatement: `${destinations.length} published Chennai outstation destinations across ${operatingStates.join(", ")}.`,
      note: "Destination count is derived from the published route dataset, not a marketing estimate. Destinations outside this list may still be served on request as a custom quotation.",
      // Additive, backward-compatible authority classification. Geographic
      // scope only — fares, distances and inclusions remain in the canonical
      // commercial fact layer and are not restated here.
      serviceAuthority: authority,
    };


    return factResult(
      withProvenance(
        `City Cabs Chennai operates in ${operatingStates.join(", ")}, with ${destinations.length} published outstation destinations from Chennai. Kerala is served as an outbound drop-off destination only, from Tamil Nadu, Andhra Pradesh and Karnataka — there is no Kerala-origin or Kerala-local service.`,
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
