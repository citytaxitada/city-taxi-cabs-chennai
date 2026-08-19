import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { calculateFare, type FareVehicle } from "../../pricing";
import { businessFacts } from "../../../data/businessFacts";
import { SOURCES, factResult, withProvenance } from "../provenance";

const VEHICLES: { key: FareVehicle; label: string; seats: string }[] = [
  { key: "sedan", label: "Sedan (Etios / Dzire / Xcent)", seats: "4 passengers" },
  { key: "suv", label: "SUV (Innova / Ertiga / Xylo)", seats: "6–7 passengers" },
  { key: "crysta", label: "Innova Crysta (premium)", seats: "6–7 passengers" },
  { key: "tempo", label: "Tempo Traveller (12–14 seater)", seats: "12–14 passengers" },
];

export default defineTool({
  name: "compare_vehicle_options",
  title: "Compare vehicle options",
  description:
    "Use this tool when the user asks which vehicle types City Cabs offers, how many passengers each seats, or wants the fare for the same trip across vehicle types. Supply distanceKm and serviceType to get computed fares for each vehicle.",
  inputSchema: {
    distanceKm: z
      .number()
      .positive()
      .optional()
      .describe("Trip distance in km. When omitted, only fleet options and rates are returned."),
    serviceType: z
      .enum(["outstation_oneway", "outstation_roundtrip", "airport_transfer", "local_package"])
      .optional()
      .describe("Service type for the fare comparison. Defaults to outstation_oneway."),
    days: z.number().int().positive().optional().describe("Trip days for round-trip pricing."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ distanceKm, serviceType, days }) => {
    const service = serviceType ?? "outstation_oneway";

    const options = VEHICLES.map((v) => {
      const base = { vehicle: v.key, name: v.label, capacity: v.seats };
      if (!distanceKm) return base;
      const fare = calculateFare({
        serviceType: service,
        vehicleType: v.key,
        distanceKm,
        days,
      });
      return {
        ...base,
        totalFare: fare.total,
        totalFareDisplay: `₹${fare.total.toLocaleString("en-IN")}`,
        billableKm: fare.billableKm,
        perKm: fare.perKm,
        driverBata: fare.driverBata,
        effectiveTripType: fare.effectiveTripType,
        formula: fare.formula,
      };
    });

    const data = {
      serviceType: service,
      distanceKm: distanceKm ?? null,
      days: days ?? null,
      options,
      fleetSource: businessFacts.fleetTypes,
      exclusions: "Tolls, permits, state entry taxes and parking are extra and billed at actuals.",
      note: "Fares are computed by the same pricing engine used on cabschennai.in.",
    };

    return factResult(
      withProvenance(
        distanceKm
          ? `Fare comparison across sedan, SUV, Innova Crysta and tempo traveller for a ${distanceKm} km ${service.replace(/_/g, " ")} trip.`
          : "City Cabs operates sedan, SUV, Innova Crysta and 12–14 seater tempo traveller vehicles.",
        data,
        {
          source: SOURCES.cityCabs,
          verifiedAt: businessFacts.lastVerified,
          scope: "City Cabs fleet and computed fares",
          canonicalUrl: `${businessFacts.website}/tariff`,
        },
      ),
    );
  },
});
