import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  computeFloor,
  isFareConsistent,
  FLOOR_TOLERANCE,
} from "../../../supabase/functions/_shared/fareFloor";

const passes = (total: number, floor: number) => total >= floor * FLOOR_TOLERANCE;

describe("server fare authority", () => {
  it("rejects an underpaid Chennai airport sedan (₹1 vs ₹800 minimum)", () => {
    expect(passes(1, computeFloor("airport_transfer", "sedan", 12))).toBe(false);
    expect(passes(800, computeFloor("airport_transfer", "sedan", 12))).toBe(true);
  });

  it("rejects a tampered one-way Tirupati fare but accepts ₹3,500", () => {
    const floor = computeFloor("outstation_oneway", "sedan", 160);
    expect(floor).toBe(2400);
    expect(passes(1000, floor)).toBe(false);
    expect(passes(3500, floor)).toBe(true);
  });

  it("keeps the pinned Gummidipoondi ₹1,800 sedan fare valid", () => {
    expect(passes(1800, computeFloor("outstation_oneway", "sedan", 60))).toBe(true);
    expect(passes(1200, computeFloor("outstation_oneway", "sedan", 60))).toBe(false);
  });

  it("rejects an SUV one-way priced at sedan rates on a long trip", () => {
    // 330 km Bangalore: SUV floor 330*22=7260; sedan ₹4,950 must fail
    expect(passes(4950, computeFloor("outstation_oneway", "suv", 330))).toBe(false);
  });

  it("rejects inconsistent breakdowns", () => {
    expect(isFareConsistent({ total_fare: 500, base_fare: 3000 })).toBe(false);
    expect(isFareConsistent({ total_fare: 0, base_fare: 0 })).toBe(false);
    expect(isFareConsistent({ total_fare: 3000, base_fare: 3000, night_surcharge: -500 })).toBe(false);
    expect(isFareConsistent({ total_fare: 3250, base_fare: 3000, night_surcharge: 250 })).toBe(true);
  });

  it("database guard uses the same tolerance and rejects total below base", () => {
    const sql = readFileSync("supabase/migrations/20261028030000_booking_fare_guard.sql", "utf8");
    expect(sql).toMatch(/floor_amt \* 0\.9/);
    expect(sql).toMatch(/total_fare < coalesce\(NEW\.base_fare,0\)/);
    expect(FLOOR_TOLERANCE).toBe(0.9);
  });
});
