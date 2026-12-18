import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { VEHICLE_CATALOGUE, needsRoundTripSwitch } from "@/data/vehicleCatalogue";
import { calculateFare } from "@/lib/pricing";

describe("booking vehicle catalogue", () => {
  it("always offers exactly four categories without database data", () => {
    expect(VEHICLE_CATALOGUE.map((v) => v.name)).toEqual(["Sedan", "SUV", "Premium SUV", "Maxi Cab"]);
    const modal = readFileSync("src/components/booking/QuotationModal.tsx", "utf8");
    expect(modal).not.toMatch(/from\('vehicles'\)/);
  });

  it("lists the owner-specified models", () => {
    const m = Object.fromEntries(VEHICLE_CATALOGUE.map((v) => [v.name, v.models]));
    expect(m["Sedan"]).toBe("Maruti Suzuki Dzire / Hyundai Aura / Toyota Etios");
    expect(m["SUV"]).toBe("Ertiga / Innova / Kia Carens");
    expect(m["Premium SUV"]).toBe("Innova Crysta / Innova Hycross");
    expect(m["Maxi Cab"]).toBe("12 / 18 / 21 / 24-seater Tempo Traveller");
  });

  it("Premium SUV and Maxi Cab on One Way require a Round Trip switch", () => {
    const by = (n: string) => VEHICLE_CATALOGUE.find((v) => v.name === n)!;
    expect(needsRoundTripSwitch(by("Premium SUV"), "outstation-oneway")).toBe(true);
    expect(needsRoundTripSwitch(by("Maxi Cab"), "outstation-oneway")).toBe(true);
    expect(needsRoundTripSwitch(by("Premium SUV"), "outstation-roundtrip")).toBe(false);
    expect(needsRoundTripSwitch(by("Sedan"), "outstation-oneway")).toBe(false);
    expect(needsRoundTripSwitch(by("SUV"), "outstation-oneway")).toBe(false);
  });

  it("vehicle images show a model listed in that category, not another car", () => {
    const suv = VEHICLE_CATALOGUE.find((v) => v.name === "SUV")!;
    expect(suv.imageCaption).toBe("Pictured: Maruti Suzuki Ertiga");
    expect(suv.models).toMatch(/Ertiga/);
    for (const v of VEHICLE_CATALOGUE) if (v.image) expect(v.imageCaption).toMatch(/^Pictured: /);
  });

  it("existing fare rules still apply: sedan ₹15/km one-way, ₹14/km round trip", () => {
    expect(calculateFare({ serviceType: "outstation-oneway", vehicleType: "sedan", distanceKm: 300, days: 1 }).perKm).toBe(15);
    expect(calculateFare({ serviceType: "outstation-roundtrip", vehicleType: "sedan", distanceKm: 300, days: 1 }).perKm).toBe(14);
  });
});
