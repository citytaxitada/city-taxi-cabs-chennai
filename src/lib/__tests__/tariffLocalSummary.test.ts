import { describe, it, expect } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { LOCAL_PACKAGE_ROWS, LOCAL_PROGRESSION_TEXT, LOCAL_CAPACITY, OUTSTATION_SCOPES, renderTariffLocalSummaryHtml } from "@/data/tariffLocalSummary";

const APPROVED =
  "For local full-day packages, exceeding either 12 hours or 120 km moves the booking to the next applicable package level. Each additional level costs ₹250 for a Sedan or ₹350 for an SUV and covers an additional 1 hour and 10 km. If both limits are exceeded within the same level, only one increment applies. Additional usage is calculated and confirmed by our operations team.";

const row = (id: string) => LOCAL_PACKAGE_ROWS.find((r) => r.id === id)!;

describe("tariff local summary", () => {
  it("publishes exactly the six approved package prices", () => {
    expect(LOCAL_PACKAGE_ROWS.map((r) => [r.id, r.hours, r.km, r.price])).toEqual([
      ["sedan-12h", 12, 120, 3300], ["sedan-13h", 13, 130, 3550],
      ["suv-12h", 12, 120, 4700], ["suv-13h", 13, 130, 5050],
      ["tempo-12h", 12, 120, 10500], ["crysta-15h", 15, 150, 6300],
    ]);
  });
  it("never fabricates a Tempo extension fare", () => {
    expect(LOCAL_PACKAGE_ROWS.filter((r) => r.vehicle === "Tempo Traveller")).toHaveLength(1);
  });
  it("Crysta is 15h/150km, never 12h/120km", () => {
    expect(row("crysta-15h").note).toContain("not a 12 hours / 120 km package");
  });
  it("capacities exclude the driver", () => {
    expect(LOCAL_CAPACITY).toEqual({ sedan: 4, suv: 6, tempo: 12, crysta: 6 });
  });
  it("progression wording is verbatim", () => {
    expect(LOCAL_PROGRESSION_TEXT).toBe(APPROVED);
  });
  it("outstation scopes: one-way vs round-trip, Crysta/Tempo round-trip only", () => {
    expect(OUTSTATION_SCOPES.sedan).toEqual({ oneWay: { perKm: 15, minKm: 130 }, roundTrip: { perKm: 14, minKmPerDay: 250 } });
    expect(OUTSTATION_SCOPES.suv).toEqual({ oneWay: { perKm: 22, minKm: 130 }, roundTrip: { perKm: 18, minKmPerDay: 250 } });
    expect(OUTSTATION_SCOPES.crysta).toEqual({ oneWay: null, roundTrip: { perKm: 21, minKmPerDay: 250 } });
    expect(OUTSTATION_SCOPES.tempo).toEqual({ oneWay: null, roundTrip: { perKm: 25, minKmPerDay: 250 } });
  });
  it("static HTML has one H2, a table with headers, all prices and the progression text", () => {
    const html = renderTariffLocalSummaryHtml();
    expect(html.match(/<h2/g)).toHaveLength(1);
    expect(html).not.toContain("<h1");
    expect(html).toContain('<th scope="col"');
    for (const p of ["₹3,300", "₹3,550", "₹4,700", "₹5,050", "₹10,500", "₹6,300"]) expect(html).toContain(p);
    expect(html).toContain(APPROVED);
    expect(html).not.toMatch(/display:\s*none/);
  });
  const dist = "dist/tariff/index.html";
  it.runIf(existsSync(dist))("built dist/tariff/index.html contains the commercial content", () => {
    const html = readFileSync(dist, "utf8");
    expect(html).toContain('id="local-chennai-summary"');
    for (const p of ["₹3,300", "₹3,550", "₹4,700", "₹5,050", "₹10,500", "₹6,300"]) expect(html).toContain(p);
    expect(html).toContain(APPROVED);
    expect(html.match(/<h1[\s>]/g)).toHaveLength(1);
  });
});
