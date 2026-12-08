import { describe, expect, it } from "vitest";
import { canonicalizeId, serializeGraph, SCHEMA_ORIGIN } from "../schemaSerializer";

describe("canonical taxi business identity", () => {
  it("resolves the legacy taxi service reference to the complete business", () => {
    expect(canonicalizeId(`${SCHEMA_ORIGIN}/#taxiservice`)).toBe(`${SCHEMA_ORIGIN}/#localbusiness`);
    const action = JSON.parse(serializeGraph({
      "@type": "ReserveAction",
      result: { "@type": "TaxiReservation", reservationFor: { "@id": `${SCHEMA_ORIGIN}/#taxiservice` } },
    }));
    expect(action.result.reservationFor["@id"]).toBe(`${SCHEMA_ORIGIN}/#localbusiness`);
  });

  it("preserves distinct branch and external service identities", () => {
    expect(canonicalizeId(`${SCHEMA_ORIGIN}/#localbusiness-sricity`)).toBe(`${SCHEMA_ORIGIN}/#localbusiness-sricity`);
    expect(canonicalizeId("https://example.com/#taxiservice")).toBe("https://example.com/#taxiservice");
  });
});