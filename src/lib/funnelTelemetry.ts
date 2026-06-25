// Lightweight booking funnel telemetry.
// Fires events to GA4 (dataLayer) when available and mirrors to console
// in dev so we can debug abandonment without a paid analytics tool.

export type FunnelEvent =
  | "search_clicked"
  | "search_blocked"
  | "quote_shown"
  | "vehicle_selected"
  | "booking_form_opened"
  | "booking_submitted"
  | "booking_succeeded"
  | "booking_failed"
  | "quick_callback_submitted";

type Payload = Record<string, string | number | boolean | undefined>;

export function trackFunnel(event: FunnelEvent, payload: Payload = {}): void {
  try {
    const data = { event: `funnel_${event}`, ...payload };
    // GA4 via gtag
    const w = window as unknown as {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push(data);
    }
    if (typeof w.gtag === "function") {
      w.gtag("event", `funnel_${event}`, payload);
    }
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[funnel]", event, payload);
    }
  } catch {
    // never throw from telemetry
  }
}
