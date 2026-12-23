import { describe, it, expect } from "vitest";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { isAllInclusiveTrip as app } from "@/data/inclusionCopy";
import { isAllInclusiveTrip as edge } from "../../../supabase/functions/_shared/inclusion";
import { getLocalityAirportFacts } from "@/data/localityAirportFacts";
import { LOCALITY_META } from "@/data/localityMeta";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";
import { computeFloor, computeCeiling } from "../../../supabase/functions/_shared/fareFloor";

const MAA = "Chennai International Airport (MAA), Meenambakkam, Chennai";

describe("Chennai Airport → Sriperumbudur owner fare", () => {
  it("quotes Sedan ₹1,300 and SUV ₹1,800 for an airport pickup, not all-inclusive", () => {
    const sedan = pinnedFareFor(MAA, "Sriperumbudur, Tamil Nadu", "sedan", "airport-transfer");
    expect(sedan?.total).toBe(1300);
    expect(sedan?.distanceKm).toBe(35);
    expect(sedan?.allInclusive).toBe(false);
    expect(pinnedFareFor(MAA, "Sriperumbudur, Tamil Nadu", "suv", "airport-transfer")?.total).toBe(1800);
  });
  it("does not apply to the reverse trip, a city pickup or other vehicles", () => {
    expect(pinnedFareFor("Sriperumbudur, Tamil Nadu", MAA, "sedan", "airport-transfer")).toBeNull();
    expect(pinnedFareFor("Anna Nagar, Chennai", "Sriperumbudur, Tamil Nadu", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor(MAA, "Sriperumbudur, Tamil Nadu", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor(MAA, "Sriperumbudur, Tamil Nadu", "crysta", "airport-transfer")).toBeNull();
  });
  it("is accepted by the online payment check", () => {
    expect(computeFloor("airport_transfer", "sedan", 35)).toBeLessThanOrEqual(1300);
    expect(computeCeiling("airport_transfer", "sedan", 35 * 1.25)).toBeGreaterThanOrEqual(1300);
    expect(computeFloor("airport_transfer", "suv", 35)).toBeLessThanOrEqual(1800);
  });
});

describe("Chennai → Madurai owner fare", () => {
  it("quotes the published Sedan ₹8,500 and SUV ₹12,000", () => {
    const r = allRoutes.find((x) => x.id === "chennai-madurai")!;
    const sedan = pinnedFareFor("Anna Nagar, Chennai", "Madurai, Tamil Nadu", "sedan", "outstation-oneway");
    expect(sedan?.total).toBe(8500);
    expect(sedan?.total).toBe(r.sedanFare.min);
    expect(sedan?.allInclusive).toBe(false);
    expect(sedan?.note).toMatch(/driver allowance included; highway tolls extra/);
    expect(pinnedFareFor("Chennai", "Madurai, Tamil Nadu", "suv", "outstation-oneway")?.total).toBe(r.suvFare.min);
    expect(r.suvFare.min).toBe(12000);
  });
  it("leaves the reverse trip and round trips on the normal tariff", () => {
    expect(pinnedFareFor("Madurai, Tamil Nadu", "Chennai", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai", "Madurai, Tamil Nadu", "sedan", "outstation-roundtrip")).toBeNull();
  });
  it("is accepted by the online payment check and the FAQ states the same fare", () => {
    expect(computeFloor("outstation_oneway", "sedan", 460)).toBeLessThanOrEqual(8500);
    expect(computeFloor("outstation_oneway", "suv", 460)).toBeLessThanOrEqual(12000);
    expect(computeCeiling("outstation_oneway", "sedan", 460)).toBeGreaterThanOrEqual(8500);
    const faq = routeContentMap["chennai-madurai"].faqs.find((f) => f.question === "What is the cab fare from Chennai to Madurai?")!;
    expect(faq.answer).toContain("₹8,500");
    expect(faq.answer).toContain("₹12,000");
    expect(faq.answer).toContain("Driver allowance is included; highway tolls are extra");
    expect(JSON.stringify(routeContentMap["chennai-madurai"].faqs)).not.toMatch(/bata.*(are extra|added to the bill)/);
  });
});

describe("Rameswaram all-inclusive note is Sedan / SUV only", () => {
  it.each(["Premium SUV", "crysta", "Maxi Cab", "maxi_cab"])("%s keeps the extra-charges note", (v) => {
    expect(app("Chennai Airport", "Rameswaram", "airport_transfer", v)).toBe(false);
    expect(edge("Chennai Airport", "Rameswaram", "airport_transfer", v)).toBe(false);
  });
  it.each(["Sedan", "SUV", "sedan Vehicle chosen: Sedan (sedan)"])("%s keeps the all-inclusive note", (v) => {
    expect(app("Chennai", "Rameswaram", "outstation_oneway", v)).toBe(true);
    expect(edge("Chennai", "Rameswaram", "outstation_oneway", v)).toBe(true);
  });
});

describe("Velachery ↔ Chennai Airport is 10.5 km with no travel time", () => {
  const f = getLocalityAirportFacts("Velachery", 12.9815, 80.218, "velachery");
  it("uses the owner distance and the ₹800 / ₹1,500 slab", () => {
    expect(f.driveKm).toBe(10.5);
    expect(f.sedanFare).toBe(800);
    expect(f.suvFare).toBe(1500);
    expect(f.showTime).toBe(false);
    expect(f.answer).toContain("10.5 km by road");
    expect(f.answer).not.toMatch(/\bmin\b|off-peak|peak traffic/);
  });
  it("other localities keep the model and a travel time", () => {
    expect(getLocalityAirportFacts("Adyar", 13.0067, 80.2573, "adyar").showTime).toBe(true);
  });
});

describe("owner-approved locality titles and descriptions", () => {
  it.each(Object.entries(LOCALITY_META))("%s fits search limits", (_slug, m) => {
    expect(m.title.length).toBeLessThanOrEqual(60);
    expect(m.description.length).toBeLessThanOrEqual(160);
  });
  it("Velachery states 10.5 km and the slab fares", () => {
    expect(LOCALITY_META.velachery.title).toBe("Velachery Cab Service | Chennai Airport 10.5 km");
    expect(LOCALITY_META.velachery.description).toContain("10.5 km by road: sedan ₹800, SUV ₹1,500");
  });
});
