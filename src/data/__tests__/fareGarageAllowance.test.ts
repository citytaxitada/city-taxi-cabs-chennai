import { describe, expect, it } from "vitest";
import { fareDestinations } from "../fareDestinations";

describe("fare pages use one total round-trip garage allowance", () => {
  it.each([['suv', 6220], ['crysta', 6990], ['tempo', 8750]] as const)(
    "Vellore %s includes 10 km once", (vehicle, total) => {
      const vellore = Object.values(fareDestinations).find(d => d.destination === 'Vellore')!;
      expect(vellore.fares[vehicle].roundTrip).toBe(total);
    },
  );
});