import { describe, it, expect } from "vitest";
import { calculateFare, quotedLocalPackageNote } from "@/lib/pricing";

describe("Premium SUV local package disclosure", () => {
  it("12 hr / 120 km Premium SUV is quoted as 15 hours / 150 km at ₹6,300", () => {
    const f = calculateFare({ serviceType: "local-cab", vehicleType: "crysta", distanceKm: 0, packageKey: "12hr-120km" });
    expect(f.total).toBe(6300);
    const n = quotedLocalPackageNote("crysta", "12hr-120km");
    expect(n?.label).toBe("15 hours / 150 km");
    expect(n?.note).toContain("next applicable package of 15 hours / 150 km");
  });
  it("Sedan and SUV 12 hr packages need no disclosure and keep ₹3,300 / ₹4,700", () => {
    expect(quotedLocalPackageNote("sedan", "12hr-120km")).toBeNull();
    expect(quotedLocalPackageNote("suv", "12hr-120km")).toBeNull();
    expect(calculateFare({ serviceType: "local-cab", vehicleType: "sedan", distanceKm: 0, packageKey: "12hr-120km" }).total).toBe(3300);
    expect(calculateFare({ serviceType: "local-cab", vehicleType: "suv", distanceKm: 0, packageKey: "12hr-120km" }).total).toBe(4700);
  });
});
