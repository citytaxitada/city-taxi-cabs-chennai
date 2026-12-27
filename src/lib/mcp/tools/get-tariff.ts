import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import {
  ONEWAY_RATES,
  ROUNDTRIP_RATES,
  AIRPORT_SLABS,
  LOCAL_PACKAGES,
} from "../../pricing";
import { businessFacts } from "../../../data/businessFacts";
import { SOURCES, provenance } from "../provenance";

const rateSummary = (r: typeof ONEWAY_RATES.sedan) => ({
  perKm: r.perKm,
  driverBata: r.driverBata,
  operationalCharges: r.margin,
  garageBufferKm: r.garageBufferKm,
  minBillableKm: r.minBillableKm,
  minKmPerDay: r.minKmPerDay,
});

const TARIFF = {
  oneWay: {
    formula:
      "billableKm × per-km + driver bata + operational charges. Sedan/SUV: minimum 130 km billable; Innova Crysta: minimum 250 km billable. Tempo Traveller is round trip only — a one-way request is priced as round-trip (distance × 2 + 10 km total garage).",
    sedan: rateSummary(ONEWAY_RATES.sedan),
    suv: rateSummary(ONEWAY_RATES.suv),
    crysta: rateSummary(ONEWAY_RATES.crysta),
    tempo: { ...rateSummary(ONEWAY_RATES.tempo), note: "Tempo is always billed as round-trip." },
  },
  roundTrip: {
    formula:
      "1 day: (distance × 2 + total buffer) × per-km + bata + operational. Multi-day: days × 250 km × per-km + bata × days + operational (250 km/day minimum).",
    sedan: rateSummary(ROUNDTRIP_RATES.sedan),
    suv: rateSummary(ROUNDTRIP_RATES.suv),
    crysta: rateSummary(ROUNDTRIP_RATES.crysta),
    tempo: rateSummary(ROUNDTRIP_RATES.tempo),
  },
  local: LOCAL_PACKAGES,
  localNote:
    "Local packages list Sedan, SUV and Tempo Traveller prices. Tempo Traveller bookings over 8 hours, including 9, 10 and 11 hours, are billed as the 12 hr / 120 km package at ₹10,500. Beyond 12 hr / 120 km requires a custom quotation. Innova Crysta and Hycross packages come from the premium tariff.",
  airport: AIRPORT_SLABS,
  surcharges: {
    night: "No night surcharge on airport transfers or local packages. Outstation round trips only: pickup or drop 23:00–05:00 may attract a driver allowance confirmed in the quotation; all-inclusive fares unchanged",
    interstatePermit:
      "Interstate permit charges, state entry taxes and border taxes are extra and billed at actuals (not included in the quoted fare).",
    tolls: "Actual highway toll receipts collected from customer",
  },
} as const;

export default defineTool({
  name: "get_tariff",
  title: "Get tariff rates",
  description:
    "Return CabsChennai.in taxi and cab tariff rates for one-way drop taxi, round-trip, local packages, and airport transfers. Numbers match the on-site fare engine.",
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
      : t === "local" ? { local: TARIFF.local, localNote: TARIFF.localNote }
      : t === "airport" ? { airport: TARIFF.airport, surcharges: TARIFF.surcharges }
      : TARIFF;

    const withMeta = {
      ...payload,
      provenance: provenance({
        source: SOURCES.cityCabs,
        verifiedAt: businessFacts.lastVerified,
        scope: "City Cabs Chennai published tariff",
        canonicalUrl: `${businessFacts.website}/tariff`,
      }),
    };

    return {
      content: [{ type: "text", text: JSON.stringify(withMeta, null, 2) }],
      structuredContent: withMeta,
    };
  },
});
