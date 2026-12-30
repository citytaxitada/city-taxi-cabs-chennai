import { describe, it, expect, vi } from "vitest";
import {
  checkFareFloor,
  computeCeiling,
  computeFloor,
  isFareConsistent,
  matchesPinnedFare,
  tripDays,
} from "../../../supabase/functions/_shared/fareFloor";
import { EDGE_CORRIDORS } from "../../../supabase/functions/_shared/canonicalRates";
import { calculateFare, LOCAL_PACKAGES } from "@/lib/pricing";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES } from "@/data/canonicalFacts";
import { SULLURUPETA_LEGS } from "@/data/sullurupetaFacts";
import { CRYSTA_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";

const passes = (total: number, floor: number) => total >= floor;

describe("server fare authority", () => {
  it("rejects an underpaid Chennai airport sedan (₹1 vs ₹800 minimum)", () => {
    expect(passes(1, computeFloor("airport_transfer", "sedan", 12))).toBe(false);
    expect(passes(800, computeFloor("airport_transfer", "sedan", 12))).toBe(true);
  });

  it("rejects a tampered one-way Tirupati fare but accepts ₹3,500", () => {
    const floor = computeFloor("outstation_oneway", "sedan", 160);
    expect(floor).toBe(3050);
    expect(passes(1000, floor)).toBe(false);
    expect(passes(3500, floor)).toBe(true);
  });

  it("keeps the pinned Gummidipoondi ₹1,800 sedan fare valid", () => {
    expect(matchesPinnedFare("sedan", 60, 1800)).toBe(true);
    expect(passes(1200, computeFloor("outstation_oneway", "sedan", 60))).toBe(false);
    expect(matchesPinnedFare("sedan", 60, 1200)).toBe(false);
  });

  it("accepts owner-pinned Gummidipoondi ↔ Chennai fares beyond the distance window", () => {
    expect(matchesPinnedFare("sedan", 40, 1800, "Gummidipoondi", "Red Hills, Chennai")).toBe(true);
    expect(matchesPinnedFare("sedan", 100, 1800, "Tambaram, Chennai", "Gummidipoondi")).toBe(true);
    expect(matchesPinnedFare("suv", 100, 2800, "Gummidipoondi", "Tiruvottiyur, Chennai")).toBe(true);
  });

  it("passes the complete fare-floor check for a longer Gummidipoondi ↔ Chennai trip", async () => {
    vi.stubGlobal("Deno", { env: { get: () => undefined } });
    try {
      const result = await checkFareFloor({
        service_type: "outstation_oneway",
        vehicle_type: "sedan",
        pickup_locations: [{ value: "Gummidipoondi", coordinates: { lat: 13.409, lng: 80.108 } }],
        dropoff_locations: [{ value: "Tambaram, Chennai", coordinates: { lat: 12.68, lng: 80.0 } }],
        total_fare: 1800,
      });
      expect(result).toMatchObject({ ok: true, floor: 2600 });
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("does not extend the Gummidipoondi exception to other routes or lower fares", () => {
    expect(matchesPinnedFare("sedan", 100, 1800, "Chennai", "Bengaluru")).toBe(false);
    expect(matchesPinnedFare("sedan", 100, 1799, "Gummidipoondi", "Tambaram, Chennai")).toBe(false);
    expect(matchesPinnedFare("suv", 100, 1800, "Gummidipoondi", "Tambaram, Chennai")).toBe(false);
  });

  it("rejects an SUV one-way priced at sedan rates on a long trip", () => {
    // 330 km Bangalore: SUV floor 330*22+820=8080; sedan ₹4,950 must fail
    expect(passes(4950, computeFloor("outstation_oneway", "suv", 330))).toBe(false);
  });

  it("rejects inconsistent breakdowns", () => {
    expect(isFareConsistent({ total_fare: 500, base_fare: 3000 })).toBe(false);
    expect(isFareConsistent({ total_fare: 0, base_fare: 0 })).toBe(false);
    expect(isFareConsistent({ total_fare: 3000, base_fare: 3000, night_surcharge: -500 })).toBe(false);
    expect(isFareConsistent({ total_fare: 3250, base_fare: 3000, night_surcharge: 250 })).toBe(true);
  });

  it("allows no discount below the tariff floor (₹1,850 vs ₹2,600)", () => {
    const floor = computeFloor("outstation_oneway", "sedan", 100);
    expect(floor).toBe(2600);
    expect(passes(1850, floor) || matchesPinnedFare("sedan", 100, 1850)).toBe(false);
  });

  it("never sets the ceiling below a fare the published tariff can produce", () => {
    const services = ["outstation_oneway", "outstation_roundtrip", "airport_transfer"];
    for (const vehicle of ["sedan", "suv", "crysta", "tempo"]) {
      for (const service of services) for (const km of [5, 40, 90, 160, 330, 600]) for (const days of [1, 2, 5]) {
        const fare = calculateFare({ serviceType: service, vehicleType: vehicle, distanceKm: km, days }).total;
        expect(computeCeiling(service, vehicle, km, days), `${vehicle} ${service} ${km}km ${days}d`).toBeGreaterThanOrEqual(fare);
      }
    }
    for (const pkg of Object.values(LOCAL_PACKAGES)) for (const [vehicle, price] of Object.entries(pkg)) {
      expect(computeCeiling("halfday", vehicle, 0)).toBeGreaterThanOrEqual(price);
    }
    for (const p of CRYSTA_TARIFF_2026.packages) expect(computeCeiling("fullday", "crysta", 0)).toBeGreaterThanOrEqual(p.price);
  });

  it("keeps every owner-pinned corridor fare under the ceiling", () => {
    for (const c of EDGE_CORRIDORS) {
      if (c.sedan) expect(computeCeiling("outstation_oneway", "sedan", c.km), c.id).toBeGreaterThanOrEqual(c.sedan);
      if (c.suv) expect(computeCeiling("outstation_oneway", "suv", c.km), c.id).toBeGreaterThanOrEqual(c.suv);
    }
    // Every published pin, at its published distance (or a short trip when none is published).
    for (const [id, pins] of Object.entries(PUBLISHED_PINS)) for (const [vehicle, pin] of Object.entries(pins)) {
      const km = PUBLISHED_DISTANCES[id] ?? 30;
      for (const service of ["outstation_oneway", "airport_transfer"]) {
        expect(computeCeiling(service, vehicle, km), `${id} ${vehicle}`).toBeGreaterThanOrEqual(pin!.fare);
      }
    }
    for (const leg of SULLURUPETA_LEGS) for (const [vehicle, fare] of Object.entries(leg.fares)) {
      expect(computeCeiling("outstation_oneway", vehicle, leg.distanceKm), `${leg.routeId} ${vehicle}`).toBeGreaterThanOrEqual(fare);
    }
  });

  it("reads trip days from the saved return date", () => {
    expect(tripDays("2026-12-20", "Vehicle chosen: Sedan | Return: 2026-12-22 18:00")).toBe(3);
    expect(tripDays("2026-12-20", "no return")).toBe(1);
  });

  it("refuses an inflated fare instead of charging it", async () => {
    vi.stubGlobal("Deno", { env: { get: () => undefined } });
    try {
      const trip = {
        service_type: "outstation_oneway",
        vehicle_type: "sedan",
        pickup_locations: [{ value: "Chennai", coordinates: { lat: 13.0827, lng: 80.2707 } }],
        dropoff_locations: [{ value: "Tirupati", coordinates: { lat: 13.6288, lng: 79.4192 } }],
      };
      expect(await checkFareFloor({ ...trip, total_fare: 50000 })).toMatchObject({ ok: false, reason: "above_tariff" });
      expect((await checkFareFloor({ ...trip, total_fare: 3500 })).ok).toBe(true);
      expect(await checkFareFloor({ service_type: "halfday", vehicle_type: "sedan", pickup_locations: [], dropoff_locations: [], total_fare: 90000 }))
        .toMatchObject({ ok: false, reason: "above_tariff" });
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
