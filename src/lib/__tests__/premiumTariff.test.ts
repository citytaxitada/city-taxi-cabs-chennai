import { describe, it, expect } from "vitest";
import { calculateFare, ONEWAY_RATES, ROUNDTRIP_RATES, AIRPORT_SLABS } from "@/lib/pricing";
import { CRYSTA_TARIFF_2026, HYCROSS_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { TARIFF_HERO } from "@/data/tariffHero";

describe("Crysta / Hycross 2026 canonical tariff", () => {
  it("engine Crysta rows derive from the canonical tariff", () => {
    expect(ONEWAY_RATES.crysta.perKm).toBe(21);
    expect(ROUNDTRIP_RATES.crysta.perKm).toBe(21);
    expect(ROUNDTRIP_RATES.crysta.driverBata).toBe(600);
    expect(ROUNDTRIP_RATES.crysta.minKmPerDay).toBe(250);
    expect(AIRPORT_SLABS.crysta[0]).toEqual({ maxKm: 50, price: 2500 });
  });
  it("Crysta packages come only from the sheet", () => {
    for (const p of CRYSTA_TARIFF_2026.packages) {
      expect(calculateFare({ serviceType: "local", vehicleType: "crysta", distanceKm: 0, packageKey: p.key }).total).toBe(p.price);
    }
    expect(CRYSTA_TARIFF_2026.packages.map((p) => p.price)).toEqual([2500, 4300, 4300, 4300, 6300, 8300]);
  });
  it("Hycross sheet values", () => {
    expect(HYCROSS_TARIFF_2026.airportTransfer).toBe(3000);
    expect(HYCROSS_TARIFF_2026.packages.map((p) => p.price)).toEqual([3000, 5000, 6000, 8500]);
    expect(HYCROSS_TARIFF_2026.outstation).toEqual({ perKm: 27, minKmPerDay: 300, driverBataPerDay: 800 });
  });
  it("sedan / SUV rates unchanged", () => {
    expect([ONEWAY_RATES.sedan.perKm, ONEWAY_RATES.suv.perKm, ROUNDTRIP_RATES.sedan.perKm, ROUNDTRIP_RATES.suv.perKm]).toEqual([15, 22, 14, 18]);
  });
  it("pinned all-inclusive Crysta fares are not touched by package extras", () => {
    expect(pinnedFareFor("Chennai", "Pondicherry", "crysta", "outstation_oneway")).toMatchObject({ total: 5500, allInclusive: true });
    expect(pinnedFareFor("Chennai Airport", "Tirupati", "crysta", "outstation_oneway")).toMatchObject({ total: 9050, allInclusive: true });
    expect(pinnedFareFor("Chennai Airport", "Tirumala", "crysta", "outstation_oneway")).toMatchObject({ total: 9520, allInclusive: true });
  });
  it("tariff hero copy carries no government-approval claim", () => {
    expect(TARIFF_HERO.title.length).toBeLessThanOrEqual(60);
    expect(TARIFF_HERO.description.length).toBeLessThanOrEqual(160);
    expect(`${TARIFF_HERO.intro} ${TARIFF_HERO.description}`).not.toMatch(/government/i);
  });
});
