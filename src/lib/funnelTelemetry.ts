// Lightweight booking funnel telemetry.
// Sends events to GA4 when gtag is ready. GA4 is deliberately deferred (see
// index.html), so events fired earlier are buffered in memory and flushed in
// order once the loader calls window.__ccFlushAnalytics (or on next event).

export type FunnelEvent =
  | "search_clicked"
  | "search_blocked"
  | "quote_shown"
  | "vehicle_selected"
  | "booking_form_opened"
  | "booking_submitted"
  | "booking_succeeded"
  | "booking_failed"
  | "quick_callback_submitted"
  | "lead_submitted"
  | "booking_start"
  | "phone_click"
  | "whatsapp_click";

type Payload = Record<string, string | number | boolean | undefined>;
type Gtag = (...args: unknown[]) => void;
type W = { gtag?: Gtag; __ccFlushAnalytics?: () => void };

export const MAX_QUEUE = 50;
const queue: Array<[string, Payload]> = [];

const win = (): W | undefined =>
  typeof window === "undefined" ? undefined : (window as unknown as W);

/** True when the visitor chose Deny in the cookie banner. */
export function analyticsDenied(): boolean {
  try {
    return typeof localStorage !== "undefined" && localStorage.getItem("cookieConsent") === "denied";
  } catch {
    return false;
  }
}

/** Drop buffered events and tell GA4 (if already loaded) to stop collecting. */
export function applyAnalyticsDenial(): void {
  queue.length = 0;
  try {
    const w = win() as (W & Record<string, unknown>) | undefined;
    if (!w) return;
    w["ga-disable-G-7RMK0VW792"] = true;
    const g = ready();
    if (g) g("consent", "update", { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  } catch {
    /* ignore */
  }
}

function ready(): Gtag | undefined {
  const g = win()?.gtag;
  return typeof g === "function" ? g : undefined;
}

export function flushAnalyticsQueue(): void {
  if (analyticsDenied()) {
    queue.length = 0;
    return;
  }
  const g = ready();
  if (!g) return;
  while (queue.length) {
    const [name, payload] = queue.shift()!;
    try {
      g("event", name, payload);
    } catch {
      /* ignore */
    }
  }
}

export function getQueuedEventCount(): number {
  return queue.length;
}

export function trackEvent(name: string, payload: Payload = {}): void {
  try {
    if (analyticsDenied()) return;
    const w = win();
    if (w && !w.__ccFlushAnalytics) w.__ccFlushAnalytics = flushAnalyticsQueue;
    const g = ready();
    if (g) {
      flushAnalyticsQueue();
      g("event", name, payload);
    } else {
      if (queue.length >= MAX_QUEUE) queue.shift();
      queue.push([name, payload]);
    }
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.info("[analytics]", name, payload);
    }
  } catch {
    // never throw from telemetry
  }
}

const purchasedRefs = new Set<string>();
/**
 * GA4 `purchase` — call ONLY after the server has verified the Razorpay
 * signature. Booking submission is never a purchase. Deduplicated per booking.
 */
export function trackVerifiedPurchase(p: { bookingReference: string; amount: number; currency?: string; mode?: string }): boolean {
  if (!p.bookingReference || !(p.amount > 0) || purchasedRefs.has(p.bookingReference)) return false;
  purchasedRefs.add(p.bookingReference);
  trackEvent("purchase", {
    transaction_id: p.bookingReference,
    value: p.amount,
    currency: p.currency || "INR",
    payment_mode: p.mode,
  });
  return true;
}

export function trackFunnel(event: FunnelEvent, payload: Payload = {}): void {
  trackEvent(`funnel_${event}`, payload);
}

const lastFired = new Map<string, number>();
/** Fire at most once per key within windowMs — prevents double counting repeated clicks / re-renders. */
export function trackFunnelOnce(event: FunnelEvent, key: string, payload: Payload = {}, windowMs = 5000): boolean {
  const k = `${event}|${key}`;
  const now = Date.now();
  const prev = lastFired.get(k);
  if (prev !== undefined && now - prev < windowMs) return false;
  lastFired.set(k, now);
  trackFunnel(event, payload);
  return true;
}
