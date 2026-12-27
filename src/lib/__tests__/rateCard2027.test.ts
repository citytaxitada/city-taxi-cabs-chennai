import { describe, it, expect } from "vitest";
import { calculateFare, LOCAL_PACKAGES, ROUNDTRIP_RATES, isLocalQuoteOnly } from "@/lib/pricing";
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

  it("Chennai → Vellore Sedan one-way is ₹2,800 all-inclusive; SUV and Crysta stay on the tariff", () => {
    const sedan = pinnedFareFor("T Nagar, Chennai", "CMC Hospital, Vellore", "sedan", "outstation-oneway");
    expect(sedan).toMatchObject({ total: 2800, allInclusive: true, distanceKm: 140 });
    expect(pinnedFareFor("Chennai", "Vellore", "suv", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai", "Vellore", "crysta", "outstation-oneway")).toBeNull();
    // Forward city leg only: not the return, not the airport, not a round trip.
    expect(pinnedFareFor("Vellore", "Chennai", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai Airport (MAA)", "Vellore", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai", "Vellore", "sedan", "outstation-roundtrip")).toBeNull();
  });

  it("booking confirmation and email agree on the Vellore inclusion note", () => {
    for (const fn of [isAllInclusiveTrip, edgeAllInclusive]) {
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_oneway", "sedan")).toBe(true);
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_oneway", "suv")).toBe(false);
      expect(fn("Vellore", "Anna Nagar, Chennai", "outstation_oneway", "sedan")).toBe(false);
      expect(fn("Anna Nagar, Chennai", "Vellore", "outstation_roundtrip", "sedan")).toBe(false);
    }
  });
});
