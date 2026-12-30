import { describe, expect, it } from "vitest";
import mcp from "../index";

type AnyTool = { name: string; handler: (input: unknown, ctx?: unknown) => unknown };
const tools = mcp.tools as unknown as AnyTool[];
async function call(name: string, input: Record<string, unknown>) {
  const res = (await tools.find((t) => t.name === name)!.handler(input, {})) as {
    content: { text: string }[]; structuredContent?: Record<string, any>;
  };
  return (res.structuredContent ?? JSON.parse(res.content[0].text)) as Record<string, any>;
}

// Owner-confirmed Sri City matrix: all-inclusive one-way, up to 90 km.
const SRI_CITY = { sedan: "₹3,000", suv: "₹4,500", crysta: "₹5,500", maxiCab: "₹10,500" };

describe("MCP quotes owner-pinned fixed fares, never estimates", () => {
  it.each([
    "Chennai Airport to Sri City",
    "taxi fare from chennai airport to sri city",
    "Chennai to Sri City",
    "Chennai Central to Sri City",
    "CMBT Koyambedu to Sri City",
  ])("search_routes: %s", async (query) => {
    const r = (await call("search_routes", { query })).data.routes[0];
    expect(r.fareStatus).toBe("PUBLISHED");
    expect(r.allInclusive).toBe(true);
    expect(r.fares).toMatchObject(SRI_CITY);
  });

  it("get_route_fare keeps the airport origin for Sri City", async () => {
    const f = await call("get_route_fare", { destination: "Chennai Airport to Sri City" });
    expect(f.routeId).toBe("CHENNAI_AIRPORT_SRI_CITY");
    expect(f.fares).toMatchObject(SRI_CITY);
    expect(f.note).toContain("inclusive of all charges");
  });

  it("get_route_fare for plain Sri City is the fixed generic fare", async () => {
    const f = await call("get_route_fare", { destination: "Sri City" });
    expect(f.fareStatus).toBe("PUBLISHED");
    expect(f.fares.sedan).toBe("₹3,000");
  });

  it("Kilambakkam to Sri City uses its own pinned fare", async () => {
    const f = await call("get_route_fare", { destination: "Kilambakkam to Sri City" });
    expect(f.fares.sedan).toBe("₹3,500");
    expect(f.distance).toBe("Confirmed at enquiry");
  });

  it("Gummidipoondi to Chennai Airport uses the cluster fare", async () => {
    const f = await call("get_route_fare", { destination: "Gummidipoondi to Chennai Airport" });
    expect(f.fares.sedan).toBe("₹1,800");
    expect(f.fares.suv).toBe("₹2,800");
  });

  it("Chennai Airport to Pondicherry keeps the airport leg", async () => {
    const f = await call("get_route_fare", { destination: "Chennai Airport to Pondicherry" });
    expect(f.routeId).toBe("CHENNAI_AIRPORT_PONDICHERRY");
    expect(f.fares.sedan).toBe("₹3,200");
  });
});

 it.each(["Pondicherry", "Chennai Airport to Pondicherry", "Pondicherry to Chennai"])("Tempo fixed drop and one-day package are exposed for %s", async (destination) => {
   const f = await call("get_route_fare", { destination });
   expect(f.fares.maxiCab).toBe("₹12,600");
   expect(f.pondicherryTempo.oneWay).toBe(12600);
   expect(f.pondicherryTempo.roundTrip).toBe(14600);
   expect(f.pondicherryTempo.roundTripKm).toBe(400);
   expect(f.pondicherryTempo.extraKm).toBe(25);
 });
