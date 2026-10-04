import { defineTool } from "@lovable.dev/mcp-js";
import {
  AIRPORT_CHARGE_DISCLOSURE,
  MAA_AVAILABILITY,
  MAA_FACTS_VERIFIED_AT,
  MAA_FLIGHT_MONITORING,
  MAA_MEET_PROCEDURE,
} from "../../../data/airportFacts";
import { businessFacts } from "../../../data/businessFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_airport_operating_policy",
  title: "Get Chennai Airport operating policy",
  description:
    "Use this tool when the user asks how a City Cabs Chennai Airport booking works end to end — booking, confirmation, driver contact, name board, availability, flight monitoring and how extra charges are disclosed.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      preBookedService:
        "Chennai Airport trips are pre-booked; the trip is scheduled in advance rather than hailed on arrival.",
      availability: MAA_AVAILABILITY,
      flightMonitoring: MAA_FLIGHT_MONITORING,
      bookingProcedure: [
        `Book by phone or WhatsApp on ${businessFacts.phone}, by email at ${businessFacts.email}, or through ${businessFacts.website}.`,
        "Provide pickup point, drop point, date, time and passenger count.",
        "For airport pickups, provide flight details so flight monitoring can be applied where applicable.",
        "The booking is confirmed by City Cabs before the trip is serviced.",
      ],
      driverContactProcedure: MAA_MEET_PROCEDURE,
      nameBoardProcedure: "Name-board assistance is available on request.",
      chargeDisclosurePolicy: AIRPORT_CHARGE_DISCLOSURE,
      notClaimed: [
        "guaranteed immediate dispatch",
        "standby fleet",
        "automatic flight adjustment",
        "universal real-time flight tracking",
        "unlimited airport waiting",
      ],
    };

    return factResult(
      withProvenance(
        "Chennai Airport trips are pre-booked and confirmed in advance; pre-booked trips are serviced 24/7 subject to confirmation, flight monitoring applies to applicable pre-booked airport bookings using customer-provided flight details, and any applicable airport charge is disclosed in the quotation.",
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: MAA_FACTS_VERIFIED_AT,
          scope: "City Cabs Chennai airport operating policy",
          volatile: true,
          canonicalUrl: "https://cabschennai.in/airport-transfers",
        },
      ),
    );
  },
});
