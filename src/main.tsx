import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { registerSW } from 'virtual:pwa-register';
import { snapshotInitialCanonical } from "./lib/canonicalGuard";

// Snapshot prerendered canonical immediately, before React/Helmet hydrate.
snapshotInitialCanonical();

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
  selfHealServiceWorker().finally(() => {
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
// dist/index.html ships with an inline manifest + injector that sets
// per-route <title>/canonical/description BEFORE React mounts (needed
// because Lovable's SPA fallback returns the same physical file for
// every extension-less URL — see scripts/vite-plugin-prerender.mjs).
// Once Helmet has committed its own head tags, remove our bootstrap
// duplicates so there's only ONE canonical / description / og:* per page.
requestAnimationFrame(() => {
  try {
    document.querySelectorAll('[data-prerender="1"]').forEach((el) => el.remove());
  } catch { /* noop */ }
});

