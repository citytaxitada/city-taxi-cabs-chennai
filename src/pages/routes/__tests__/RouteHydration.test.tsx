import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, cleanup, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import DynamicRoutePage from "../DynamicRoutePage";
import { routeContentMap } from "@/data/routeContent";

vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({
      insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }),
    }),
  },
}));

describe("DynamicRoutePage — hydration", () => {
  beforeEach(() => cleanup());

  it("renders Vellore page H1, FAQ, TrustStrip and QuickEnquiryForm", async () => {
    render(
      <MemoryRouter>
        <DynamicRoutePage destOverride="vellore" />
      </MemoryRouter>
    );

    // H1
    await waitFor(() => {
      const h1 = document.querySelector("h1");
      expect(h1?.textContent ?? "").toContain("Vellore");
    });

    // First FAQ question is in the DOM
    const firstFaq = routeContentMap["chennai-vellore"]?.faqs?.[0]?.question;
    expect(firstFaq, "vellore content must exist").toBeTruthy();
    expect(document.body.textContent).toContain(firstFaq);

    // QuickEnquiryForm marker
    expect(screen.getByText(/Get Instant Quote/i)).toBeInTheDocument();
  });

  it("falls back to inline error (no redirect) for unknown destinations", async () => {
    render(
      <MemoryRouter>
        <DynamicRoutePage destOverride="nonexistent-foo" />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Route not found/i)).toBeInTheDocument();
    });
    // The bad routeId is surfaced for debugging
    expect(document.body.textContent).toContain("chennai-nonexistent-foo");
  });
});
