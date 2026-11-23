import { describe, it, expect } from "vitest";
import { pinnedFareFor, pinnedRouteIdFor } from "@/lib/pinnedFare";
import { inclusionNoteFor, ALL_INCLUSIVE_NOTE } from "@/data/inclusionCopy";
import { PUBLISHED_DISTANCES, ALL_INCLUSIVE_ROUTES } from "@/data/canonicalFacts";

const MATRIX: Record<string, [string, number[]]> = {
  MAS_SRI_CITY: ["MGR Chennai Central Railway Station", [3000, 4500, 5500, 10500]],
  CBMT_SRI_CITY: ["Koyambedu CMBT, Chennai", [3000, 4500, 5500, 10500]],
  KILAMBAKKAM_SRI_CITY: ["Kilambakkam Bus Stand", [3500, 5500, 6000, 11500]],
};
const VEHICLES = ["sedan", "suv", "crysta", "tempo"];

describe("Chennai terminal ↔ Sri City fixed fares", () => {
  for (const [id, [terminal, fares]] of Object.entries(MATRIX)) {
    it(`${id}: forward and reverse quotes match the owner matrix`, () => {
      VEHICLES.forEach((v, i) => {
        const fwd = pinnedFareFor(terminal, "Sri City SEZ", v, "outstation-oneway");
        const rev = pinnedFareFor("Sri City SEZ", terminal, v, "outstation-oneway");
        expect(fwd?.routeId).toBe(id);
        expect(fwd?.total).toBe(fares[i]);
        expect(rev?.total).toBe(fares[i]);
        expect(fwd?.allInclusive).toBe(true);
      });
    });
    it(`${id}: all-inclusive, no published distance`, () => {
      expect(ALL_INCLUSIVE_ROUTES.has(id)).toBe(true);
      expect(PUBLISHED_DISTANCES[id]).toBeUndefined();
      expect(inclusionNoteFor(terminal, "Sri City")).toBe(ALL_INCLUSIVE_NOTE);
    });
  }

  it("CMBT spellings all resolve to CBMT_SRI_CITY", () => {
    for (const t of ["CMBT", "CMT Chennai", "Koyambedu"]) {
      expect(pinnedRouteIdFor(t, "Sri City")).toBe("CBMT_SRI_CITY");
    }
  });

  it("generic Chennai ↔ Sri City is pinned at the owner matrix (Option A)", () => {
    expect(pinnedRouteIdFor("Chennai", "Sri City")).toBe("CHENNAI_SRI_CITY");
    expect(pinnedRouteIdFor("T. Nagar, Chennai", "Sri City")).toBe("CHENNAI_SRI_CITY");
    VEHICLES.forEach((v, i) => {
      const q = pinnedFareFor("Anna Nagar, Chennai", "Sri City", v, "outstation-oneway");
      expect(q?.total).toBe([3000, 4500, 5500, 10500][i]);
      expect(q?.allInclusive).toBe(true);
      expect(pinnedFareFor("Sri City", "Anna Nagar, Chennai", v, "outstation-oneway")?.total).toBe([3000, 4500, 5500, 10500][i]);
    });
    expect(pinnedRouteIdFor("Chennai Airport", "Sri City")).toBe("CHENNAI_AIRPORT_SRI_CITY");
    expect(pinnedRouteIdFor("Kilambakkam, Chennai", "Sri City")).toBe("KILAMBAKKAM_SRI_CITY");
  });
});
