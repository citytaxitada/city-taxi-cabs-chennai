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

      const expectedTitle = `Chennai to ${route.to} Taxi ₹${fmt(route.sedanFare.min)} | One Way 40% Off`;

      await waitFor(() => {
        expect(document.title).toBe(expectedTitle);
      });

      // Description meta — react-helmet writes async
      await waitFor(() => {
        const desc = document.head.querySelector('meta[name="description"]');
        expect(desc?.getAttribute("content") ?? "").toContain(
          `Chennai to ${route.to} drop taxi from ₹${fmt(route.sedanFare.min)}`
        );
      });

      // H1 contains destination
      const h1 = document.querySelector("h1");
      expect(h1?.textContent ?? "").toContain(route.to);
    }
  );
});
