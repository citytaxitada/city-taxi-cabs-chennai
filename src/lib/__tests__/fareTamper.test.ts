import { describe, it, expect } from "vitest";
import {
  computeFloor,
  isFareConsistent,
  matchesPinnedFare,
} from "../../../supabase/functions/_shared/fareFloor";

const passes = (total: number, floor: number) => total >= floor;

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
    expect(matchesPinnedFare("sedan", 60, 1800)).toBe(true);
    expect(passes(1200, computeFloor("outstation_oneway", "sedan", 60))).toBe(false);
    expect(matchesPinnedFare("sedan", 60, 1200)).toBe(false);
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

  it("allows no discount below the tariff floor (₹1,850 vs ₹1,950)", () => {
    const floor = computeFloor("outstation_oneway", "sedan", 100);
    expect(floor).toBe(1950);
    expect(passes(1850, floor) || matchesPinnedFare("sedan", 100, 1850)).toBe(false);
  });
});
