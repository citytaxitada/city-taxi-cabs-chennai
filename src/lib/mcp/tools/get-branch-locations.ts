import { defineTool } from "@lovable.dev/mcp-js";
import { businessFacts } from "../../../data/businessFacts";
import { mcpServiceLocations } from "../serviceLocations";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_branch_locations",
  title: "Get branch and service locations",
  description:
    "Use this tool when the user asks where City Cabs Chennai has offices, branches or pickup points. Each entry states its own scope — head office, operations point, or service location — and is not upgraded to a legal branch without a source.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      count: mcpServiceLocations.length,
      locations: mcpServiceLocations,
      scopeNote:
        "Entries marked 'service location' are owner-provided operating points, not verified legal branches. No ownership, registration or operating-hours claim is made for them.",
    };

    return factResult(
      withProvenance(
        `City Cabs Chennai lists ${data.count} locations: head office in ${businessFacts.headquarters.locality}, plus operations and service locations at Gummidipoondi, Sri City, Tada, Ponneri and Chennai International Airport (MAA).`,
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs Chennai branch and service locations",
          confidence: "medium",
          canonicalUrl: `${businessFacts.website}/contact`,
          note: "Four of the six entries are owner-provided service locations pending an authoritative record.",
        },
      ),
    );
  },
});
