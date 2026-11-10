import { describe, it, expect } from "vitest";
import {
  TIRUPATI_PACKAGES,
  TIRUPATI_PACKAGE_INCLUDED_KM,
  TIRUPATI_PACKAGE_TIMEZONE,
  TIRUPATI_ADDITIONAL_DAY_AUTO_PRICE,
  TIRUPATI_PACKAGE_SUMMARY,
  tirupatiPackageDayFare,
} from "@/data/tirupatiPackageFacts";
import { calculateFare } from "@/lib/pricing";

const price = (k: string) => TIRUPATI_PACKAGES.find((p) => p.key === k)!;

describe("Tirupati one-day darshan package", () => {
  it("prices the four vehicle tiers", () => {
    expect(price("sedan").price).toBe(7400);
    expect(price("suv").price).toBe(9800);
    expect(price("crysta").price).toBe(11500);
    expect(price("tempo").price).toBe(14500);
  });
  it("includes 400 km on one IST calendar day", () => {
    expect(TIRUPATI_PACKAGE_INCLUDED_KM).toBe(400);
    expect(TIRUPATI_PACKAGE_TIMEZONE).toBe("Asia/Kolkata");
    expect(TIRUPATI_PACKAGE_SUMMARY).toContain("00:00–23:59 IST");
  });
  it("charges extra km at 14/18/21/24", () => {
    expect(tirupatiPackageDayFare("sedan", 450)).toBe(8100);
    expect(tirupatiPackageDayFare("suv", 450)).toBe(10700);
    expect(tirupatiPackageDayFare("crysta", 450)).toBe(12550);
    expect(tirupatiPackageDayFare("tempo", 450)).toBe(15700);
    expect(tirupatiPackageDayFare("sedan", 380)).toBe(7400);
  });
  it("has no automatic additional-day price", () => {
    expect(TIRUPATI_ADDITIONAL_DAY_AUTO_PRICE).toBeNull();
    expect(TIRUPATI_PACKAGE_SUMMARY).toContain("agreed with you in advance");
  });
});

// keep import used for a smoke check that the general engine still exists
expect(typeof calculateFare).toBe("function");
