import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, cleanup } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Contact from "../Contact";

// Contact persists enquiries through the backend; never hit it from a test.
vi.mock("@/integrations/supabase/client", () => ({
  supabase: {
    from: () => ({ insert: () => ({ select: () => ({ single: async () => ({ data: null, error: null }) }) }) }),
    functions: { invoke: async () => ({ data: null, error: null }) },
  },
}));

/**
 * SeoChat finding `agent_content:content`: /contact skipped straight from the
 * H1 to H3 headings. The three cards in the opening section (Contact
 * Information, Quick Links, Send us a Message) render their titles as H2 so
 * the channel labels inside them (Phone, Email, Head Office Address, Business
 * Hours) nest as H3 instead of sitting directly under the H1.
 */
describe("Contact page heading outline", () => {
  beforeEach(() => cleanup());

  it("has one H1, no heading skip, and nests the channel labels under an H2", () => {
    const { container } = render(
      <MemoryRouter>
        <Contact />
      </MemoryRouter>
    );

    const headings = Array.from(container.querySelectorAll("h1, h2, h3, h4, h5, h6")).map((el) => ({
      level: Number(el.tagName[1]),
      text: el.textContent?.trim() ?? "",
    }));

    // Exactly one H1 for crawlers and screen readers alike.
    expect(headings.filter((h) => h.level === 1)).toHaveLength(1);

    // No heading may appear before the H1, and no level may jump by more than one.
    let previous = 1;
    for (const h of headings) {
      expect(h.level, `heading "${h.text}" is level ${h.level}`).toBeGreaterThan(0);
      expect(h.level - previous, `heading "${h.text}" skips a level`).toBeLessThanOrEqual(1);
      previous = h.level;
    }

    // The opening section's card titles are H2, and the labels the finding
    // named are H3 children of "Contact Information".
    const byText = (t: string) => headings.find((h) => h.text === t);
    expect(byText("Contact Information")?.level).toBe(2);
    expect(byText("Quick Links - Instant Support")?.level).toBe(2);
    expect(byText("Send us a Message")?.level).toBe(2);
    for (const label of ["Phone", "Email", "Head Office Address", "Business Hours"]) {
      expect(byText(label)?.level, `${label} must be an H3 under the Contact Information H2`).toBe(3);
    }
    const contactInfoIdx = headings.findIndex((h) => h.text === "Contact Information");
    const phoneIdx = headings.findIndex((h) => h.text === "Phone");
    expect(phoneIdx).toBeGreaterThan(contactInfoIdx);
  });
});
