import { describe, it, expect } from "vitest";
import { REVERSE_PAGE_BY_FORWARD } from "@/data/reverseRouteLinks";
import { reverseRouteMap } from "@/data/reverseRouteContent";

describe("reverse route links", () => {
  it("matches every reverse page's forwardSlug exactly", () => {
    const expected = Object.fromEntries(
      Object.values(reverseRouteMap).map((r) => [r.forwardSlug, r.slug]),
    );
    expect(REVERSE_PAGE_BY_FORWARD).toEqual(expected);
  });
});
