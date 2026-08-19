import { defineTool } from "@lovable.dev/mcp-js";
import { MAA_FACTS_VERIFIED_AT, MAA_FLIGHT_MONITORING } from "../../../data/airportFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_flight_monitoring_policy",
  title: "Get flight monitoring policy",
  description:
    "Use this tool when the user asks whether City Cabs tracks or monitors flights, or what happens to an airport pickup if a flight is delayed.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      statement: MAA_FLIGHT_MONITORING,
      appliesTo: "Applicable pre-booked Chennai Airport bookings",
      inputRequired: "Flight details provided by the customer at booking",
      guarantee: false,
      notClaimed: [
        "universal real-time flight tracking",
        "automatic fare or schedule adjustment",
        "unlimited waiting time on delay",
      ],
      onDelay:
        "Where flight monitoring applies, the pickup is coordinated using the flight details provided; the operations desk and the driver stay contactable on the shared number.",
    };

    return factResult(
      withProvenance(MAA_FLIGHT_MONITORING, data, {
        source: SOURCES.cityCabs,
        verifiedAt: MAA_FACTS_VERIFIED_AT,
        scope: "City Cabs Chennai flight monitoring for pre-booked airport bookings",
        volatile: true,
        canonicalUrl: "https://cabschennai.in/airport-transfers",
      }),
    );
  },
});
