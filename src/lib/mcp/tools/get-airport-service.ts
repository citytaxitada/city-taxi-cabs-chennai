import { defineTool } from "@lovable.dev/mcp-js";
import {
  AIRPORT_CHARGE_DISCLOSURE,
  MAA_AVAILABILITY,
  MAA_FACTS_VERIFIED_AT,
  MAA_FLIGHT_MONITORING,
  MAA_PICKUP_GUIDANCE,
  MAA_TERMINAL_SUMMARY,
} from "../../../data/airportFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_airport_service",
  title: "Get Chennai Airport transfer service facts",
  description:
    "Use this tool when the user asks whether City Cabs serves Chennai International Airport, what the airport taxi and cab transfer service covers, whether pre-booking is needed, or when airport trips run.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      airportName: "Chennai International Airport",
      airportCode: "MAA",
      serviceType: "Pre-booked airport transfers (pickup and drop)",
      preBookingRequired: true,
      serviceAvailability: MAA_AVAILABILITY,
      flightMonitoring: MAA_FLIGHT_MONITORING,
      chargePolicy: AIRPORT_CHARGE_DISCLOSURE,
      pickupGuidance: MAA_PICKUP_GUIDANCE,
      terminalSummary: MAA_TERMINAL_SUMMARY,
      scopeLimits: [
        "No guaranteed immediate dispatch or standby fleet is offered.",
        "No automatic flight adjustment or universal real-time flight tracking is claimed.",
        "Waiting time is not unlimited; it is agreed at booking.",
      ],
    };

    return factResult(
      withProvenance(
        "City Cabs provides pre-booked transfers to and from Chennai International Airport (MAA); pre-booked trips are serviced 24/7, subject to booking confirmation.",
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: MAA_FACTS_VERIFIED_AT,
          scope: "City Cabs Chennai airport transfer service at MAA",
          volatile: true,
          canonicalUrl: "https://cabschennai.in/airport-transfers",
          note: "Terminal and pickup facts inside this response originate with the Airports Authority of India; the service scope is a City Cabs operating policy.",
        },
      ),
    );
  },
});
