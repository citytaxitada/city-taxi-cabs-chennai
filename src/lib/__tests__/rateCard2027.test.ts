import { describe, it, expect } from "vitest";
import { calculateFare, LOCAL_PACKAGES, ROUNDTRIP_RATES, ONEWAY_RATES, AIRPORT_SLABS, isLocalQuoteOnly } from "@/lib/pricing";
import { CARD_FEE_RATE } from "@/data/paymentPolicy";
import { EDGE_AIRPORT_CRYSTA, EDGE_AIRPORT_TEMPO, EDGE_CARD_FEE_PERCENT, EDGE_RATES } from "../../../supabase/functions/_shared/canonicalRates";
import { CRYSTA_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { isAllInclusiveTrip } from "@/data/inclusionCopy";
import { isAllInclusiveTrip as edgeAllInclusive } from "../../../supabase/functions/_shared/inclusion";
import { computeCeiling } from "../../../supabase/functions/_shared/fareFloor";

const local = (vehicleType: string, packageKey: string) =>
  calculateFare({ serviceType: "local_package", vehicleType, distanceKm: 0, packageKey }).total;

describe("2027 rate card — owner-confirmed 27 Dec 2026", () => {
  it("SUV local packages", () => {
    const suv = ["4hr-40km", "5hr-50km", "6hr-60km", "7hr-70km", "8hr-80km", "9hr-90km", "10hr-100km", "11hr-110km", "12hr-120km"].map((k) => local("suv", k));
    expect(suv).toEqual([2000, 2350, 2700, 3050, 3300, 3650, 4000, 4350, 4700]);
  });

  it("Sedan 8 hr / 80 km stays ₹2,300", () => {
    expect(local("sedan", "8hr-80km")).toBe(2300);
  });

  it("Tempo Traveller over 8 hr is billed as the 12 hr package at ₹10,500", () => {
    expect(local("tempo", "8hr-80km")).toBe(7000);
    expect(local("tempo", "12hr-120km")).toBe(10500);
    for (const k of ["9hr-90km", "10hr-100km", "11hr-110km"]) {
      expect(LOCAL_PACKAGES[k].tempo).toBe(10500);
      expect(isLocalQuoteOnly("maxi_cab", k)).toBe(false);
      // The engine never returns less than a longer published package.
      expect(local("tempo", k)).toBe(10500);
    }
    expect(isLocalQuoteOnly("maxi_cab", "8hr-80km")).toBe(false);
    expect(isLocalQuoteOnly("suv", "9hr-90km")).toBe(false);
    expect(computeCeiling("halfday", "tempo", 0)).toBeGreaterThanOrEqual(10500);
  });

  it("Innova Crysta entry package is 4 hr / 40 km ₹2,500, not 5 hr / 50 km", () => {
    expect(CRYSTA_TARIFF_2026.packages[0]).toEqual({ key: "4hr-40km", hours: 4, km: 40, price: 2500 });
    expect(CRYSTA_TARIFF_2026.packages.some((p) => p.key === "5hr-50km")).toBe(false);
    expect(local("crysta", "4hr-40km")).toBe(2500);
    expect(local("crysta", "5hr-50km")).toBe(4300);
  });

  it("round-trip garage allowance: Sedan 0, SUV 10 km, Crysta 10 km", () => {
    expect(ROUNDTRIP_RATES.sedan.garageBufferKm).toBe(0);
    expect(ROUNDTRIP_RATES.suv.garageBufferKm).toBe(10);
    expect(ROUNDTRIP_RATES.crysta.garageBufferKm).toBe(10);
    expect(ROUNDTRIP_RATES.tempo.garageBufferKm).toBe(10);
    for (const vehicleType of ["suv", "crysta", "tempo"]) {
      expect(calculateFare({ serviceType: "outstation_roundtrip", vehicleType, distanceKm: 150, days: 1 }).billableKm).toBe(310);
    }
    expect(calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "sedan", distanceKm: 150, days: 1 }).billableKm).toBe(300);
    expect(calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "crysta", distanceKm: 150, days: 1 }).billableKm).toBe(310);
  });

  it("Chennai Airport or city → Vellore one-way is Sedan ₹2,800 / SUV ₹3,900 all-inclusive; Crysta stays on the tariff", () => {
    const sedan = pinnedFareFor("T Nagar, Chennai", "CMC Hospital, Vellore", "sedan", "outstation-oneway");
    expect(sedan).toMatchObject({ total: 2800, allInclusive: true, distanceKm: 140 });
    expect(pinnedFareFor("Chennai", "Vellore", "suv", "outstation-oneway")).toMatchObject({ total: 3900, allInclusive: true });
    expect(pinnedFareFor("Chennai Airport (MAA)", "Vellore", "sedan", "outstation-oneway")).toMatchObject({ total: 2800, allInclusive: true });
    expect(pinnedFareFor("Chennai Airport (MAA)", "Vellore", "suv", "airport-transfer")).toMatchObject({ total: 3900, allInclusive: true });
    expect(pinnedFareFor("Chennai", "Vellore", "crysta", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai", "Vellore", "tempo", "outstation-oneway")).toBeNull();
    // Forward leg only: not the return and not a round trip.
    expect(pinnedFareFor("Vellore", "Chennai", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai", "Vellore", "sedan", "outstation-roundtrip")).toBeNull();
  });

  const airport = (vehicleType: string, distanceKm: number) =>
    calculateFare({ serviceType: "airport_transfer", vehicleType, distanceKm }).total;

  it("Innova Crysta airport transfer follows the owner distance table", () => {
    const table: [number, number][] = [[10, 2500], [15, 2500], [20, 2500], [25, 2900], [30, 3200], [35, 3600], [40, 4300], [45, 4300], [50, 4700], [55, 4700], [60, 5400], [75, 6300], [120, 6300]];
    expect(AIRPORT_SLABS.crysta.map((s) => [s.maxKm, s.price])).toEqual(table);
    for (const [km, price] of table) expect(airport("crysta", km)).toBe(price);
    for (const s of EDGE_AIRPORT_CRYSTA) expect(airport("crysta", s.maxKm)).toBe(s.price);
  });

  it("Tempo Traveller airport transfer follows the owner distance table", () => {
    const table: [number, number][] = [[10, 3500], [15, 3500], [20, 3500], [25, 4000], [30, 4500], [35, 4500], [40, 5000], [45, 5000], [50, 5600], [55, 5600], [60, 6200], [75, 7700], [120, 7700]];
    expect(AIRPORT_SLABS.tempo.map((s) => [s.maxKm, s.price])).toEqual(table);
    for (const [km, price] of table) expect(airport("tempo", km)).toBe(price);
    for (const s of EDGE_AIRPORT_TEMPO) expect(airport("tempo", s.maxKm)).toBe(s.price);
  });

  it("Tempo Traveller is round trip only at ₹25/km, and a one-way search is billed as a round trip", () => {
    expect([ONEWAY_RATES.tempo.perKm, ROUNDTRIP_RATES.tempo.perKm, EDGE_RATES.oneWay.tempo, EDGE_RATES.roundTrip.tempo]).toEqual([25, 25, 25, 25]);
    const oneWay = calculateFare({ serviceType: "outstation_oneway", vehicleType: "tempo", distanceKm: 100 });
    expect(oneWay.autoRoundTrip).toBe(true);
    expect(oneWay.total).toBe((100 * 2 + 10) * 25 + 1000 + 400);
  });

  it("Innova Crysta one-way bills a 250 km minimum", () => {
    expect(ONEWAY_RATES.crysta.minBillableKm).toBe(250);
    expect(calculateFare({ serviceType: "outstation_oneway", vehicleType: "crysta", distanceKm: 100 }).billableKm).toBe(250);
  });

  it("card fee is 4% in the app and in the assistant rates", () => {
    expect(CARD_FEE_RATE).toBe(0.04);
    expect(EDGE_CARD_FEE_PERCENT).toBe(4);
  });

  it("booking confirmation and email agree on the Vellore inclusion note", () => {
    for (const fn of [isAllInclusiveTrip, edgeAllInclusive]) {
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_oneway", "sedan")).toBe(true);
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_oneway", "suv")).toBe(true);
      expect(fn("Chennai Airport (MAA)", "Vellore", "airport_transfer", "suv")).toBe(true);
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_oneway", "crysta")).toBe(false);
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_oneway", "Tempo Traveller")).toBe(false);
      expect(fn("Vellore", "Anna Nagar, Chennai", "outstation_oneway", "sedan")).toBe(false);
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_roundtrip", "sedan")).toBe(false);
    }
  });
});
