import { describe, it, expect } from "vitest";
import { CHENNAI_HOTELS, arrivalTransferHref, departureTransferHref, tripPlannerHref, isAirportText } from "@/data/chennaiHotels";
import { parseBookingPrefill } from "@/components/HeroBookingPanel";

const parse = (href: string) => parseBookingPrefill(href.slice(href.indexOf("?"), href.indexOf("#") > 0 ? href.indexOf("#") : undefined));

describe("hotel transfers", () => {
  it("arrival prefills MAA as pickup and the hotel as drop", () => {
    const p = parse(arrivalTransferHref("ITC Grand Chola", "Guindy"));
    expect(p).toEqual({ pickup: "Chennai Airport", drop: "ITC Grand Chola, Guindy, Chennai", serviceType: "airport-transfer", routeId: "" });
  });
  it("departure reverses direction and stays an airport transfer", () => {
    const p = parse(departureTransferHref("Taj Coromandel", "Nungambakkam"));
    expect(p?.pickup).toBe("Taj Coromandel, Nungambakkam, Chennai");
    expect(p?.drop).toBe("Chennai Airport");
    expect(p?.serviceType).toBe("airport-transfer");
  });
  it("hotel registry publishes no fares, distances or ratings", () => {
    for (const h of CHENNAI_HOTELS) expect(Object.keys(h).sort()).toEqual(["area", "id", "name"]);
  });
  it("trip planner receives the hotel as start", () => {
    expect(new URLSearchParams(tripPlannerHref("Park Hyatt Chennai").split("?")[1]).get("start")).toBe("Park Hyatt Chennai");
  });
  it("detects airport endpoints", () => {
    expect(isAirportText("Chennai Airport")).toBe(true);
    expect(isAirportText("ITC Grand Chola, Guindy")).toBe(false);
  });
});
