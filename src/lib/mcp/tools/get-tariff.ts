import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import {
  ONEWAY_RATES,
  ROUNDTRIP_RATES,
  AIRPORT_SLABS,
  LOCAL_PACKAGES,
} from "../../pricing";

const TARIFF = {
  oneWay: {
    formula: "distance × per-km + driver bata + toll estimate (Tempo adds 30 km dead-mileage)",
    sedan: { perKm: ONEWAY_RATES.sedan.perKm, driverBata: ONEWAY_RATES.sedan.driverBata, tollEstimate: ONEWAY_RATES.sedan.toll },
    suv: { perKm: ONEWAY_RATES.suv.perKm, driverBata: ONEWAY_RATES.suv.driverBata, tollEstimate: ONEWAY_RATES.suv.toll },
    tempo: { perKm: ONEWAY_RATES.tempo.perKm, driverBata: ONEWAY_RATES.tempo.driverBata, tollEstimate: ONEWAY_RATES.tempo.toll, deadMileageKm: 30 },
  },
  roundTrip: {
    formula:
      "Single day: (distance + buffer) × 2 × per-km + bata + toll. Multi-day: days × 250 km × per-km + bata × days + toll (250 km/day minimum).",
    sedan: { perKm: ROUNDTRIP_RATES.sedan.perKm, driverBata: ROUNDTRIP_RATES.sedan.driverBata, tollEstimate: ROUNDTRIP_RATES.sedan.toll, oneDayBufferKm: ROUNDTRIP_RATES.sedan.buffer, minKmPerDay: 250 },
    suv: { perKm: ROUNDTRIP_RATES.suv.perKm, driverBata: ROUNDTRIP_RATES.suv.driverBata, tollEstimate: ROUNDTRIP_RATES.suv.toll, oneDayBufferKm: ROUNDTRIP_RATES.suv.buffer, minKmPerDay: 250 },
    tempo: { perKm: ROUNDTRIP_RATES.tempo.perKm, driverBata: ROUNDTRIP_RATES.tempo.driverBata, tollEstimate: ROUNDTRIP_RATES.tempo.toll, oneDayBufferKm: ROUNDTRIP_RATES.tempo.buffer, minKmPerDay: 250 },
  },
  local: LOCAL_PACKAGES,
  airport: AIRPORT_SLABS,
  surcharges: {
    night: "10% between 10 PM – 6 AM",
    interstatePermit: "Verify state permit & border tax before booking (billed at actuals, not in quoted fare)",
    tolls: "Actual highway toll receipts collected from customer",
  },
} as const;

export default defineTool({
  name: "get_tariff",
  title: "Get tariff rates",
  description:
    "Return CabsChennai.in tariff rates for one-way, round-trip, local packages, and airport transfers. All numbers match the on-site fare engine.",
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
