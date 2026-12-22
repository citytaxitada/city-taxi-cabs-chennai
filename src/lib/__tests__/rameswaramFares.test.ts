import { describe, it, expect, vi } from "vitest";
import { RAMESWARAM_ROUTE_OPTIONS, RAMESWARAM_FARE_ANSWER, isRameswaramCorridor } from "@/data/rameswaramFacts";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES, resolveAgentFact } from "@/data/canonicalFacts";
import { checkFareFloor } from "../../../supabase/functions/_shared/fareFloor";
import { RAMESWARAM_OPTIONS } from "../../../supabase/functions/_shared/rameswaram";
import { isAllInclusiveTrip as app } from "@/data/inclusionCopy";
import { isAllInclusiveTrip as edge } from "../../../supabase/functions/_shared/inclusion";
import { chatbotPricingBlock, whatsappFareReply } from "../../../supabase/functions/_shared/canonicalRates";

describe("owner-confirmed Rameswaram route-specific fares", () => {
  it.each([
    ["via-pudukkottai-karaikudi", "sedan", 9500, 540],
    ["via-pudukkottai-karaikudi", "suv", 13500, 540],
    ["via-madurai", "sedan", 10500, 610],
    ["via-madurai", "suv", 15000, 610],
  ] as const)("%s %s quotes exactly ₹%i for %i km", (id, vehicle, total, km) => {
    for (const [a, b] of [["Chennai", "Rameswaram"], ["Chennai Airport (MAA)", "Rameswaram"], ["Rameswaram", "Chennai"]]) {
      expect(pinnedFareFor(a, b, vehicle, "outstation-oneway", id)).toMatchObject({ total, distanceKm: km, allInclusive: true });
    }
  });

  it("never applies the route pin to a different origin, destination or round trip", () => {
    expect(isRameswaramCorridor("Madurai", "Rameswaram")).toBe(false);
    expect(pinnedFareFor("Chennai", "Ramanathapuram", "sedan", "outstation-oneway")).toBeNull();
    expect(pinnedFareFor("Chennai", "Rameswaram", "sedan", "outstation-roundtrip")).toBeNull();
  });

  it("pins, route registry and FAQ use both owner fares, not engine estimates", () => {
    const r = allRoutes.find(r => r.id === "chennai-rameswaram")!;
    expect(r.sedanFare).toEqual({ min: 9500, max: 10500 });
    expect(r.suvFare).toEqual({ min: 13500, max: 15000 });
    for (const [i, id] of ["CHENNAI_RAMESWARAM", "CHENNAI_RAMESWARAM_VIA_MADURAI"].entries()) {
      const o = RAMESWARAM_ROUTE_OPTIONS[i];
      expect(PUBLISHED_PINS[id].sedan?.fare).toBe(o.sedan);
      expect(PUBLISHED_PINS[id].suv?.fare).toBe(o.suv);
      expect(PUBLISHED_DISTANCES[id]).toBe(o.distanceKm);
      expect(ALL_INCLUSIVE_ROUTES.has(id)).toBe(true);
    }
    expect(routeContentMap["chennai-rameswaram"].faqs[0].answer).toBe(RAMESWARAM_FARE_ANSWER);
    expect(routeContentMap["chennai-rameswaram"].faqs[0].answer).not.toContain("extra");
  });

  it("Deno mirror matches both route options and assistant fare answers", () => {
    expect(RAMESWARAM_OPTIONS).toEqual(RAMESWARAM_ROUTE_OPTIONS.map(({ distanceKm, ...o }) => ({ ...o, km: distanceKm })));
    for (const answer of [chatbotPricingBlock(), whatsappFareReply()]) {
      expect(answer).toContain("Sedan ₹9,500 / SUV ₹13,500");
      expect(answer).toContain("Sedan ₹10,500 / SUV ₹15,000");
      expect(answer).toContain("inclusive of all charges");
    }
    expect(app("Chennai", "Rameswaram")).toBe(true);
    expect(edge("Chennai", "Rameswaram")).toBe(true);
    expect(app("Chennai", "Rameswaram", "outstation-roundtrip")).toBe(false);
    expect(edge("Chennai", "Rameswaram", "outstation_roundtrip")).toBe(false);
  });

  it("assistant lookup selects the Madurai alternative without changing the canonical URL", () => {
    const primary = resolveAgentFact("Chennai to Rameswaram")!;
    const alternate = resolveAgentFact("Chennai to Rameswaram via Madurai")!;
    expect(primary.fares.sedan.fare).toBe(9500);
    expect(alternate.fares.sedan.fare).toBe(10500);
    expect(alternate.fares.suv.fare).toBe(15000);
    expect(alternate.distanceKm).toBe(610);
    expect(alternate.canonicalUrl).toBe(primary.canonicalUrl);
  });

  it.each(RAMESWARAM_ROUTE_OPTIONS)("payment validates the exact booked $distanceKm km route without widening any other trip floor", async o => {
    vi.stubGlobal("Deno", { env: { get: () => undefined } });
    try {
      for (const vehicle of ["sedan", "suv"] as const) {
        const booking = { service_type: "outstation_oneway", vehicle_type: vehicle, pickup_locations: "Chennai", dropoff_locations: "Rameswaram", total_fare: o[vehicle], special_notes: `Rameswaram route: ${o.id}; via ${o.via}` };
        expect(await checkFareFloor(booking)).toMatchObject({ ok: true, floor: o[vehicle], ceiling: o[vehicle] });
        expect(await checkFareFloor({ ...booking, vehicle_type: null, special_notes: `Vehicle chosen: ${vehicle} (${vehicle}) | ${booking.special_notes}` })).toMatchObject({ ok: true, floor: o[vehicle] });
        expect(await checkFareFloor({ ...booking, total_fare: o[vehicle] - 1 })).toMatchObject({ ok: false });
        expect(await checkFareFloor({ ...booking, total_fare: o[vehicle] + 1 })).toMatchObject({ ok: false });
        expect(await checkFareFloor({ ...booking, special_notes: "" })).toMatchObject({ ok: false, reason: "route_selection_required" });
        expect(await checkFareFloor({ ...booking, dropoff_locations: "Madurai" })).toMatchObject({ ok: false, reason: "distance_unavailable" });
      }
    } finally { vi.unstubAllGlobals(); }
  });
});