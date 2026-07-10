import { describe, it, expect } from "vitest";
import { calculateFare } from "@/lib/pricing";

describe("pricing engine — outstation one-way (193 km)", () => {
  it("Sedan: 193×15 + 500 + 150 = 3,545", () => {
    const r = calculateFare({ serviceType: "outstation_oneway", vehicleType: "sedan", distanceKm: 193 });
    expect(r.total).toBe(3545);
    expect(r.baseFare).toBe(2895);
    expect(r.driverBata).toBe(500);
    expect(r.tollEstimate).toBe(150);
  });

  it("SUV: 193×22 + 600 + 220 = 5,066", () => {
    const r = calculateFare({ serviceType: "outstation_oneway", vehicleType: "suv", distanceKm: 193 });
    expect(r.total).toBe(5066);
  });

  it("Tempo one-way is auto-priced as round-trip: (193×2+30)×23 + 1000 + 400 = 10,968", () => {
    const r = calculateFare({ serviceType: "outstation_oneway", vehicleType: "tempo", distanceKm: 193 });
    expect(r.total).toBe(10968);
    expect(r.autoRoundTrip).toBe(true);
    expect(r.billableKm).toBe(416);
  });
});

describe("pricing engine — outstation round-trip (193 km)", () => {
  it("Sedan 1 day: (193+8)×2×14 + 500 + 200 = 6,328", () => {
    const r = calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "sedan", distanceKm: 193, days: 1 });
    expect(r.total).toBe(6328);
  });

  it("SUV 1 day: (193+10)×2×18 + 700 + 300 = 8,308", () => {
    const r = calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "suv", distanceKm: 193, days: 1 });
    expect(r.total).toBe(8308);
  });

  it("Tempo 1 day: (193+15)×2×23 + 1000 + 500 = 11,068", () => {
    const r = calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "tempo", distanceKm: 193, days: 1 });
    expect(r.total).toBe(11068);
  });

  it("Sedan 2 days: 2×250×14 + 500×2 + 200 = 8,200", () => {
    const r = calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "sedan", distanceKm: 193, days: 2 });
    expect(r.total).toBe(8200);
  });

  it("SUV 3 days: 3×250×18 + 700×3 + 300 = 15,900", () => {
    const r = calculateFare({ serviceType: "outstation_roundtrip", vehicleType: "suv", distanceKm: 193, days: 3 });
    expect(r.total).toBe(15900);
  });
});
