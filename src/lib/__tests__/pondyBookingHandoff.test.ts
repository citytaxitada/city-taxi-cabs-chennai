import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import { PONDY_BOOKING_PATHS } from "@/data/pondyAiStacks";
import { parseBookingPrefill } from "@/components/HeroBookingPanel";

describe("Pondicherry booking handoffs", () => {
  it.each([
    ["oneWay", "Chennai", "Pondicherry", "outstation-oneway", "CHENNAI_PONDICHERRY"],
    ["airport", "Chennai Airport", "Pondicherry", "outstation-oneway", "CHENNAI_AIRPORT_PONDICHERRY"],
    ["reverse", "Pondicherry", "Chennai", "outstation-oneway", "PONDICHERRY_CHENNAI"],
    ["roundTrip", "Chennai", "Pondicherry", "outstation-roundtrip", "CHENNAI_PONDICHERRY"],
  ] as const)("preserves %s direction and journey selection", (key, pickup, drop, serviceType, routeId) => {
    const url = new URL(PONDY_BOOKING_PATHS[key], "https://cabschennai.in");
    expect(parseBookingPrefill(url.search)).toEqual({ pickup, drop, serviceType, routeId });
    expect(url.pathname).toBe("/");
    expect(url.hash).toBe("#booking");
  });
});