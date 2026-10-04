import { supabase } from "@/integrations/supabase/client";
import { trackVerifiedPurchase } from "@/lib/funnelTelemetry";

export type PaymentMode = "full" | "advance";

interface RazorpayWindow extends Window {
  Razorpay?: new (options: Record<string, unknown>) => { open: () => void };
}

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

export interface StartPaymentArgs {
  bookingId: string;
  customerPhone: string;
  mode: PaymentMode;
  onSuccess: () => void;
  onDismiss?: () => void;
}

/**
 * Creates a Razorpay order on the backend (amount is derived server-side from
 * the booking), opens Checkout, then verifies the signature server-side.
 */
export const startRazorpayPayment = async ({
  bookingId,
  customerPhone,
  mode,
  onSuccess,
  onDismiss,
}: StartPaymentArgs): Promise<void> => {
  const [{ data, error }] = await Promise.all([
    supabase.functions.invoke("create-razorpay-order", {
      body: { bookingId, customerPhone, mode },
    }),
    loadRazorpayScript(),
  ]);

  if (error || !data?.orderId) {
    throw new Error(data?.error || error?.message || "Could not start payment");
  }

  const Razorpay = (window as RazorpayWindow).Razorpay;
  if (!Razorpay) throw new Error("Payment window unavailable");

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
    modal: { ondismiss: () => onDismiss?.() },
    handler: async (response: Record<string, string>) => {
      const { data: verified, error: verifyError } = await supabase.functions.invoke(
        "verify-razorpay-payment",
        { body: response },
      );
      if (verifyError || !verified?.verified) {
        throw new Error("Payment could not be verified. Our team will confirm shortly.");
      }
      // Purchase analytics fires only after server-side signature verification.
      trackVerifiedPurchase({
        bookingReference: data.bookingReference,
        amount: Number(data.amount) / 100,
        currency: data.currency,
        mode,
      });
      onSuccess();
    },
  });

  rzp.open();
};

/** Advance amount shown in the UI — mirrors the server-side rule. */
export const advanceAmount = (total: number) =>
  Math.min(total, Math.max(500, Math.round((total * 0.2) / 10) * 10));
