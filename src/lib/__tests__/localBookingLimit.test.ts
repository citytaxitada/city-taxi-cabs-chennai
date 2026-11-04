import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { LOCAL_BOOKING_LIMIT_NOTICE, LOCAL_PACKAGES, LOCAL_PACKAGE_STEP } from "@/lib/pricing";

const read = (p: string) => readFileSync(p, "utf8");

describe("local booking 12 hr / 120 km limit", () => {
  it("uses the approved notice wording", () => {
    expect(LOCAL_BOOKING_LIMIT_NOTICE).toBe("Bookings include up to 12 hours and 120 km. If either limit is exceeded, additional usage will be calculated separately according to the applicable tariff and confirmed by our operations team.");
  });
  it("booking form tops out at 12 hr / 120 km", () => {
    const keys = Object.keys(LOCAL_PACKAGES);
    expect(keys).toContain("12hr-120km");
    expect(keys.some((k) => /^1[3-9]hr|^[2-9]\dhr/.test(k))).toBe(false);
    expect(read("src/components/HeroBookingPanel.tsx")).not.toMatch(/value: "1[3-9]hr/);
  });
  it("shows the notice in booking form and quotation summary", () => {
    expect(read("src/components/HeroBookingPanel.tsx")).toContain("{LOCAL_BOOKING_LIMIT_NOTICE}");
    expect(read("src/components/booking/QuotationModal.tsx")).toContain("{LOCAL_BOOKING_LIMIT_NOTICE}");
  });
  it("keeps ₹250 sedan / ₹350 SUV slabs", () => {
    expect(LOCAL_PACKAGE_STEP).toEqual({ sedan: 250, suv: 350 });
  });
  it("chatbot, voice and WhatsApp say excess is handled manually by operations", () => {
    for (const p of ["supabase/functions/chatbot/index.ts", "src/components/VoiceAssistant.tsx", "supabase/functions/_shared/canonicalRates.ts"]) {
      expect(read(p)).toMatch(/manually by (the|our) operations team/);
    }
  });
});

describe("approved excess-usage wording", () => {
  it("chatbot, voice and WhatsApp use package-level wording, no separate surcharges", () => {
    for (const p of ["supabase/functions/chatbot/index.ts", "src/components/VoiceAssistant.tsx", "supabase/functions/_shared/canonicalRates.ts"]) {
      const s = read(p);
      expect(s).toContain("moves the booking to the next applicable package level");
      expect(s).toContain("only one increment applies");
      expect(s).not.toMatch(/extra slab|additional slab of 1 hour plus 10 km/);
    }
  });
});
