import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import DynamicRoutePage from "../DynamicRoutePage";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
    }),
  },
}));

const resetHead = () => {
  document.title = "";
  document.head
    .querySelectorAll(
      'meta[name="description"], meta[name="keywords"], meta[name="robots"], meta[property^="og:"], meta[name^="twitter:"], link[rel="canonical"]'
    )
    .forEach((el) => el.remove());
};

describe("DynamicRoutePage — RouteNotFound fallback", () => {
  beforeEach(() => {
    cleanup();
    resetHead();
  });

  it("renders missing routeId, reason, browse link and noindex meta for unknown destination", async () => {
    render(
      <MemoryRouter>
        <DynamicRoutePage destOverride="nonexistent-zzz" />
      </MemoryRouter>
    );

    expect(screen.getByText("Route not found")).toBeInTheDocument();

    // routeId line
    expect(
      screen.getByText((_, node) =>
        !!node && node.textContent === "routeId: chennai-nonexistent-zzz"
      )
    ).toBeInTheDocument();

    // reason line — both maps missing
    expect(
      screen.getByText((_, node) =>
        !!node &&
        node.textContent === "reason: missing from both allRoutes and routeContentMap"
      )
    ).toBeInTheDocument();

    // CTA link
    const link = screen.getByRole("link", { name: /browse all routes/i });
    expect(link).toHaveAttribute("href", "/routes");

    // SEOHead noindex
    await waitFor(() => {
      const robots = document.head.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute("content")).toBe("noindex,follow");
    });
  });

  it("renders (none) routeId branch when no destOverride and no :dest param", async () => {
    render(
      <MemoryRouter initialEntries={["/no-dest"]}>
        <Routes>
          <Route path="/no-dest" element={<DynamicRoutePage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByText("Route not found")).toBeInTheDocument();
    expect(
      screen.getByText((_, node) =>
        !!node && node.textContent === "routeId: (none)"
      )
    ).toBeInTheDocument();

    await waitFor(() => {
      const robots = document.head.querySelector('meta[name="robots"]');
      expect(robots?.getAttribute("content")).toBe("noindex,follow");
    });
  });
});
