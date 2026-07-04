import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";

const TARIFF = {
  oneWay: {
    sedan: { perKm: 15, minKm: 130, minFare: 2450, driverBata: 500 },
    suv: { perKm: 22, minKm: 130, minFare: 3300, driverBata: 700 },
    maxiCab: { perKm: 24, minKm: 250, minFare: 6000, driverBata: 1000 },
  },
  roundTrip: {
    sedan: { perKm: 14, minKmPerDay: 250, driverBata: 500 },
    suv: { perKm: 18, minKmPerDay: 250, driverBata: 700 },
    maxiCab: { perKm: 24, minKmPerDay: 250, driverBata: 1000 },
  },
  local: {
    halfDay: { hours: 6, km: 60, sedan: 1800, suv: 1800 },
    fullDay: { hours: 12, km: 120, sedan: 3300, suv: 3300 },
    extraHour: 150,
  },
  airport: {
    sedanMin: 800,
    suvMin: 1500,
    outstationSedanPerKm: 15,
    outstationSuvPerKm: 22,
  },
  surcharges: {
    night: "10% between 10 PM – 6 AM",
    interstatePermit: "₹500–₹1,500 (if applicable)",
    tolls: "Actual as per highway tolls",
  },
} as const;

export default defineTool({
  name: "get_tariff",
  title: "Get tariff rates",
  description: "Return CabsChennai.in tariff rates for one-way, round-trip, local packages, and airport transfers.",
  inputSchema: {
    tripType: z
      .enum(["one_way", "round_trip", "local", "airport", "all"])
      .optional()
      .describe("Which tariff section to return. Defaults to 'all'."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ tripType }) => {
    const t = tripType ?? "all";
    const payload =
      t === "one_way" ? { oneWay: TARIFF.oneWay, surcharges: TARIFF.surcharges }
      : t === "round_trip" ? { roundTrip: TARIFF.roundTrip, surcharges: TARIFF.surcharges }
      : t === "local" ? { local: TARIFF.local }
      : t === "airport" ? { airport: TARIFF.airport, surcharges: TARIFF.surcharges }
      : TARIFF;

    return {
      content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
      structuredContent: payload,
    };
  },
});
