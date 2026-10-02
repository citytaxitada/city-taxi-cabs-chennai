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

function ready(): Gtag | undefined {
  const g = win()?.gtag;
  return typeof g === "function" ? g : undefined;
}

export function flushAnalyticsQueue(): void {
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

/** Delegated tel: / WhatsApp click tracking (phone_click, whatsapp_click). Idempotent. */
export function installContactClickTracking(): void {
  const w = win() as (W & { __ccContactClicks?: boolean }) | undefined;
  if (!w || w.__ccContactClicks || typeof document === "undefined") return;
  w.__ccContactClicks = true;
  document.addEventListener(
    "click",
    (e) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const href = a.getAttribute("href") || "";
      const page = window.location.pathname;
      if (href.startsWith("tel:")) trackFunnelOnce("phone_click", href + page, { page });
      else if (/wa\.me|whatsapp\.com/i.test(href)) trackFunnelOnce("whatsapp_click", page, { page });
    },
    { capture: true, passive: true },
  );
}
