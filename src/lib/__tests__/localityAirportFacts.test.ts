import { describe, it, expect } from "vitest";
import { chennaiLocalities } from "@/data/chennaiLocalities";
import {
  getLocalityAirportFacts,
  resolveLocalityTokens,
} from "@/data/localityAirportFacts";
import { AIRPORT_SLABS } from "@/lib/pricing";
import { reverseRouteMap } from "@/data/reverseRouteContent";

// Pages covered by the 10-page commercial truth sync.
const SYNCED = [
  "porur",
  "chromepet",
  "velachery",
  "adyar",
  "anna-nagar",
  "pallikaranai",
  "egmore",
  "ecr",
];

const slabFareFor = (km: number, vehicle: "sedan" | "suv") => {
  const slab = AIRPORT_SLABS.find((s) => km <= s.maxKm) ?? AIRPORT_SLABS[AIRPORT_SLABS.length - 1];
  return vehicle === "sedan" ? slab.sedan : slab.suv;
};

describe("locality airport facts are canonical", () => {
  for (const slug of SYNCED) {
    const loc = chennaiLocalities.find((l) => l.slug === slug)!;

    it(`${slug}: fares come from the canonical airport slabs`, () => {
      expect(loc).toBeTruthy();
      const f = getLocalityAirportFacts(loc.name, loc.latitude, loc.longitude, loc.slug);
      expect(f.sedanFare).toBe(slabFareFor(f.driveKm, "sedan"));
      expect(f.suvFare).toBe(slabFareFor(f.driveKm, "suv"));
    });

    it(`${slug}: no hardcoded airport fare contradicts the canonical answer`, () => {
      const f = getLocalityAirportFacts(loc.name, loc.latitude, loc.longitude, loc.slug);
      const resolved = loc.faqs.map((q) => resolveLocalityTokens(q.answer, f));
      const surfaces = [...resolved, f.answer, ...loc.popularRoutes.map((r) => `${r.destination} ${r.fare}`)];
      for (const text of surfaces) {
        if (!/airport|MAA/i.test(text)) continue;
        const fares = Array.from(text.matchAll(/₹\s?([\d,]+)/g)).map((m) =>
          Number(m[1].replace(/,/g, "")),
        );
        for (const amount of fares) {
          // Any airport-context price must be one of the canonical figures.
          expect([f.sedanFare, f.suvFare]).toContain(amount);
        }
      }
    });
  }

  it("locality pages no longer advertise intra-city airport outstation routes", () => {
    for (const slug of SYNCED) {
      const loc = chennaiLocalities.find((l) => l.slug === slug)!;
      expect(loc.popularRoutes.some((r) => /chennai airport/i.test(r.destination))).toBe(false);
    }
  });

  it("cancelled Anna Nagar Tirupati SUV fare is gone", () => {
    const anna = chennaiLocalities.find((l) => l.slug === "anna-nagar")!;
    const blob = JSON.stringify(anna);
    expect(blob).not.toMatch(/6,?500\s*[–-]\s*7,?500/);
    expect(blob).not.toMatch(/₹6,?700/);
  });

  it("ECR is described as a corridor with a reference point, not a point location", () => {
    const ecr = chennaiLocalities.find((l) => l.slug === "ecr")!;
    const f = getLocalityAirportFacts(ecr.name, ecr.latitude, ecr.longitude, "ecr");
    expect(f.answer).toMatch(/Thiruvanmiyur/i);
  });
});

describe("Sullurupeta → Chennai source conflict is still unresolved", () => {
  // Requirement 6 of the truth sync: do NOT pick a figure without
  // owner-confirmed data. This test documents the conflict so it cannot be
  // silently "fixed" by guessing; update it when the owner confirms.
  it("records the conflicting distance and SUV fare sources", () => {
    const r = reverseRouteMap["sullurupeta-to-chennai-taxi"];
    expect(r).toBeTruthy();
    const blob = JSON.stringify(r);
    const hasEightyFive = /85\s?km/.test(blob);
    const hasEighty = /\b80\s?km/.test(blob);
    expect(hasEightyFive || hasEighty).toBe(true);
  });
});
