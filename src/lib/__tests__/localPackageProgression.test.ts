import { describe, it, expect } from "vitest";
import { LOCAL_PACKAGES, resolveLocalPackageProgression as r, calculateFare } from "@/lib/pricing";

describe("local package slab pricing", () => {
  it("keeps 12 hr / 120 km base fares", () => {
    expect(LOCAL_PACKAGES["12hr-120km"]).toEqual({ sedan: 3300, suv: 4700, tempo: 10500 });
  });
  it("exactly at limits = no slab", () => {
    expect(r("sedan", 12, 120).price).toBe(3300);
    expect(r("suv", 12, 120).price).toBe(4700);
  });
  it("no grace period: 1 minute over adds a slab", () => {
    expect(r("sedan", 12 + 1 / 60, 120).price).toBe(3550);
    expect(r("suv", 12 + 1 / 60, 120).price).toBe(5050);
  });
  it("no grace period: 1 km over adds a slab", () => {
    expect(r("sedan", 10, 121).price).toBe(3550);
    expect(r("suv", 10, 121).price).toBe(5050);
  });
  it("both over within one slab charged once", () => {
    expect(r("sedan", 12.5, 128).levels).toBe(1);
  });
  it("higher count wins, never summed", () => {
    expect(r("sedan", 15, 130).price).toBe(3300 + 3 * 250);
    expect(r("suv", 13, 150).price).toBe(4700 + 3 * 350);
    expect(r("sedan", 13.2, 135).levels).toBe(2);
  });
  it("local driver bata is zero; other packages and tempo unchanged", () => {
    expect(calculateFare({ serviceType: "local_package", vehicleType: "sedan", packageKey: "12hr-120km" } as never).driverBata).toBe(0);
    expect(LOCAL_PACKAGES["4hr-40km"]).toEqual({ sedan: 1300, suv: 2000, tempo: 3500 });
    expect(LOCAL_PACKAGES["8hr-80km"]).toEqual({ sedan: 2300, suv: 3300, tempo: 7000 });
  });
});

describe("approved package-level examples", () => {
  const cases: [number, number, number][] = [[12,120,0],[13,120,1],[12,130,1],[13,130,1],[14,140,2]];
  for (const [h, km, lv] of cases) {
    it(`${h} hr / ${km} km = ${lv} level(s)`, () => {
      expect(r("sedan", h, km)).toMatchObject({ levels: lv, price: 3300 + lv * 250 });
      expect(r("suv", h, km)).toMatchObject({ levels: lv, price: 4700 + lv * 350 });
    });
  }
});
