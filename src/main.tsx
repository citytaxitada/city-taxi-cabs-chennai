import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
// NOTE: `virtual:pwa-register` is dynamically imported inside bootServiceWorker
// to remove workbox-window from the critical request chain (PSI flagged a
// 2,639 ms LCP penalty from the static import).
import { snapshotInitialCanonical } from "./lib/canonicalGuard";

// Snapshot prerendered canonical immediately, before React/Helmet hydrate.
snapshotInitialCanonical();

// First-touch attribution + delegated call/WhatsApp click tracking (no render cost).
import("./lib/attribution").then((m) => {
  m.captureAttribution();
  m.installContactTracking();
}).catch(() => {});

// ---------------------------------------------------------------------------
// One-shot service-worker self-heal.
// After a string of rapid republishes (May 2026), some returning visitors
// were stuck on a stale SW cache that served a broken shell or offline page,
// while the origin was healthy (curl/Lighthouse both returned 200). Bumping
// this key forces every browser to unregister all SWs and clear all caches
// EXACTLY ONCE on next load, then re-register a fresh SW.
// To trigger another self-heal in the future, bump the version string.
// ---------------------------------------------------------------------------
const SW_HEAL_KEY = 'cc:sw-heal:v2026-05-19';
async function selfHealServiceWorker() {
  try {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem(SW_HEAL_KEY) === '1') return;
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister().catch(() => false)));
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k).catch(() => false)));
    }
    localStorage.setItem(SW_HEAL_KEY, '1');
    console.log('[SW] One-shot self-heal complete');
  } catch (e) {
    // Never block app startup on self-heal failures.
    console.warn('[SW] Self-heal skipped:', e);
  }
}

// Render the app FIRST so LCP/TBT are not blocked by SW boot.
createRoot(document.getElementById("root")!).render(<App />);

// Defer service-worker self-heal + registration until the browser is idle,
// AFTER first paint / hydration. This removes workbox-window from the
// critical request chain (Lighthouse flagged it as +1.5s LCP delay).
const bootServiceWorker = () => {
  selfHealServiceWorker().finally(async () => {
    try {
      const { registerSW } = await import('virtual:pwa-register');
      registerSW({
        onNeedRefresh() {
          console.log('[SW] New content available, refresh to update');
        },
        onOfflineReady() {
          console.log('[SW] App ready to work offline');
        },
        onRegisteredSW(swUrl, r) {
          console.log('[SW] Service Worker registered:', swUrl);
          if (r) {
            setInterval(() => {
              r.update();
            }, 60 * 60 * 1000);
          }
        },
        onRegisterError(error) {
          console.error('[SW] Service Worker registration error:', error);
        },
      });
    } catch (e) {
      console.warn('[SW] Dynamic registerSW import failed:', e);
    }
  });
};

if (typeof window !== 'undefined') {
  const schedule = () => {
    if ('requestIdleCallback' in window) {
      (window as any).requestIdleCallback(bootServiceWorker, { timeout: 4000 });
    } else {
      setTimeout(bootServiceWorker, 2500);
    }
  };
  if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule, { once: true });
  }
}


// Prerender bootstrap cleanup ------------------------------------------
// Both the root dist/index.html injector AND every nested prerendered
// dist/<path>/index.html stamp SEO tags with data-prerender="1". After
// react-helmet commits per-route tags, we strip the prerender duplicates
// so there's exactly ONE <title>/canonical/description/og:*/twitter:*
// per page (fixes Bing "multiple meta descriptions" + Google duplicate-
// canonical errors). Cleanup runs (1) after first paint, and (2) after
// every SPA navigation so nested-prerender tags don't survive route
// changes.
function cleanupPrerenderTags() {
  try {
    document.querySelectorAll('[data-prerender="1"]').forEach((el) => {
      // NEVER remove <title>. react-helmet mutates the existing title node in
      // place instead of replacing it (as it does for meta/link), so the
      // prerender attribute can survive onto the live Helmet-owned title.
      // Removing it left the document with no <title> at all (PSI Aug 2026).
      if (el.tagName === 'TITLE') {
        el.removeAttribute('data-prerender');
        return;
      }
      el.remove();
    });
  } catch { /* noop */ }
}


function scheduleCleanup() {
  // Skip entirely when there's nothing to clean — avoids a forced reflow
  // on every SPA navigation (PSI "Forced reflow" insight).
  if (typeof document === 'undefined') return;
  if (!document.querySelector('[data-prerender="1"]')) return;
  // Defer to idle so the DOM removal does not contend with hydration.
  const run = () => requestAnimationFrame(cleanupPrerenderTags);
  if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
    (window as any).requestIdleCallback(run, { timeout: 800 });
  } else {
    setTimeout(run, 250);
  }
}


scheduleCleanup();

// Perf Recovery Plan v2 · step 6: only install the pushState/replaceState
// wrappers if the initial page actually had prerender tags to clean. On the
// homepage there are none (the prerender injector cleans up its own DOM
// once React commits), so wrapping history was firing an empty cleanup
// pass on every SPA navigation — PSI flagged this as a forced reflow.
if (
  typeof window !== 'undefined' &&
  typeof history !== 'undefined' &&
  typeof document !== 'undefined' &&
  document.querySelector('[data-prerender="1"]')
) {
  const wrap = (key: 'pushState' | 'replaceState') => {
    const orig = history[key];
    history[key] = function (...args: Parameters<typeof orig>) {
      const ret = orig.apply(this, args as never);
      scheduleCleanup();
      return ret;
    } as typeof orig;
  };
  wrap('pushState');
  wrap('replaceState');
  window.addEventListener('popstate', scheduleCleanup);
}


