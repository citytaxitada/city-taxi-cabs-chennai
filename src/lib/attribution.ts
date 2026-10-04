// First-touch attribution + global click-to-call / WhatsApp tracking.
// Zero render cost: reads URL once, stores in sessionStorage, and installs a
// single delegated click listener. Never alters link behaviour.
import { trackEvent, trackFunnelOnce } from "./funnelTelemetry";

export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  gclid?: string;
  fbclid?: string;
  referrer_url?: string;
  landing_page?: string;
}

export type ContactMethod =
  | "web_booking"
  | "callback"
  | "quick_enquiry"
  | "contact_form"
  | "web_enquiry"
  | "quick_callback"
  | "quote_request"
  | "whatsapp_click"
  | "phone_click";

const KEY = "cc_attribution_v1";
const PARAMS = ["utm_source", "utm_medium", "utm_campaign", "gclid", "fbclid"] as const;
let memory: Attribution | null = null;

const clip = (v: string | null | undefined) => (v ? v.slice(0, 500) : undefined);

export function captureAttribution(): Attribution {
  try {
    const existing = sessionStorage.getItem(KEY);
    if (existing) {
      memory = JSON.parse(existing);
      return memory!;
    }
  } catch {
    if (memory) return memory;
  }
  const attr: Attribution = {};
  try {
    const sp = new URLSearchParams(window.location.search);
    for (const p of PARAMS) {
      const v = clip(sp.get(p));
      if (v) attr[p] = v;
    }
    const ref = document.referrer;
    if (ref) {
      try {
        if (new URL(ref).host !== window.location.host) attr.referrer_url = clip(ref);
      } catch {
        /* ignore */
      }
    }
    attr.landing_page = clip(window.location.pathname);
  } catch {
    /* ignore */
  }
  memory = attr;
  try {
    sessionStorage.setItem(KEY, JSON.stringify(attr));
  } catch {
    /* storage blocked — memory fallback */
  }
  return attr;
}

export function getAttribution(): Attribution {
  if (memory) return memory;
  return captureAttribution();
}

/** Attribution payload for a lead/booking submission. */
export function attributionPayload(contact_method: ContactMethod) {
  return { ...getAttribution(), contact_method };
}

export function getRouteContext(): string {
  try {
    return window.location.pathname.replace(/\/+$/, "") || "/";
  } catch {
    return "";
  }
}

export function classifyContactHref(href: string): "tel" | "whatsapp" | null {
  const h = href.trim().toLowerCase();
  if (h.startsWith("tel:")) return "tel";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//.test(h) || h.startsWith("whatsapp:")) return "whatsapp";
  return null;
}

let installed = false;
export function installContactTracking(): void {
  if (installed || typeof document === "undefined") return;
  installed = true;
  document.addEventListener(
    "click",
    (e) => {
      try {
        const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
        if (!a) return;
        const kind = classifyContactHref(a.getAttribute("href") || "");
        if (!kind) return;
        trackEvent(kind === "tel" ? "click_to_call" : "whatsapp_chat_initiated", {
          page_location: window.location.href.split("?")[0],
          route_context: getRouteContext(),
        });
        const page = window.location.pathname;
        trackFunnelOnce(kind === "tel" ? "phone_click" : "whatsapp_click", page, { page });
      } catch {
        /* never interfere with the click */
      }
    },
    { capture: true, passive: true }
  );
}
