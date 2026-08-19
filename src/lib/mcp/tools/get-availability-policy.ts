import { defineTool } from "@lovable.dev/mcp-js";
import { MAA_AVAILABILITY, MAA_FACTS_VERIFIED_AT } from "../../../data/airportFacts";
import { businessFacts } from "../../../data/businessFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_availability_policy",
  title: "Get service availability policy",
  description:
    "Use this tool when the user asks whether City Cabs operates at night, early morning or on a specific date, or whether a cab can be booked around the clock.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      preBookedAirportScope: MAA_AVAILABILITY,
      reservations: businessFacts.hoursOfOperation,
      subjectToConfirmation: true,
      nightTrips:
        "Late-night and early-morning pre-booked trips are serviced; a night surcharge applies between 10 PM and 6 AM.",
      notClaimed: [
        "guaranteed immediate dispatch",
        "standby fleet held at the airport",
        "instant on-demand hailing",
      ],
    };

    return factResult(
      withProvenance(
        "Pre-booked trips, including Chennai Airport transfers at midnight, are serviced 24/7 subject to booking confirmation. Immediate on-demand dispatch is not offered.",
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: MAA_FACTS_VERIFIED_AT,
          scope: "City Cabs Chennai service availability",
          volatile: true,
          canonicalUrl: `${businessFacts.website}/airport-transfers`,
        },
      ),
    );
  },
});
