import { describe, it, expect, vi } from "vitest";
import {
  AIRPORT_SLAB_MIRROR, LOCAL_PACKAGE_MIRROR, PINNED_FARE_MIRROR,
} from "../../../supabase/functions/_shared/tariffMirror";
import {
  checkFareFloor, computeFloor, localPackageFloor, matchesPublishedPin,
} from "../../../supabase/functions/_shared/fareFloor";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES } from "@/data/canonicalFacts";
import { OWNER_DIRECTIONAL_FARES } from "@/data/ownerDirectionalFares";
import { AIRPORT_SLABS, LOCAL_PACKAGES, calculateFare } from "@/lib/pricing";
import { CRYSTA_TARIFF_2026 } from "@/data/premiumVehicleTariff2026";

const VEHICLES = ["sedan", "suv", "crysta", "tempo"] as const;

const publishedPins = () => {
  const m = new Map<string, [string, number, number | null]>();
  const add = (v: string, fare: number | undefined, km: number | null) => { if (fare) m.set(`${v}|${fare}|${km}`, [v, fare, km]); };
  for (const [id, pins] of Object.entries(PUBLISHED_PINS)) for (const [v, p] of Object.entries(pins)) add(v, p!.fare, PUBLISHED_DISTANCES[id] ?? null);
  for (const d of Object.values(OWNER_DIRECTIONAL_FARES)) { add("sedan", d.sedan, d.distanceKm); add("suv", (d as { suv?: number }).suv, d.distanceKm); }
  return [...m.values()].sort((a, b) => a[0].localeCompare(b[0]) || a[1] - b[1] || (a[2] ?? 0) - (b[2] ?? 0));
};

describe("server copy of the published tariff", () => {
  it("matches the airport slabs, local packages and owner-fixed fares", () => {
    for (const v of VEHICLES) expect(AIRPORT_SLAB_MIRROR[v]).toEqual(AIRPORT_SLABS[v].map((s) => [s.maxKm, s.price]));
    const keys = [...new Set([...Object.keys(LOCAL_PACKAGES), ...CRYSTA_TARIFF_2026.packages.map((p) => p.key)])];
    expect(Object.keys(LOCAL_PACKAGE_MIRROR)).toEqual(keys);
    for (const k of keys) for (const v of VEHICLES) {
      expect(LOCAL_PACKAGE_MIRROR[k][v]).toBe(calculateFare({ serviceType: "local_package", vehicleType: v, distanceKm: 0, packageKey: k }).total);
    }
    expect(PINNED_FARE_MIRROR).toEqual(publishedPins());
  });
});

describe("server fare recalculation", () => {
  it("equals the published fare for one-way, airport and one-day round trips", () => {
    for (const v of VEHICLES) for (const km of [5, 12, 40, 90, 160, 330, 600]) {
      for (const service of ["outstation_oneway", "airport_transfer", "outstation_roundtrip"]) {
        expect(computeFloor(service, v, km), `${v} ${service} ${km}`)
          .toBe(calculateFare({ serviceType: service, vehicleType: v, distanceKm: km }).total);
      }
      // Multi-day: never above what the booking engine quotes.
      for (const days of [2, 3, 5]) {
        expect(computeFloor("outstation_roundtrip", v, km, days))
          .toBeLessThanOrEqual(calculateFare({ serviceType: "outstation_roundtrip", vehicleType: v, distanceKm: km, days }).total);
      }
    }
  });

  it("refuses a fare that leaves out driver allowance and operational charges", async () => {
    vi.stubGlobal("Deno", { env: { get: () => undefined } });
    try {
      const trip = {
        service_type: "outstation_oneway",
        vehicle_type: "sedan",
        pickup_locations: [{ value: "Anna Nagar, Chennai", coordinates: { lat: 13.085, lng: 80.2101 } }],
        dropoff_locations: [{ value: "Tiruchirappalli", coordinates: { lat: 10.7905, lng: 78.7047 } }],
      };
      const { floor } = await checkFareFloor({ ...trip, total_fare: 1 });
      // ~303 km straight line × 1.2 × 0.85 → per-km charge plus ₹650 fixed charges.
      expect(floor).toBeGreaterThan(4500 + 600);
      expect((await checkFareFloor({ ...trip, total_fare: floor! - 650 })).ok).toBe(false);
      expect((await checkFareFloor({ ...trip, total_fare: floor! })).ok).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("accepts every owner-fixed fare at its published distance, and only as an exact one-way fare", async () => {
    for (const [v, fare, km] of PINNED_FARE_MIRROR) expect(matchesPublishedPin(v, km ?? 60, fare), `${v} ${fare}`).toBe(true);
    expect(matchesPublishedPin("sedan", 150, 3199)).toBe(false);
    expect(matchesPublishedPin("sedan", 330, 3200)).toBe(false); // Pondicherry fare on a Bengaluru-length trip
    vi.stubGlobal("Deno", { env: { get: () => undefined } });
    try {
      const pondy = {
        vehicle_type: "sedan",
        pickup_locations: [{ value: "T Nagar, Chennai", coordinates: { lat: 13.0418, lng: 80.2341 } }],
        dropoff_locations: [{ value: "Puducherry", coordinates: { lat: 11.9416, lng: 79.8083 } }],
        total_fare: 3200,
      };
      expect((await checkFareFloor({ ...pondy, service_type: "outstation_oneway" })).ok).toBe(true);
      expect((await checkFareFloor({ ...pondy, service_type: "outstation_roundtrip" })).ok).toBe(false);
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it("checks a local rental against the package saved with the booking", async () => {
    expect(localPackageFloor("suv", "Vehicle chosen: SUV (suv) | Package: 8hr-80km")).toBe(3300);
    expect(localPackageFloor("sedan", "no package")).toBe(1300);
    const rental = { service_type: "fullday", vehicle_type: "suv", pickup_locations: [], dropoff_locations: [], special_notes: "Package: 12hr-120km" };
    expect((await checkFareFloor({ ...rental, total_fare: 2000 })).ok).toBe(false);
    expect((await checkFareFloor({ ...rental, total_fare: 4700 })).ok).toBe(true);
  });
});
