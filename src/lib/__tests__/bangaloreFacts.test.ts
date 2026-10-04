/// <reference types="node" />
import { describe, it, expect } from "vitest";
import fs from "node:fs";
import { BANGALORE_FACTS, BANGALORE_DIRECT_ANSWER, BANGALORE_FAQS } from "@/data/bangaloreFacts";
import { PUBLISHED_PINS, PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES, PUBLISHED_FIXED_ONE_WAY_ROUTES } from "@/data/canonicalFacts";
import { pinnedFareFor, pinnedRouteIdFor } from "@/lib/pinnedFare";
import { allRoutes } from "@/data/allRoutes";
import { fareDestinations, fareClusterMeta } from "@/data/fareDestinations";
import { routeContentMap } from "@/data/routeContent";

const F = { sedan: 6500, suv: 9500, crysta: 11640, tempo: 21500 };

describe("Chennai ↔ Bengaluru owner-confirmed facts", () => {
  it("canonical source holds the confirmed values", () => {
    expect(BANGALORE_FACTS.distanceKm).toBe(330);
    expect(BANGALORE_FACTS.fares).toEqual(F);
  });

  it("is pinned, all-inclusive and fixed one-way", () => {
    const p = PUBLISHED_PINS.CHENNAI_BANGALORE;
    expect(p.sedan?.fare).toBe(F.sedan);
    expect(p.suv?.fare).toBe(F.suv);
    expect(p.crysta?.fare).toBe(F.crysta);
    expect(p.tempo?.fare).toBe(F.tempo);
    expect(PUBLISHED_DISTANCES.CHENNAI_BANGALORE).toBe(330);
    expect(ALL_INCLUSIVE_ROUTES.has("CHENNAI_BANGALORE")).toBe(true);
    expect(PUBLISHED_FIXED_ONE_WAY_ROUTES.has("CHENNAI_BANGALORE")).toBe(true);
  });

  it("booking + quotation resolve to published fares in both directions", () => {
    for (const [a, b] of [["Chennai", "Bangalore"], ["Bengaluru", "Chennai"], ["T Nagar, Chennai", "Whitefield, Bengaluru"]]) {
      expect(pinnedRouteIdFor(a, b)).toBe("CHENNAI_BANGALORE");
      expect(pinnedFareFor(a, b, "sedan", "outstation-oneway")?.total).toBe(F.sedan);
      expect(pinnedFareFor(a, b, "suv", "outstation-oneway")?.total).toBe(F.suv);
      expect(pinnedFareFor(a, b, "crysta", "outstation-oneway")?.total).toBe(F.crysta);
      expect(pinnedFareFor(a, b, "tempo", "outstation-oneway")?.total).toBe(F.tempo);
      expect(pinnedFareFor(a, b, "sedan", "outstation-oneway")?.allInclusive).toBe(true);
    }
    // Round trip keeps the generic per-km tariff.
    expect(pinnedFareFor("Chennai", "Bangalore", "tempo", "outstation-roundtrip")).toBeNull();
    // Bangalore → Kanchipuram is not this corridor.
    expect(pinnedRouteIdFor("Bangalore", "Kanchipuram")).toBeNull();
  });

  it("route registry and fare page publish the same values", () => {
    const r = allRoutes.find((x) => x.id === "chennai-bangalore")!;
    expect(r.distance).toBe(330);
    expect(r.sedanFare.min).toBe(F.sedan);
    expect(r.suvFare.min).toBe(F.suv);
    expect(r.maxiCabFare.min).toBe(F.tempo);
    const d = fareDestinations.bangalore;
    expect(d.distanceKm).toBe(330);
    expect(d.fares.sedan.oneWay).toBe(F.sedan);
    expect(d.fares.suv.oneWay).toBe(F.suv);
    expect(d.fares.crysta.oneWay).toBe(F.crysta);
    expect(d.fares.tempo.oneWay).toBe(F.tempo);
    const m = fareClusterMeta(d);
    expect(m.title).toContain("₹6,500");
    expect(m.description).toContain("₹9,500");
    expect(m.description).toContain("330 km");
    expect(m.intro).toBe(BANGALORE_DIRECT_ANSWER);
  });

  it("direct answer and FAQs carry all four fares, distance and route caveat", () => {
    for (const s of ["330 km", "₹6,500", "₹9,500", "₹11,640", "₹21,500", "all-inclusive", "Andhra Pradesh"]) {
      expect(BANGALORE_DIRECT_ANSWER).toContain(s);
    }
    expect(BANGALORE_FAQS[0].a).toMatch(/₹6,500.*₹9,500.*₹11,640.*₹21,500/);
    expect(BANGALORE_FAQS.find((f) => /Tempo/.test(f.q))!.a).not.toMatch(/₹24\/km[^.]*one-way/);
  });

  it("generic route FAQ fare answer matches the registry", () => {
    const f = routeContentMap["chennai-bangalore"]?.faqs.find((x) => /cab fare from Chennai to Bangalore/.test(x.question));
    if (f) {
      expect(f.answer).not.toMatch(/₹8,600|₹4,900|₹4,200|350 km/);
    }
  });

  const surfaces = [
    "src/pages/ChennaiToBangaloreTaxi.tsx",
    "src/pages/DropTaxiChennai.tsx",
    "src/pages/OneWayCabChennai.tsx",
    "src/pages/OutstationTaxiChennai.tsx",
    "src/pages/FAQPage.tsx",
    "src/components/FAQ.tsx",
    "src/components/PopularRoutes.tsx",
    "src/pages/Routes.tsx",
    "src/pages/Tariff.tsx",
    "src/data/routeDetails.ts",
    "src/data/destinationKnowledge.ts",
    "src/data/routeComparisons.ts",
    "src/data/chennaiLocalities.ts",
    "scripts/vite-plugin-prerender.mjs",
    "public/llms.txt",
  ];
  for (const f of surfaces) {
    it(`${f}: no banned Bangalore values`, () => {
      const s = fs.readFileSync(f, "utf8");
      expect(s).not.toMatch(/Bangalore[^\n]{0,200}(350 ?km|₹8,600|₹4,900|₹4,200)/);
      expect(s).not.toMatch(/(350 ?km|₹8,600|₹4,900|₹4,200)[^\n]{0,80}Bangalore/);
    });
  }
});

describe("Connected Bangalore surfaces (60/60 blockers)", () => {
  it("Popular Routes card shows 330 km for Bangalore", () => {
    const s = fs.readFileSync("src/components/PopularRoutes.tsx", "utf8");
    const block = s.slice(s.indexOf('to: "Bangalore"'), s.indexOf('to: "Bangalore"') + 200);
    expect(block).toMatch(/distance: "330 km"/);
  });

  it("every locality Bangalore route uses the confirmed 330 km / ₹6,500", async () => {
    const { chennaiLocalities } = await import("@/data/chennaiLocalities");
    for (const loc of chennaiLocalities as any[]) {
      for (const r of loc.popularRoutes ?? []) {
        if (/bangalore|bengaluru/i.test(r.destination)) {
          expect({ slug: loc.slug, d: r.distance, f: r.fare }).toEqual({ slug: loc.slug, d: "330 km", f: "₹6,500" });
        }
      }
      for (const q of loc.faqs ?? []) {
        if (/bangalore|bengaluru/i.test(q.question)) {
          expect(q.answer).not.toMatch(/toll[^.]*extra|₹6,500-7,500|3[4-6][05] km/i);
        }
      }
    }
  });
});
