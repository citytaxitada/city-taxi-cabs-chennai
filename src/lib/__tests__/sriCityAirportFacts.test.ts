/// <reference types="node" />
import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { getCanonicalFact, PUBLISHED_DURATIONS_MIN } from "@/data/canonicalFacts";
import { getClusterLeg } from "@/data/clusterLegFacts";
import { sriCityHubPages } from "@/data/sriCityHubPages";
import { pinnedFareFor } from "@/lib/pinnedFare";
import { SRI_CITY_AIRPORT_FACTS, SRI_CITY_AIRPORT_TIME_ANSWER } from "@/data/sriCityAirportFacts";

const vehicles = [
  ["sedan", 3000],
  ["suv", 4500],
  ["crysta", 5500],
  ["tempo", 10500],
] as const;

describe("Chennai Airport (MAA) ↔ Sri City owner-confirmed duration", () => {
  it("publishes one 150-minute canonical fact", () => {
    expect(SRI_CITY_AIRPORT_FACTS.durationMinutes).toBe(150);
    expect(SRI_CITY_AIRPORT_FACTS.durationText).toBe("about 2 hours 30 minutes");
    expect(SRI_CITY_AIRPORT_FACTS.routeText).toBe("NH16 / Chennai–Nellore corridor");
    expect(PUBLISHED_DURATIONS_MIN.CHENNAI_AIRPORT_SRI_CITY).toBe(150);
    expect(getCanonicalFact("CHENNAI_AIRPORT_SRI_CITY")?.duration).toBe(SRI_CITY_AIRPORT_FACTS.durationText);
  });

  it("uses the same time in forward and reverse corridor lookups", () => {
    expect(getClusterLeg("Chennai Airport (MAA)", "Sri City")?.drive).toBe(SRI_CITY_AIRPORT_FACTS.durationText);
    expect(getClusterLeg("Sri City", "Chennai Airport (MAA)")?.drive).toBe(SRI_CITY_AIRPORT_FACTS.durationText);
  });

  it("qualifies the time with the route, ORR option and road conditions", () => {
    expect(SRI_CITY_AIRPORT_TIME_ANSWER).toContain("NH16 / Chennai–Nellore corridor");
    expect(SRI_CITY_AIRPORT_TIME_ANSWER).toContain("ORR via Nallur Toll Plaza may be selected");
    expect(SRI_CITY_AIRPORT_TIME_ANSWER).toContain("traffic and road conditions");
    expect(sriCityHubPages["chennai-airport-to-sri-city"].intro).toContain(SRI_CITY_AIRPORT_TIME_ANSWER);
    expect(sriCityHubPages["sri-city-airport-transfer"].intro).toContain(SRI_CITY_AIRPORT_FACTS.durationText);
  });

  it("preserves the fixed all-inclusive fare in both directions", () => {
    for (const [vehicle, fare] of vehicles) {
      const forward = pinnedFareFor("Chennai Airport MAA", "Sri City", vehicle, "airport_transfer");
      const reverse = pinnedFareFor("Sri City", "Chennai Airport MAA", vehicle, "airport_transfer");
      for (const quote of [forward, reverse]) {
        expect(quote).toMatchObject({
          routeId: "CHENNAI_AIRPORT_SRI_CITY",
          total: fare,
          distanceKm: 90,
          allInclusive: true,
        });
      }
    }
  });

  it("keeps old Airport–Sri City durations out of connected sources", () => {
    const hub = sriCityHubPages["chennai-airport-to-sri-city"];
    const reverseHub = sriCityHubPages["sri-city-airport-transfer"];
    const connectedCopy = [
      hub.description,
      hub.intro,
      ...hub.badges,
      ...hub.highlights.map((item) => item.value),
      ...hub.faqs.map((faq) => faq.a),
      reverseHub.description,
      reverseHub.intro,
      ...reverseHub.highlights.map((item) => item.value),
      fs.readFileSync("public/llms.txt", "utf8").split("\n").find((line) => line.includes("Chennai Airport (MAA) to Sri City")) ?? "",
    ].join("\n");
    expect(connectedCopy).not.toMatch(/2 hr 15|2 h 15|2 hours 15|1 hr 45/i);
  });
});