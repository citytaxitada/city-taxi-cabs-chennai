import { describe, it, expect } from "vitest";
import { bookingContext, bookingServiceEnum, validCoordinates, preferredVehicles, routeCallbackDetails, TRIP_PLANNER_BOOKING } from "@/lib/bookingRecovery";
import { contactPhoneSchema, normalizeContactPhone } from "@/lib/contactPhone";
import { VEHICLE_CATALOGUE } from "@/data/vehicleCatalogue";

describe("approved booking recovery rules", () => {
  it("defaults the generic homepage to One Way", () => {
    expect(bookingContext("/")).toEqual({ serviceType: "outstation-oneway", premium: false });
  });
  it("uses Airport Transfer for airport context", () => {
    expect(bookingContext("/airport-transfers").serviceType).toBe("airport-transfer");
    expect(bookingServiceEnum("airport-transfer")).toBe("airport_transfer");
  });
  it("uses Round Trip for round-trip context", () => {
    expect(bookingContext("/round-trip-cab-chennai").serviceType).toBe("outstation-roundtrip");
    expect(bookingServiceEnum("outstation-roundtrip")).toBe("outstation_roundtrip");
  });
  it("uses Local Rental for local context", () => {
    expect(bookingContext("/local-cab-chennai").serviceType).toBe("local-cab");
    expect(bookingServiceEnum("local-cab", "8hr-80km")).toBe("fullday");
    expect(bookingServiceEnum("local-cab", "4hr-40km")).toBe("halfday");
    expect(bookingServiceEnum("local-cab", "6hr-60km")).toBe("halfday");
    expect(bookingServiceEnum("local-cab", "7hr-70km")).toBe("fullday");
  });
  it("passes the Trip Planner 8hr/80km package as a full-day booking", () => {
    expect(TRIP_PLANNER_BOOKING).toEqual({ serviceType: "local-cab", rentalPackage: "8hr-80km" });
    expect(bookingServiceEnum(TRIP_PLANNER_BOOKING.serviceType, TRIP_PLANNER_BOOKING.rentalPackage)).toBe("fullday");
  });
  it("valid URL selections override page context", () => {
    for (const type of ["outstation-oneway", "outstation-roundtrip", "airport-transfer", "local-cab"]) {
      expect(bookingContext("/airport-transfers", type).serviceType).toBe(type);
    }
  });
  it("premium filtering cannot change a journey enum or invent vehicles", () => {
    expect(bookingServiceEnum("airport-transfer")).toBe("airport_transfer");
    expect(bookingServiceEnum("luxury")).toBeNull();
    expect(preferredVehicles(VEHICLE_CATALOGUE, true).map(v => v.vehicle_type)).toEqual(["crysta"]);
    expect(bookingContext("/", "luxury-rental")).toEqual({ serviceType: "local-cab", premium: true });
  });
  it("rejects unsupported service values and missing rental duration", () => {
    expect(bookingServiceEnum("garbage")).toBeNull();
    expect(bookingServiceEnum("local-cab")).toBeNull();
  });
  it("accepts genuine zero coordinates but rejects missing or invalid geometry", () => {
    expect(validCoordinates({ lat: 0, lng: 80 })).toBe(true);
    expect(validCoordinates()).toBe(false);
    expect(validCoordinates({ lat: NaN, lng: 80 })).toBe(false);
    expect(validCoordinates({ lat: 91, lng: 80 })).toBe(false);
  });
  it("preserves manually entered route and journey information without coordinates or invented fare", () => {
    const details = routeCallbackDetails({ serviceType: "outstation-roundtrip", pickupLocations: [{ value: "Chennai Central" }, { value: "Guindy" }], dropoffLocations: [{ value: "Tirupati" }], pickupDate: "2026-12-01", pickupTime: "10:00", endDate: "2026-12-02", endTime: "17:00", preferredCategory: "premium", flightNumber: "AI123", adults: 2, kids: 1, bags23kg: 2, bags15kg: 1 });
    expect(details.pickup).toBe("Chennai Central → Guindy");
    expect(details.drop).toBe("Tirupati");
    expect(details.travel_date).toBe("2026-12-01");
    expect(details.travel_time).toBe("10:00");
    expect(details.service_type).toBe("outstation_roundtrip");
    expect(details.message).toContain("Return: 2026-12-02 17:00");
    expect(details).not.toHaveProperty("quoted_amount");
    expect(details).not.toHaveProperty("coordinates");
  });
});

describe("shared contact phone normalization", () => {
  it("normalizes spaced Indian mobiles", () => {
    expect(contactPhoneSchema.parse("98401 23456")).toBe("+919840123456");
  });
  it("accepts formatted UK numbers", () => {
    expect(contactPhoneSchema.parse("+44 7785 991822")).toBe("+447785991822");
  });
  it("accepts formatted UAE numbers", () => {
    expect(contactPhoneSchema.parse("+971 50 1234567")).toBe("+971501234567");
  });
  it("counts digits, not formatting, for the 15-digit maximum", () => {
    expect(contactPhoneSchema.parse("+1 (234) 567-890-12345")).toBe("+123456789012345");
    expect(contactPhoneSchema.safeParse("+1234567890123456").success).toBe(false);
  });
  it("rejects malformed input instead of stripping arbitrary characters", () => {
    expect(normalizeContactPhone("+44abc7785991822")).toBe("");
    expect(normalizeContactPhone("++447785991822")).toBe("");
    expect(normalizeContactPhone("+0123456789")).toBe("");
  });
});