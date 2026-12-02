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
