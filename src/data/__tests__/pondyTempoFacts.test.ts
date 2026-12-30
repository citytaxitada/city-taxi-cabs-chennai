import { describe, it, expect, vi, afterEach } from "vitest";
import { PONDY_TEMPO, pondyTempoPrice, isPondyTempoCorridor } from "../pondyTempoFacts";
import { PONDY_TEMPO as edge, pondyTempoPrice as edgePrice } from "../../../supabase/functions/_shared/pondyTempo";
import { checkFareFloor } from "../../../supabase/functions/_shared/fareFloor";
import { pinnedFareFor } from "../../lib/pinnedFare";
import { inclusionNoteFor } from "../inclusionCopy";
import { fareDestinations } from "../fareDestinations";
import { needsRoundTripSwitch } from "../vehicleCatalogue";

afterEach(() => vi.unstubAllGlobals());
describe("owner-confirmed Pondicherry Tempo tariffs", () => {
  it.each([["Chennai", "Pondicherry"], ["Chennai Airport", "Pondicherry"], ["Pondicherry", "Chennai"], ["Pondicherry", "Chennai Airport"]])("separate one-way drop %s → %s is ₹12,600", (from, to) => {
    expect(isPondyTempoCorridor(from, to)).toBe(true);
    expect(pondyTempoPrice("outstation_oneway")).toBe(12600);
    expect(pinnedFareFor(from, to, "maxi_cab", "outstation_oneway")?.total).toBe(12600);
  });
  it("one-day round trip is ₹14,600 up to 400 km", () => {
    expect(pondyTempoPrice("outstation_roundtrip", 1, 300)).toBe(14600);
    expect(pondyTempoPrice("outstation_roundtrip", 1, 400)).toBe(14600);
    expect(pinnedFareFor("Pondicherry", "Chennai Airport", "maxi_cab", "outstation_roundtrip", undefined, 1, 400)?.total).toBe(14600);
  });
  it("beyond 400 km charges ₹25 per additional km", () => {
    expect(pondyTempoPrice("outstation_roundtrip", 1, 420)).toBe(15100);
    expect(edgePrice("outstation_roundtrip", 1, 420)).toBe(15100);
  });
  it("Pondicherry return note never leaks to other corridors", () => {
    expect(inclusionNoteFor("Pondicherry", "Chennai", "outstation_roundtrip", "tempo")).toContain("₹14,600");
    expect(inclusionNoteFor("Chennai", "Sri City", "outstation_roundtrip", "tempo")).not.toContain("Pondicherry");
  });
  it("multi-day bookings cannot use the one-day package", () => {
    expect(pondyTempoPrice("outstation_roundtrip", 2, 400)).toBeNull();
    expect(pinnedFareFor("Chennai", "Pondicherry", "maxi_cab", "outstation_roundtrip", undefined, 2)).toBeNull();
  });
  it("fixed Pondicherry drop is available without switching journey; other routes retain the restriction", () => {
    const tempo = { roundTripOnly: true };
    expect(needsRoundTripSwitch(tempo, "outstation_oneway", !!pinnedFareFor("Chennai", "Pondicherry", "maxi_cab", "outstation_oneway"))).toBe(false);
    expect(needsRoundTripSwitch(tempo, "outstation_oneway", !!pinnedFareFor("Chennai", "Coimbatore", "maxi_cab", "outstation_oneway"))).toBe(true);
    expect(isPondyTempoCorridor("Chennai", "Coimbatore")).toBe(false);
  });
  it("fare table and server mirror use the same approved figures", () => {
    expect(edge).toEqual(PONDY_TEMPO);
    expect(fareDestinations.pondicherry.fares.tempo.oneWay).toBe(12600);
    expect(fareDestinations.pondicherry.fares.tempo.roundTrip).toBe(14600);
  });
  it("checkout accepts only the exact one-way amount", async () => {
    const booking = { service_type: "outstation_oneway", vehicle_type: "maxi_cab", pickup_locations: "Chennai Airport", dropoff_locations: "Pondicherry", total_fare: 12600 };
    expect((await checkFareFloor(booking)).ok).toBe(true);
    expect((await checkFareFloor({ ...booking, total_fare: 11600 })).ok).toBe(false);
    expect((await checkFareFloor({ ...booking, total_fare: 14600 })).ok).toBe(false);
  });
  it("checkout checks the one-day round-trip amount and measured excess kilometres", async () => {
    vi.stubGlobal("Deno", { env: { get: () => "test-only" } });
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ rows: [{ elements: [{ distance: { value: 210000 } }] }] }) }));
    const booking = { service_type: "outstation_roundtrip", vehicle_type: "tempo", pickup_locations: "Pondicherry", dropoff_locations: "Chennai Airport", total_fare: 15100 };
    expect((await checkFareFloor(booking)).ok).toBe(true);
    expect((await checkFareFloor({ ...booking, total_fare: 14600 })).ok).toBe(false);
  });
});
