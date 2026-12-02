import { describe, it, expect, vi } from "vitest";
vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
import { cardFee, payableWithChannel } from "@/lib/razorpay";

describe("card payment fee", () => {
  it("adds 4% automatically for card payments", () => {
    expect(cardFee(4800)).toBe(192);
    expect(payableWithChannel(4800, "card")).toBe(4992);
  });
  it("adds nothing for UPI / Net Banking", () => {
    expect(payableWithChannel(4800, "upi")).toBe(4800);
  });
});
