import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { AIRPORT_SLABS, calculateFare } from "@/lib/pricing";
import { pinnedFareFor, pinnedRouteIdFor } from "@/lib/pinnedFare";
import { ALL_INCLUSIVE_ROUTES, PUBLISHED_FIXED_ONE_WAY_ROUTES } from "@/data/canonicalFacts";
import { routeContentMap } from "@/data/routeContent";

const read = (p: string) => readFileSync(p, "utf-8");
// Only the airport-drop entry and the /airport-transfers block — other pages
// (e.g. blog guides) carry their own legitimate figures.
const prerenderAirport = () => {
  const s = read("scripts/vite-plugin-prerender.mjs");
  const drop = s.split("\n").find((l) => l.startsWith(" '/chennai-airport-drop-taxi'")) ?? "";
  const start = s.indexOf("'/airport-transfers': {");
  const end = s.indexOf("answers: [", start);
  return drop + s.slice(start, end);
};

describe("Airport sedan slabs", () => {
  it("₹800 up to 15 km and ₹1,000 up to 20 km", () => {
    expect(AIRPORT_SLABS.sedan[0]).toEqual({ maxKm: 15, price: 800 });
    expect(AIRPORT_SLABS.sedan[1]).toEqual({ maxKm: 20, price: 1000 });
  });

  it("airport drop page, prerender and SEO config publish no sub-₹800 sedan fare", () => {
    const surfaces = [
      read("src/pages/ChennaiAirportDropTaxi.tsx"),
      read("src/config/seoConfig.ts"),
      prerenderAirport(),
    ].join("\n");
    for (const legacy of ["₹699", "₹799", "₹550", "₹650"]) expect(surfaces).not.toContain(legacy);
    expect(read("src/pages/ChennaiAirportDropTaxi.tsx")).toContain('price: "800"');
  });
});

describe("Chennai ↔ Tada fixed fare", () => {
  it("matches both directions", () => {
    expect(pinnedRouteIdFor("Chennai", "Tada")).toBe("CHENNAI_TADA");
    expect(pinnedRouteIdFor("Tada, Andhra Pradesh", "Chennai")).toBe("CHENNAI_TADA");
  });

  it("does not hijack the Gummidipoondi → Tada leg", () => {
    expect(pinnedRouteIdFor("Gummidipoondi", "Tada")).toBe("GUMMIDIPOONDI_TADA");
  });

  it("quotes sedan ₹3,000, SUV ₹5,200, Tempo ₹11,500 all-inclusive", () => {
    expect(pinnedFareFor("Chennai", "Tada", "sedan", "outstation-oneway")).toMatchObject({ total: 3000, allInclusive: true, distanceKm: 85 });
    expect(pinnedFareFor("Chennai", "Tada", "suv", "outstation-oneway")?.total).toBe(5200);
    expect(pinnedFareFor("Tada", "Chennai", "tempo", "outstation-oneway")?.total).toBe(11500);
    expect(ALL_INCLUSIVE_ROUTES.has("CHENNAI_TADA")).toBe(true);
    expect(PUBLISHED_FIXED_ONE_WAY_ROUTES.has("CHENNAI_TADA")).toBe(true);
  });

  it("pin overrides the ₹2,600 per-km estimate", () => {
    const est = calculateFare({ serviceType: "outstation-oneway", distanceKm: 85, vehicleType: "sedan" } as never);
    expect(est.total).toBe(2600);
    expect(pinnedFareFor("Chennai", "Tada", "sedan", "outstation-oneway")?.total).not.toBe(est.total);
  });

  it("forward route copy says toll and driver bata are included", () => {
    const c = routeContentMap["chennai-tada"];
    expect(c.routeDescription).toContain("inclusive of toll, AP-TN inter-state permit, driver bata and GST");
    expect(c.routeDescription).not.toContain("billed at actuals");
    expect(c.faqs.map((f) => f.answer).join(" ")).not.toMatch(/are extra/);
  });
});
