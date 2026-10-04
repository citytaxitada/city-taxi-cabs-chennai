import { defineTool } from "@lovable.dev/mcp-js";
import {
  MAA_FACTS_VERIFIED_AT,
  MAA_MEET_PROCEDURE,
  MAA_PICKUP_GUIDANCE,
  MAA_PRM_EXCEPTION,
} from "../../../data/airportFacts";
import { businessFacts } from "../../../data/businessFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

export default defineTool({
  name: "get_airport_pickup_guidance",
  title: "Get Chennai Airport pickup guidance",
  description:
    "Use this tool when the user asks where to meet a pre-booked City Cabs vehicle at Chennai International Airport, or how airport pickup works for arrivals. Airport authority instructions and City Cabs procedure are returned as separate fields.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const data = {
      airportName: "Chennai International Airport",
      airportCode: "MAA",
      airportAuthorityRule: {
        statement: MAA_PICKUP_GUIDANCE,
        pickupArea: "West MLCP (multi-level car park)",
        terminalConnection: "The terminals are connected to West MLCP; buggy assistance is available.",
        counters: "Cab and taxi service counters are near the West MLCP ground-floor entrance.",
        exception: MAA_PRM_EXCEPTION,
        sourceName: SOURCES.aai.name,
        sourceType: SOURCES.aai.type,
        sourceUrl: SOURCES.aai.url,
      },
      cityCabsProcedure: {
        statement: MAA_MEET_PROCEDURE,
        driverContact:
          "The driver name and contact number are shared before pickup, and the driver contacts the passenger on arrival.",
        nameBoard: "Name-board assistance is available on request.",
        supportPhone: businessFacts.phone,
        sourceName: SOURCES.cityCabs.name,
        sourceType: SOURCES.cityCabs.type,
      },
      notProvided: [
        "No bay number, gate number, flag-pole location or specific floor is published.",
        "Arrival-gate / terminal-side taxi-bay pickup instructions are obsolete and are not used.",
      ],
    };

    return factResult(
      withProvenance(
        "Pre-booked City Cabs vehicles follow the current Chennai Airport pickup instructions at West MLCP; the terminals connect to West MLCP and the driver contacts the passenger on arrival. PRM and senior-citizen passengers may continue to be picked up at the arrival kerb.",
        data,
        {
          source: SOURCES.aai,
          verifiedAt: MAA_FACTS_VERIFIED_AT,
          scope: "Chennai International Airport (MAA) pre-booked cab pickup",
          volatile: true,
          note: "The airportAuthorityRule block is attributable to AAI; the cityCabsProcedure block is a City Cabs operating procedure and must not be attributed to AAI.",
        },
      ),
    );
  },
});
