// Runtime guard: detects when the canonical that arrived in the prerendered
// HTML disagrees with the canonical Helmet ends up rendering, OR when the
// active canonical does not match the current URL. Logs to console and POSTs
// a beacon to the log-seo-mismatch edge function so admins can review trends.
//
// Disabled on localhost and Lovable preview hosts to avoid noise.

const SITE = "https://cabschennai.in";

declare global {
  interface Window {
    __INITIAL_CANONICAL__?: string | null;
  }
}

function shouldRun(): boolean {
  if (typeof window === "undefined") return false;
  const h = window.location.hostname;
  if (h === "localhost" || h === "127.0.0.1") return false;
  if (h.endsWith(".lovable.app") || h.endsWith(".lovableproject.com")) return false;
  return true;
}

function sessionKey(path: string) {
  return `seo:canon-mismatch:${path}`;
}

function readActiveCanonical(): string | null {
  const links = document.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
  // Helmet usually leaves a single canonical; if multiple exist, take the last
  // (Helmet appends after server-rendered ones).
  if (links.length === 0) return null;
  return links[links.length - 1].href || null;
}

// Known URL aliases that resolve to a different canonical path on purpose.
// Example: /sullurpet is a misspelling alias served by /sullurupeta — the
// canonical is correctly /sullurupeta and we don't want false-positive
// mismatch beacons from the alias URL.
const CANONICAL_ALIASES: Record<string, string> = {
  "/sullurpet": "/sullurupeta",
};

function expectedCanonical(): string {
  const raw = window.location.pathname.replace(/\/+$/, "") || "/";
  const path = CANONICAL_ALIASES[raw] ?? raw;
  return SITE + path;
}

async function report(payload: {
  url: string;
  expected: string;
  actual: string | null;
  initial: string | null;
}) {
  try {
    const projectId = (import.meta as { env?: Record<string, string> }).env?.VITE_SUPABASE_PROJECT_ID;
    if (!projectId) return;
    const endpoint = `https://${projectId}.supabase.co/functions/v1/log-seo-mismatch`;
    // Prefer sendBeacon (fire-and-forget, survives page unload). Fall back to fetch.
    const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
    if (navigator.sendBeacon && navigator.sendBeacon(endpoint, blob)) return;
    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    });
  } catch {
    // never throw from the guard
  }
}

let scheduled = false;

export function checkCanonical() {
  if (!shouldRun()) return;
  if (scheduled) return;
  scheduled = true;

  const run = (attemptsLeft = 6) => {
    try {
      const path = window.location.pathname;
      const sk = sessionKey(path);
      if (sessionStorage.getItem(sk)) return;

      // Skip noindex pages — they intentionally have no canonical, so a
      // null reading is correct, not a mismatch (e.g. /tamil-nadu/karur).
      const robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
      if (robots && /noindex/i.test(robots.content)) return;

      const initial = window.__INITIAL_CANONICAL__ ?? null;
      const actual = readActiveCanonical();
      const expected = expectedCanonical();

      // Helmet may not have written the canonical yet — retry a few times
      // before reporting a false positive.
      if (!actual && attemptsLeft > 0) {
        setTimeout(() => run(attemptsLeft - 1), 250);
        return;
      }

      const norm = (s: string | null) => (s ?? "").replace(/\/$/, "");
      const mismatch =
        !actual ||
        norm(actual) !== norm(expected) ||
        (initial && norm(initial) !== norm(expected));

      if (mismatch) {
        // eslint-disable-next-line no-console
        console.error("[SEO] canonical mismatch", { expected, actual, initial, path });
        sessionStorage.setItem(sk, "1");
        report({
          url: window.location.href,
          expected,
          actual,
          initial,
        });
      }
    } catch {
      // swallow
    } finally {
      scheduled = false;
    }
  };

  // Wait for Helmet to finish writing tags after navigation/hydration.
  if ("requestIdleCallback" in window) {
    (window as unknown as {
      requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => number;
    }).requestIdleCallback(() => run(), { timeout: 2500 });
  } else {
    setTimeout(() => run(), 1500);
  }
}

// Snapshot the canonical that was in the initial HTML BEFORE Helmet runs.
// Call this as early as possible (from main.tsx).
export function snapshotInitialCanonical() {
  if (typeof window === "undefined") return;
  if (window.__INITIAL_CANONICAL__ !== undefined) return;
  const link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  window.__INITIAL_CANONICAL__ = link?.href ?? null;
}
