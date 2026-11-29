import { describe, it, expect, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));

import { createCheckoutOutcome, toPaymentFailure, isVerifiedCapturedPayment } from "@/lib/razorpay";
import { paymentIssueFor } from "@/components/booking/BookingForm";

const callbacks = () => ({
  onSuccess: vi.fn(),
  onFailed: vi.fn(),
  onCancelled: vi.fn(),
  onPending: vi.fn(),
});

const riskFail = {
  error: {
    reason: "payment_risk_check_failed",
    description: "Payment blocked as website does not match registered website(s)",
    step: "payment_initiation",
  },
};

describe("payment states", () => {
  it("a verified signature without a captured payment never reports payment success", () => {
    expect(isVerifiedCapturedPayment({ verified: true, paid: false })).toBe(false);
    expect(isVerifiedCapturedPayment({ verified: true })).toBe(false);
    expect(isVerifiedCapturedPayment({ verified: true, paid: true })).toBe(true);
    expect(isVerifiedCapturedPayment({ verified: false, paid: true })).toBe(false);
  });
  it("payment.failed → PAYMENT_FAILED, even when the window is closed afterwards", () => {
    const cb = callbacks();
    const o = createCheckoutOutcome(cb);
    o.failed(riskFail);
    o.dismissed();
    expect(o.state).toBe("PAYMENT_FAILED");
    expect(cb.onFailed).toHaveBeenCalledTimes(1);
    expect(cb.onCancelled).not.toHaveBeenCalled();
    expect(cb.onSuccess).not.toHaveBeenCalled();
  });

  it("plain modal dismiss → PAYMENT_CANCELLED, never called failed", () => {
    const cb = callbacks();
    const o = createCheckoutOutcome(cb);
    o.dismissed();
    expect(o.state).toBe("PAYMENT_CANCELLED");
    expect(cb.onFailed).not.toHaveBeenCalled();
    const issue = paymentIssueFor("PAYMENT_CANCELLED", "CC1");
    expect(`${issue.title} ${issue.message}`.toLowerCase()).not.toContain("failed");
    expect(`${issue.title} ${issue.message}`.toLowerCase()).not.toContain("could not be completed");
  });

  it("success only after server verification; unverified stays pending, not failed", () => {
    const cb = callbacks();
    const o = createCheckoutOutcome(cb);
    o.unverified();
    expect(o.state).toBe("PAYMENT_PENDING");
    expect(cb.onSuccess).not.toHaveBeenCalled();
    expect(cb.onFailed).not.toHaveBeenCalled();
    const cb2 = callbacks();
    const o2 = createCheckoutOutcome(cb2);
    o2.verified();
    expect(o2.state).toBe("PAYMENT_SUCCESS");
    expect(cb2.onSuccess).toHaveBeenCalledTimes(1);
  });

  it("failure message keeps the booking reference and safe wording only", () => {
    const issue = paymentIssueFor("PAYMENT_FAILED", "CC2610088311", toPaymentFailure(riskFail));
    expect(issue.reference).toBe("CC2610088311");
    expect(issue.title).toBe("Online payment could not be completed");
    expect(issue.message).toContain("Your booking has been saved. You can retry payment or choose Pay to Driver.");
    expect(issue.message).not.toContain("registered website");
  });
});
