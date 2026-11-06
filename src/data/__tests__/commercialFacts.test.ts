import { describe, expect, it } from "vitest";
import { pricingModelFor, PUBLISHED_FIXED_ONE_WAY_ROUTES } from "@/data/canonicalFacts";
import { pondicherryForwardCopy, getPublishedRouteCopy } from "@/data/commercialCopy";
import { sriCityNelloreLeg, getClusterLeg } from "@/data/clusterLegFacts";
import { fareDestinations } from "@/data/fareDestinations";

describe("Chennai → Pondicherry published commercial authority", () => {
  it("is registered as a published fixed one-way route", () => {
    expect(PUBLISHED_FIXED_ONE_WAY_ROUTES.has("CHENNAI_PONDICHERRY")).toBe(true);
    expect(pricingModelFor("CHENNAI_PONDICHERRY")).toBe("PUBLISHED_FIXED_ONE_WAY");
  });

  it("publishes the owner-confirmed figures", () => {
    expect(pondicherryForwardCopy).toBeTruthy();
    expect(pondicherryForwardCopy!.distanceText).toContain("150");
    expect(pondicherryForwardCopy!.sedanText).toContain("3,200");
    expect(pondicherryForwardCopy!.suvText).toContain("4,800");
  });

  it("carries no extra-charge language and no per-km presentation", () => {
    const copy = getPublishedRouteCopy("CHENNAI_PONDICHERRY");
    expect(copy?.extrasSentence).toBeNull();
    expect(copy?.showPerKm).toBe(false);
  });

  it("is wired into the fare page data", () => {
    const pondy = fareDestinations.pondicherry;
    expect(pondy?.published?.pricingModel).toBe("PUBLISHED_FIXED_ONE_WAY");
    expect(pondy?.fares.sedan.oneWay).toBe(3200);
    expect(pondy?.fares.suv.oneWay).toBe(4800);
    expect(pondy?.distanceKm).toBe(150);
  });
});

describe("Sri City → Nellore single authority", () => {
  it("publishes exactly one owner-confirmed distance and drive time", () => {
    expect(sriCityNelloreLeg.distance).toBe("100 km");
    expect(sriCityNelloreLeg.drive).toBe("2 hr 30 min");
  });

  it("resolves in both directions from the same record", () => {
    expect(getClusterLeg("Nellore", "Sri City")?.distance).toBe("100 km");
  });
});

describe("Pondicherry 1-day round-trip packages", () => {
  it("fare page shows Sedan ₹5,680, SUV ₹8,000, Innova Crysta ₹9,000", () => {
    const f = fareDestinations.pondicherry.fares;
    expect(f.sedan.roundTrip).toBe(5680);
    expect(f.suv.roundTrip).toBe(8000);
    expect(f.crysta.roundTrip).toBe(9000);
    expect(f.suv.oneWay).toBe(4800);
  });
});
