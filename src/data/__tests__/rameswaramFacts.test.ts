import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { RAMESWARAM_PRIMARY, RAMESWARAM_ALTERNATE, RAMESWARAM_TEXT } from "../rameswaramFacts";
import { allRoutes } from "../allRoutes";
import { routeContentMap } from "../routeContent";
import { MAA_PICKUP_ACCESS_CHARGE, MAA_PINNED_PARKING_INCLUDED } from "../airportFacts";
import { AIRPORT_CORRIDOR_COMMON } from "../airportCorridors";

const root = join(__dirname, "../../..");
const read = (p: string) => readFileSync(join(root, p), "utf8");

describe("Rameswaram owner-confirmed route facts", () => {
  it("holds 540 km / 10 h via Pudukkottai–Karaikudi and 610 km / 11 h via Madurai", () => {
    expect([RAMESWARAM_PRIMARY.distanceKm, RAMESWARAM_PRIMARY.hours]).toEqual([540, 10]);
    expect([RAMESWARAM_ALTERNATE.distanceKm, RAMESWARAM_ALTERNATE.hours]).toEqual([610, 11]);
    expect(RAMESWARAM_PRIMARY.via).toBe("Pudukkottai and Karaikudi");
    expect(RAMESWARAM_ALTERNATE.via).toBe("Madurai");
  });

  it("route registry matches the headline option", () => {
    const r = allRoutes.find((x) => x.id === "chennai-rameswaram")!;
    expect(r.distance).toBe(RAMESWARAM_PRIMARY.distanceKm);
    expect(r.distanceDisplay).toBe(RAMESWARAM_TEXT.distance);
    expect(r.duration).toBe(RAMESWARAM_TEXT.duration);
  });

  it("route page copy and FAQs state both options", () => {
    const c = routeContentMap["chennai-rameswaram"];
    expect(c.routeDescription).toContain(RAMESWARAM_TEXT.options);
    expect(c.faqs.some((f) => f.answer === RAMESWARAM_TEXT.options)).toBe(true);
    expect(c.faqs.some((f) => f.answer.includes("540 km") && f.answer.includes("10 hours"))).toBe(true);
  });

  it("destination guide, tariff table and llms.txt carry the confirmed figures", () => {
    const dk = read("src/data/destinationKnowledge.ts");
    expect(dk).toContain(RAMESWARAM_TEXT.options);
    expect(dk).toContain("540 km via Pudukkottai and Karaikudi; 610 km via Madurai");
    expect(read("src/pages/Tariff.tsx")).toContain('pinRouteId: "CHENNAI_RAMESWARAM"');
    expect(read("src/pages/Tariff.tsx")).toContain('pinRouteId: "CHENNAI_RAMESWARAM_VIA_MADURAI"');
    const llms = read("public/llms.txt");
    expect(llms).toMatch(/chennai-to-rameswaram-taxi\): 540 km.*610 km/);
  });

  it("no public source publishes the retired 550/560/580 km Rameswaram figures", () => {
    const files: string[] = [];
    const walk = (dir: string) => {
      for (const n of readdirSync(dir)) {
        const p = join(dir, n);
        if (statSync(p).isDirectory()) { if (n !== "__tests__" && n !== "integrations") walk(p); }
        else if (/\.(ts|tsx)$/.test(n) && !/\.test\./.test(n)) files.push(p);
      }
    };
    walk(join(root, "src"));
    files.push(join(root, "public/llms.txt"), join(root, "scripts/vite-plugin-prerender.mjs"));
    const bad: string[] = [];
    for (const f of files) {
      readFileSync(f, "utf8").split("\n").forEach((line, i) => {
        if (/rames[h]?waram/i.test(line) && /\b(550|560|580)\s?km\b|km:\s*(550|560|580)\b/i.test(line)) {
          // A line may mention another place at 560 km (e.g. Ooty); only flag when the figure sits beside Rameswaram.
          if (/rames[h]?waram[^.;]{0,60}\b(550|560|580)\b|\b(550|560|580)\s?km[^.;]{0,60}rames[h]?waram/i.test(line)) bad.push(`${f}:${i + 1}`);
        }
      });
    }
    expect(bad).toEqual([]);
  });
});

describe("Airport parking on fixed all-inclusive airport fares", () => {
  it("names Sri City and Pondicherry as parking-included", () => {
    expect(MAA_PINNED_PARKING_INCLUDED).toMatch(/Sri City/);
    expect(MAA_PINNED_PARKING_INCLUDED).toMatch(/Pondicherry/);
    expect(MAA_PINNED_PARKING_INCLUDED).toMatch(/include airport parking/);
  });

  it("the exception follows the general pickup rule in the airport hub", () => {
    const i = AIRPORT_CORRIDOR_COMMON.indexOf(MAA_PICKUP_ACCESS_CHARGE);
    expect(i).toBeGreaterThanOrEqual(0);
    expect(AIRPORT_CORRIDOR_COMMON[i + 1]).toBe(MAA_PINNED_PARKING_INCLUDED);
    const page = read("src/pages/AirportTransfers.tsx");
    expect(page).toContain("${MAA_PICKUP_ACCESS_CHARGE} ${MAA_PINNED_PARKING_INCLUDED}");
    expect(read("scripts/vite-plugin-prerender.mjs")).toContain("af.MAA_PICKUP_ACCESS_CHARGE, af.MAA_PINNED_PARKING_INCLUDED");
    expect(read("src/data/reverseRouteContent.ts")).toContain("GST, parking and driver bata included");
  });
});
