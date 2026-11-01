import { describe, it, expect } from "vitest";
import { LOCAL_PACKAGES, resolveLocalPackageProgression as r, calculateFare } from "@/lib/pricing";

describe("local package progression", () => {
  it("keeps 12 hr / 120 km fares", () => {
    expect(LOCAL_PACKAGES["12hr-120km"]).toEqual({ sedan: 3300, suv: 4700, tempo: 7000 });
  });
  it("13 hr / 130 km: sedan ₹3,550, SUV ₹5,050", () => {
    expect(r("sedan", 13, 130).price).toBe(3550);
    expect(r("suv", 13, 130).price).toBe(5050);
  });
  it("time alone exceeded advances one level", () => {
    expect(r("sedan", 12.5, 100).price).toBe(3550);
  });
  it("distance alone exceeded advances one level", () => {
    expect(r("suv", 10, 125).price).toBe(5050);
  });
  it("both exceeded within the same level is charged once", () => {
    expect(r("sedan", 12.5, 128).levels).toBe(1);
  });
  it("larger limit wins: 15 hr / 130 km = 3 levels", () => {
    expect(r("sedan", 15, 130).price).toBe(3300 + 3 * 250);
  });
  it("local packages carry no driver bata; half-day fares unchanged", () => {
    expect(calculateFare({ serviceType: "local_package", vehicleType: "sedan", packageKey: "12hr-120km" } as never).driverBata).toBe(0);
    expect(LOCAL_PACKAGES["4hr-40km"]).toEqual({ sedan: 1300, suv: 2000, tempo: 3500 });
    expect(LOCAL_PACKAGES["8hr-80km"]).toEqual({ sedan: 2300, suv: 3300, tempo: 7500 });
  });
});
