import { describe, it, expect } from "vitest";
import { parseBookingPrefill } from "@/components/HeroBookingPanel";
import { arrivalTransferHref, departureTransferHref } from "@/data/chennaiHotels";

const search = (href: string) => href.slice(href.indexOf("?"), href.indexOf("#"));

describe("airport transfer → booking form handoff", () => {
  it("arrival: airport is pickup, hotel is drop, airport-transfer selected", () => {
    const p = parseBookingPrefill(search(arrivalTransferHref("ITC Grand Chola", "Guindy")));
    expect(p).toMatchObject({ pickup: "Chennai Airport", drop: "ITC Grand Chola, Guindy, Chennai", serviceType: "airport-transfer" });
  });
  it("departure: hotel is pickup, airport is drop", () => {
    const p = parseBookingPrefill(search(departureTransferHref("Taj Coromandel", "Nungambakkam")));
    expect(p).toMatchObject({ pickup: "Taj Coromandel, Nungambakkam, Chennai", drop: "Chennai Airport", serviceType: "airport-transfer" });
  });
  it("manual text with spaces and symbols survives encoding", () => {
    const p = parseBookingPrefill(search(arrivalTransferHref("The Westin & Spa, Velachery")));
    expect(p?.drop).toBe("The Westin & Spa, Velachery");
  });
  it("links target the booking section", () => {
    expect(arrivalTransferHref("X").endsWith("#booking")).toBe(true);
  });
});
