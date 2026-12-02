import { supabase } from "@/integrations/supabase/client";
import { trackVerifiedPurchase, trackEvent } from "@/lib/funnelTelemetry";

export type PaymentMode = "full" | "advance";
export type PaymentChannel = "upi" | "card";

/** Card processing fee — mirrors supabase/functions/create-razorpay-order. */
export const CARD_FEE_RATE = 0.04;
export const cardFee = (amount: number) => Math.round(amount * CARD_FEE_RATE);
export const payableWithChannel = (amount: number, channel: PaymentChannel) =>
  channel === "card" ? amount + cardFee(amount) : amount;

export type PaymentState =
  | "PAYMENT_PENDING"
  | "PAYMENT_SUCCESS"
  | "PAYMENT_FAILED"
  | "PAYMENT_CANCELLED";

/** Customer-safe failure info — never raw gateway payloads. */
export interface PaymentFailure {
  reason: string;
  message: string;
}

interface RazorpayInstance {
  open: () => void;
  close?: () => void;
  on?: (event: string, cb: (resp: unknown) => void) => void;
}

interface RazorpayWindow extends Window {
  Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
}

export const PRODUCTION_HOSTS = ["cabschennai.in", "www.cabschennai.in"];

export const isProductionOrigin = (host: string) => PRODUCTION_HOSTS.includes(host);

const SAFE_REASONS: Record<string, string> = {
  payment_risk_check_failed:
    "This payment was blocked by the payment provider's security check.",
  payment_cancelled: "The payment was not completed.",
  payment_timed_out: "The payment timed out.",
  insufficient_funds: "The payment was declined for insufficient funds.",
  payment_declined: "The payment was declined by your bank.",
};

/** Turns a Razorpay payment.failed response into customer-safe info. */
export const toPaymentFailure = (resp: unknown): PaymentFailure => {
  const err = (resp as { error?: { reason?: unknown } } | null)?.error;
  const reason = typeof err?.reason === "string" ? err.reason.slice(0, 60) : "unknown";
  return {
    reason,
    message: SAFE_REASONS[reason] ?? "The payment could not be completed.",
  };
};

export interface CheckoutCallbacks {
  onSuccess: () => void;
  onFailed: (failure: PaymentFailure) => void;
  onCancelled: () => void;
  onPending: () => void;
}

/** A checkout signature alone is not proof that the payment was captured. */
export function isVerifiedCapturedPayment(result: { verified?: boolean; paid?: boolean } | null | undefined) {
  return result?.verified === true && result.paid === true;
}

/**
 * Settles a checkout exactly once. A gateway failure always wins over a later
 * modal dismissal, so a closed-after-failure window is never called "cancelled",
 * and a plain dismissal is never called "failed".
 */
export const createCheckoutOutcome = (cb: CheckoutCallbacks) => {
  let state: PaymentState = "PAYMENT_PENDING";
  let failure: PaymentFailure | null = null;
  let settled = false;
  const settle = (next: PaymentState, fn: () => void) => {
    if (settled) return;
    settled = true;
    state = next;
    fn();
  };
  return {
    get state() {
      return state;
    },
    failed(resp: unknown) {
      if (settled) return;
      failure = toPaymentFailure(resp);
      const f = failure;
      settle("PAYMENT_FAILED", () => cb.onFailed(f));
    },
    dismissed() {
      if (failure) return; // already reported as failed
      settle("PAYMENT_CANCELLED", cb.onCancelled);
    },
    verified() {
      settle("PAYMENT_SUCCESS", cb.onSuccess);
    },
    unverified() {
      settle("PAYMENT_PENDING", cb.onPending);
    },
  };
};

let scriptPromise: Promise<void> | null = null;

/** Loads the Razorpay Checkout script once, on demand (keeps it off the LCP path). */
export const loadRazorpayScript = (): Promise<void> => {
  if (typeof window === "undefined") return Promise.resolve();
  if ((window as RazorpayWindow).Razorpay) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("Could not load the payment window. Check your connection."));
    };
    document.body.appendChild(script);
  });

  return scriptPromise;
};

export interface StartPaymentArgs extends CheckoutCallbacks {
  bookingId: string;
  /** Per-attempt token saved with the booking; proves the caller created it. */
  submissionToken: string;
  customerPhone: string;
  mode: PaymentMode;
  channel: PaymentChannel;
}

/**
 * Creates a Razorpay order on the backend (amount is derived server-side from
 * the booking), opens Checkout, then verifies the signature server-side.
 * Success is reported only after server-side verification.
 */
export const startRazorpayPayment = async ({
  bookingId,
  submissionToken,
  customerPhone,
  mode,
  channel,
  ...callbacks
}: StartPaymentArgs): Promise<void> => {
  const [{ data, error }] = await Promise.all([
    supabase.functions.invoke("create-razorpay-order", {
      body: { bookingId, submissionToken, customerPhone, mode, paymentChannel: channel },
    }),
    loadRazorpayScript(),
  ]);

  if (error || !data?.orderId) {
    throw new Error(data?.error || error?.message || "Could not start payment");
  }

  const Razorpay = (window as RazorpayWindow).Razorpay;
  if (!Razorpay) throw new Error("Payment window unavailable");

  if (
    typeof window !== "undefined" &&
    String(data.keyId || "").startsWith("rzp_live_") &&
    !isProductionOrigin(window.location.hostname)
  ) {
    console.warn(
      "[PAYMENT] Live Razorpay checkout opened from a non-production site. Razorpay may block it; test live payments on https://cabschennai.in or use test keys here.",
    );
  }

  const outcome = createCheckoutOutcome(callbacks);

  const rzp = new Razorpay({
    key: data.keyId,
    amount: data.amount,
    currency: data.currency,
    name: "City Cabs Chennai",
    description:
      mode === "advance"
        ? `Advance for booking ${data.bookingReference}`
        : `Booking ${data.bookingReference}`,
    order_id: data.orderId,
    prefill: {
      name: data.customerName,
      email: data.customerEmail,
      contact: data.customerPhone,
    },
    notes: { booking_reference: data.bookingReference },
    theme: { color: "#4285F4" },
    // Only the method the customer paid the fee for is offered in checkout.
    config: {
      display: {
        blocks: {
          chosen: {
            name: channel === "card" ? "Credit / Debit / International Card" : "UPI / Net Banking",
            instruments: channel === "card" ? [{ method: "card" }] : [{ method: "upi" }, { method: "netbanking" }],
          },
        },
        sequence: ["block.chosen"],
        preferences: { show_default_blocks: false },
      },
    },
    modal: { ondismiss: () => outcome.dismissed() },
    handler: async (response: Record<string, string>) => {
      const { data: verified, error: verifyError } = await supabase.functions.invoke(
        "verify-razorpay-payment",
        { body: response },
      );
      if (verifyError || !isVerifiedCapturedPayment(verified)) {
        outcome.unverified();
        return;
      }
      // Purchase analytics fires only after server-side signature verification.
      trackVerifiedPurchase({
        bookingReference: data.bookingReference,
        amount: Number(data.amount) / 100,
        currency: data.currency,
        mode,
      });
      outcome.verified();
    },
  });

  rzp.on?.("payment.failed", (resp) => {
    const failure = toPaymentFailure(resp);
    trackEvent("funnel_payment_failed", { reason: failure.reason, mode });
    outcome.failed(resp);
    try {
      rzp.close?.();
    } catch {
      /* modal already closed */
    }
  });

  rzp.open();
};

/** Advance amount shown in the UI — mirrors the server-side rule. */
export const advanceAmount = (total: number) =>
  Math.min(total, Math.max(500, Math.round((total * 0.2) / 10) * 10));
