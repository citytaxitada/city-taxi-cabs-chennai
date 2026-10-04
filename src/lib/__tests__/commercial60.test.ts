/// <reference types="node" />
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";
import { fareDestinationList, fareClusterMeta } from "@/data/fareDestinations";

const read = (p: string) => fs.readFileSync(p, "utf8");
const inr = (n: number) => n.toLocaleString("en-IN");

describe("60-URL commercial truth — fare pages vs route registry", () => {
  for (const d of fareDestinationList) {
    if (d.published) continue; // owner-pinned fixed fare (Pondicherry) has its own suite
    const r = allRoutes.find((x) => x.id === d.routeSlug.replace(/^chennai-to-(.+)-taxi$/, "chennai-$1"))!;
    it(`${d.slug}: sedan/SUV/distance match allRoutes`, () => {
      expect(r).toBeTruthy();
      expect(d.fares.sedan.oneWay).toBe(r.sedanFare.min);
      expect(d.fares.suv.oneWay).toBe(r.suvFare.min);
      expect(d.distanceKm).toBe(r.distance);
    });
    it(`${d.slug}: title/description/FAQ quote the same fares`, () => {
      const m = fareClusterMeta(d);
      expect(m.title).toContain(`₹${inr(r.sedanFare.min)}`);
      expect(m.description).toContain(`₹${inr(r.suvFare.min)}`);
      expect(m.description.length).toBeLessThanOrEqual(160);
      expect(d.faqs[0].a).toContain(`₹${inr(r.sedanFare.min)}`);
    });
  }
});

describe("route FAQ fare answers mirror the route registry", () => {
  for (const r of allRoutes) {
    const c = routeContentMap[r.id];
    const f = c?.faqs.find((x) => x.question === `What is the cab fare from Chennai to ${r.to}?`);
    if (!f || !f.answer.startsWith(`Chennai to ${r.to} cab fare starts at`)) continue;
    it(`${r.id}: FAQ sedan/SUV = allRoutes min`, () => {
      expect(f.answer).toContain(`₹${inr(r.sedanFare.min)} for Sedan`);
      expect(f.answer).toContain(`₹${inr(r.suvFare.min)} for SUV`);
    });
  }
});

describe("no stale commercial values on audited surfaces", () => {
  const files = [
    "scripts/vite-plugin-prerender.mjs",
    "src/config/seoConfig.ts",
    "src/pages/DropTaxiChennai.tsx",
    "src/pages/OneWayCabChennai.tsx",
    "src/pages/OutstationTaxiChennai.tsx",
    "src/data/fareDestinations.ts",
  ];
  for (const f of files) {
    it(`${f}: no Bangalore ₹4,900 / Madurai ₹6,900 / MAA→Vellore ₹2,600`, () => {
      const s = read(f);
      expect(s).not.toMatch(/Bangalore[^.\n]{0,40}₹4,900/);
      expect(s).not.toMatch(/Madurai[^.\n]{0,20}₹6,900/);
      expect(s).not.toMatch(/MAA[^.\n]{0,15}Vellore ₹2,600/);
    });
  }
  it("Kanchipuram has no competing ₹1,400 hand-written override", () => {
    const s = read("scripts/vite-plugin-prerender.mjs");
    expect(s).not.toContain("'/chennai-to-kanchipuram-taxi': {");
    expect(s).not.toMatch(/Kanchipuram[^\n]{0,60}₹1,400/);
  });
  it("Nellore route copy uses the registry distance", () => {
    const r = allRoutes.find((x) => x.id === "chennai-nellore")!;
    expect(routeContentMap["chennai-nellore"].routeDescription).toContain(`${r.distance} km`);
  });
});
