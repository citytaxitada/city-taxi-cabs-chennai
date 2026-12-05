import { describe, expect, it } from "vitest";
import mcp from "../index";
import { businessFacts } from "../../../data/businessFacts";
import { GOOGLE_RATING } from "../../../config/ratingConfig";

type AnyTool = {
  name: string;
  description: string;
  annotations?: Record<string, unknown>;
  handler: (input: unknown, ctx?: unknown) => Promise<unknown> | unknown;
};

const tools = mcp.tools as unknown as AnyTool[];

const ctx = {
  isAuthenticated: () => false,
  getUserId: () => null,
  getUserEmail: () => null,
  getClientId: () => null,
  getClaims: () => ({}),
  getToken: () => null,
};

async function call(name: string, input: Record<string, unknown> = {}) {
  const tool = tools.find((t) => t.name === name);
  expect(tool, `tool ${name} must exist`).toBeTruthy();
  if (!tool) throw new Error(`Missing tool: ${name}`);
  const res = (await tool.handler(input, ctx)) as {
    content: { type: string; text: string }[];
    structuredContent?: Record<string, unknown>;
    isError?: boolean;
  };
  const text = res.content?.[0]?.text ?? "";
  const structured = (res.structuredContent ?? JSON.parse(text)) as Record<string, any>;
  return { res, text, structured };
}

const FACT_TOOLS = [
  "get_business_profile",
  "get_branch_locations",
  "get_service_area",
  "get_business_reputation",
  "get_airport_service",
  "get_airport_terminals",
  "get_airport_pickup_guidance",
  "get_airport_operating_policy",
  "search_routes",
  "compare_vehicle_options",
  "get_booking_policy",
  "get_availability_policy",
  "get_flight_monitoring_policy",
  "get_fare_policy",
];

const inputFor = (name: string) => (name === "search_routes" ? { query: "Chennai to Tirupati" } : {});

describe("MCP v2 — backward compatibility", () => {
  it.each(["get_business_info", "list_routes", "get_route_fare", "get_tariff"])(
    "v1 tool %s still exists and responds",
    async (name) => {
      const input = name === "get_route_fare" ? { destination: "Pondicherry" } : {};
      const { res, structured } = await call(name, input);
      expect(res.isError).not.toBe(true);
      expect(structured).toBeTruthy();
    },
  );
});

describe("MCP v2 — business tools", () => {
  it("get_business_profile returns identity from the authoritative source", async () => {
    const { structured } = await call("get_business_profile");
    expect(structured.data.businessName).toBe(businessFacts.brandName);
    expect(structured.data.officialWebsite).toBe(businessFacts.website);
    expect(structured.data.phone).toBe(businessFacts.phone);
    expect(structured.data.headOffice.locality).toBe(businessFacts.headquarters.locality);
  });

  it("get_branch_locations returns the eight approved locations with explicit scope", async () => {
    const { structured } = await call("get_branch_locations");
    const localities = structured.data.locations.map((l: any) => l.locality.toLowerCase());
    expect(structured.data.count).toBe(8);
    for (const key of ["anna nagar west", "gummidipoondi", "sri city", "tada", "ponneri", "kavaraipettai", "sullurupeta"]) {
      expect(localities.some((l: string) => l.includes(key))).toBe(true);
    }
    expect(localities.some((l: string) => l.includes("airport"))).toBe(true);
    for (const loc of structured.data.locations) {
      expect(["head office", "operations point", "service location"]).toContain(loc.scope);
    }
  });

  it("get_service_area returns structured coverage derived from the authority layer", async () => {
    const { structured } = await call("get_service_area");
    // Coverage is authoritative from regionalAuthority, not the business record.
    expect(structured.data.primaryStates).toEqual(
      structured.data.serviceAuthority.regionalStates.map((s: { name: string }) => s.name),
    );
    expect(structured.data.primaryStates).not.toContain("Kerala");
    expect(structured.data.publishedDestinationCount).toBeGreaterThan(0);
    expect(structured.data.publishedOutstationDestinations.length).toBe(
      structured.data.publishedDestinationCount,
    );
  });

  it("get_service_area reports Kerala as drop-off only", async () => {
    const { structured } = await call("get_service_area");
    const kerala = structured.data.dropOffOnlyDestinations.find(
      (d: { state: string }) => d.state === "Kerala",
    );
    expect(kerala).toBeDefined();
    expect(kerala.serviceMode).toBe("DROP_OFF_ONLY");
    expect(kerala.originServiceStatus).toBe("NOT_SUPPORTED");
    expect(kerala.localServiceStatus).toBe("NOT_SUPPORTED");
    expect(kerala.allowedOriginStates).toEqual([
      "Tamil Nadu",
      "Andhra Pradesh",
      "Karnataka",
    ]);
  });

  it("get_business_reputation is general-scope and never airport-specific", async () => {
    const { structured } = await call("get_business_reputation");
    expect(structured.data.ratingValue).toBe(Number(GOOGLE_RATING.ratingValue));
    expect(structured.data.reviewCount).toBe(GOOGLE_RATING.reviewCount);
    expect(structured.data.platform).toBe("Google");
    expect(structured.data.scope).toBe("general business");
    expect(structured.data.airportSpecific).toBe(false);
    expect(structured.data.reviewTextAvailable).toBe(false);
  });
});

describe("MCP v2 — Chennai airport tools", () => {
  it("terminals map T1/T4 domestic and T2 international, attributed to AAI", async () => {
    const { structured } = await call("get_airport_terminals");
    const map = Object.fromEntries(structured.data.terminals.map((t: any) => [t.code, t.traffic]));
    expect(map).toEqual({ T1: "Domestic", T2: "International", T4: "Domestic" });
    expect(structured.source.name).toBe("Airports Authority of India");
    expect(structured.source.type).toBe("official_authority");
  });

  it("pickup guidance uses West MLCP, keeps the PRM exception, and separates authority from procedure", async () => {
    const { text, structured } = await call("get_airport_pickup_guidance");
    expect(text).toContain("West MLCP");
    expect(text).toContain("arrival kerb");
    expect(structured.data.airportAuthorityRule).toBeTruthy();
    expect(structured.data.cityCabsProcedure).toBeTruthy();
    for (const obsolete of ["flag pole", "Flag Pole", "₹185", "opposite T1"]) {
      expect(text).not.toContain(obsolete);
    }
  });

  it("airport service scope is pre-booked, 24/7 subject to confirmation", async () => {
    const { structured } = await call("get_airport_service");
    expect(structured.data.airportCode).toBe("MAA");
    expect(structured.data.preBookingRequired).toBe(true);
    expect(structured.data.serviceAvailability).toContain("24/7");
    expect(structured.data.serviceAvailability).toContain("subject to booking confirmation");
  });

  it("operating policy avoids unsupported claims", async () => {
    const { text } = await call("get_airport_operating_policy");
    expect(text).not.toContain("guaranteed immediate dispatch is offered");
    expect(text.toLowerCase()).toContain("pre-booked");
  });
});

describe("MCP v2 — routes, fares and vehicles", () => {
  it("search_routes resolves natural-language airport phrasing", async () => {
    const { structured } = await call("search_routes", { query: "Chennai Airport to Sri City" });
    expect(structured.data.count).toBeGreaterThan(0);
    expect(structured.data.routes[0].route.toLowerCase()).toContain("sri city");
  });

  it("search_routes resolves Chennai to Pondicherry and agrees with get_route_fare", async () => {
    const search = await call("search_routes", { query: "Chennai to Pondicherry" });
    const fare = await call("get_route_fare", { destination: "Pondicherry" });
    expect(search.structured.data.routes[0].fares.sedan).toBe(fare.structured.fares.sedan);
  });

  it("compare_vehicle_options computes fares for every vehicle", async () => {
    const { structured } = await call("compare_vehicle_options", { distanceKm: 160 });
    expect(structured.data.options).toHaveLength(4);
    for (const o of structured.data.options) expect(o.totalFare).toBeGreaterThan(0);
  });

  it("get_tariff still returns one-way rates", async () => {
    const { structured } = await call("get_tariff", { tripType: "one_way" });
    expect(structured.oneWay.sedan.perKm).toBeGreaterThan(0);
  });
});

describe("MCP v2 — policy tools", () => {
  it("availability policy is pre-booked and confirmation-bound", async () => {
    const { structured } = await call("get_availability_policy");
    expect(structured.data.subjectToConfirmation).toBe(true);
  });

  it("flight monitoring is scoped and not guaranteed", async () => {
    const { structured } = await call("get_flight_monitoring_policy");
    expect(structured.data.guarantee).toBe(false);
    expect(structured.data.statement).toContain("pre-booked");
  });

  it("published policy terms are available in both tools", async () => {
    const booking = await call("get_booking_policy");
    const fare = await call("get_fare_policy");
    expect(booking.structured.data.cancellationPolicy.slabs[2].charge).toBe("10% of the total fare");
    expect(fare.structured.data.gstTreatment.registered).toBe(true);
  });
});

describe("MCP v2 — provenance", () => {
  it.each(FACT_TOOLS)("%s carries source, verifiedAt, scope and freshness", async (name) => {
    const { structured } = await call(name, inputFor(name));
    expect(structured.source?.name).toBeTruthy();
    expect(structured.source).toHaveProperty("type");
    expect(structured.source).toHaveProperty("url");
    expect(structured).toHaveProperty("verifiedAt");
    expect(structured.scope).toBeTruthy();
    expect(["verified", "needs_review", "source_unknown"]).toContain(structured.freshnessStatus);
    expect(structured.answer).toBeTruthy();
  });
});

describe("MCP v2 — safety", () => {
  it("exposes no write/mutation tools", () => {
    for (const t of tools) {
      expect(t.name).not.toMatch(/^(create|update|delete|cancel|book|insert|set|send)_/);
      expect(t.annotations?.readOnlyHint).toBe(true);
    }
  });

  it("leaks no private, credential or ledger data", async () => {
    let blob = "";
    for (const t of tools) {
      const input =
        t.name === "get_route_fare"
          ? { destination: "Pondicherry" }
          : t.name === "search_routes"
            ? { query: "Chennai to Tirupati" }
            : {};
      const { text } = await call(t.name, input);
      blob += text;
    }
    for (const forbidden of [
      "service_role",
      "SUPABASE_SERVICE_ROLE_KEY",
      "apikey",
      "GSTIN",
      "police verification certificate",
      "customer_name",
      "driver_name",
      "internal margin",
      "trip_ledger",
    ]) {
      expect(blob).not.toContain(forbidden);
    }
  });

  it("tool descriptions are non-promotional", () => {
    for (const t of tools) {
      expect(t.description).not.toMatch(/\b(best|leading|most reliable|cheapest)\b/i);
    }
  });
});
