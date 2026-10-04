import { describe, it, expect } from "vitest";
import { calculateFare, LOCAL_PACKAGES, ONEWAY_RATES, ROUNDTRIP_RATES } from "@/lib/pricing";
import { CRYSTA_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";
import { FLEET_CATEGORIES, categoryForVehicleType } from "@/data/vehicleCapacity";
import { buildFleetItemList } from "@/data/fleetSchemas";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { analyticsDenied, trackVerifiedPurchase, trackEvent, getQueuedEventCount, applyAnalyticsDenial } from "@/lib/funnelTelemetry";

describe("Round 1 tariff + vehicle taxonomy", () => {
  it("8h/80km canonical packages", () => {
    expect(LOCAL_PACKAGES["8hr-80km"]).toEqual({ sedan: 2300, suv: 3300, tempo: 7500 });
    for (const k of ["8hr-80km", "9hr-90km", "10hr-100km"]) {
      expect(calculateFare({ serviceType: "local_package", vehicleType: "crysta", distanceKm: 0, packageKey: k }).total).toBe(4300);
    }
  });
  it("Tempo ₹24/km; base sedan/SUV/Crysta rates unchanged", () => {
    expect(ROUNDTRIP_RATES.tempo.perKm).toBe(24);
    expect(ONEWAY_RATES.tempo.perKm).toBe(24);
    expect(ONEWAY_RATES.tempo.driverBata).toBe(1000);
    expect([ONEWAY_RATES.sedan.perKm, ONEWAY_RATES.suv.perKm, ROUNDTRIP_RATES.sedan.perKm, ROUNDTRIP_RATES.suv.perKm]).toEqual([15, 22, 14, 18]);
    expect(CRYSTA_TARIFF_2026.outstation.perKm).toBe(21);
  });
  it("pinned Crysta fares untouched", () => {
    const c = (a: string, b: string, s = "outstation_oneway") => pinnedFareFor(a, b, "crysta", s)?.total;
    expect(c("Chennai", "Pondicherry")).toBe(5500);
    expect(c("Chennai", "Bangalore")).toBe(11640);
  });
  it("SUV is never labelled Innova Crysta; Crysta is its own identity", () => {
    expect(categoryForVehicleType("suv").displayName).not.toMatch(/Crysta/);
    expect(categoryForVehicleType("crysta").displayName).toBe("Toyota Innova Crysta");
    expect(FLEET_CATEGORIES.crysta.configurationNote).toMatch(/6\+1/);
    expect(FLEET_CATEGORIES.crysta.configurationNote).toMatch(/7\+1 option is subject to availability/);
  });
  it("schema never encodes a category-wide manufacturer seat count", () => {
    const json = JSON.stringify(buildFleetItemList());
    expect(json).not.toMatch(/vehicleSeatingCapacity/);
    expect(json).toMatch(/City Cabs booking capacity/);
  });
  it("analytics blocked after Deny; purchase is deduped and verified-only", () => {
    localStorage.setItem("cookieConsent", "denied");
    applyAnalyticsDenial();
    expect(analyticsDenied()).toBe(true);
    trackEvent("x");
    expect(getQueuedEventCount()).toBe(0);
    localStorage.removeItem("cookieConsent");
    expect(trackVerifiedPurchase({ bookingReference: "CC1", amount: 500 })).toBe(true);
    expect(trackVerifiedPurchase({ bookingReference: "CC1", amount: 500 })).toBe(false);
  });
});
