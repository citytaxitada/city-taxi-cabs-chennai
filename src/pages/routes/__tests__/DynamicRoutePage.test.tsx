import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import DynamicRoutePage from "../DynamicRoutePage";
import { allRoutes } from "@/data/allRoutes";
import { routeContentMap } from "@/data/routeContent";

// Avoid hitting Supabase during render
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
    }),
  },
}));

const BESPOKE = new Set(["chennai-pondicherry", "chennai-tirupati", "chennai-bangalore"]);
const dynamicRoutes = allRoutes.filter((r) => !BESPOKE.has(r.id) && routeContentMap[r.id]);

const fmt = (n: number) => n.toLocaleString("en-IN");

describe("DynamicRoutePage — meta + H1 for every dynamic route", () => {
  beforeEach(() => {
    cleanup();
    document.title = "";
  });

  it.each(dynamicRoutes.map((r) => [r.id, r]))(
    "%s renders correct title, meta description and H1",
    async (_id, route) => {
      const dest = route.id.replace(/^chennai-/, "");
      render(
        <MemoryRouter>
          <DynamicRoutePage destOverride={dest} />
        </MemoryRouter>
      );

      // Approved route title formula: `Chennai to X Taxi ₹{fare} | 24/7 One Way Cab`
      // with progressive fallback so the title stays within 60 chars.
      const candidates = [
        `Chennai to ${route.to} Taxi ₹${fmt(route.sedanFare.min)} | 24/7 One Way Cab`,
        `Chennai to ${route.to} Taxi ₹${fmt(route.sedanFare.min)} | One Way Cab`,
        `Chennai to ${route.to} Taxi ₹${fmt(route.sedanFare.min)} | One Way`,
        `Chennai to ${route.to} Taxi from ₹${fmt(route.sedanFare.min)}`,
      ];
      const r = route as typeof route & { metaTitle?: string; metaDescription?: string };
      const expectedTitle =
        r.metaTitle ??
        (
          candidates.find((t) => t.length <= 60) ?? candidates[candidates.length - 1]
        ).slice(0, 60);

      await waitFor(() => {
        expect(document.title).toBe(expectedTitle);
      });

      // Description meta — react-helmet writes async
      await waitFor(() => {
        const desc = document.head.querySelector('meta[name="description"]');
        const content = desc?.getAttribute("content") ?? "";
        if (r.metaDescription) {
          expect(content).toBe(r.metaDescription);
        } else {
          expect(content).toContain(
            `Chennai to ${route.to} cab ₹${fmt(route.sedanFare.min)}`
          );
        }
      });

      // H1 contains destination
      const h1 = document.querySelector("h1");
      expect(h1?.textContent ?? "").toContain(route.to);
    }
  );
});
