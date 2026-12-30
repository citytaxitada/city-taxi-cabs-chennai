import { describe, it, expect } from "vitest";
import { isAllInclusiveTrip as app } from "@/data/inclusionCopy";
import { isAllInclusiveTrip as edge } from "../../../supabase/functions/_shared/inclusion";

const trips: Array<[string, string]> = [
  ["Chennai Airport", "Pondicherry"], ["Chennai", "Sri City"], ["Chennai", "Tada"],
  ["Chennai", "Bengaluru"], ["Sullurupeta", "Chennai Central"], ["Chennai", "Vellore"],
  ["Anna Nagar, Chennai", "Madurai"],
];

describe("email all-inclusive wording matches booking wording", () => {
  it.each(trips)("%s → %s", (a, b) => expect(edge(a, b)).toBe(app(a, b)));
  it("per-km trips keep the extra-charges note", () => expect(edge("Chennai", "Vellore")).toBe(false));
});

 it.each([["Chennai Airport", "Pondicherry"], ["Pondicherry", "Chennai"]])("Tempo all-inclusive policy agrees for %s → %s", (a, b) => {
   expect(app(a, b, "outstation_oneway", "maxi_cab")).toBe(true);
   expect(edge(a, b, "outstation_oneway", "maxi_cab")).toBe(true);
   expect(app(a, b, "outstation_roundtrip", "tempo")).toBe(true);
   expect(edge(a, b, "outstation_roundtrip", "tempo")).toBe(true);
   expect(app(a, b, "halfday", "tempo")).toBe(false);
   expect(edge(a, b, "halfday", "tempo")).toBe(false);
 });
