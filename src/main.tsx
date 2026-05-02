import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { registerSW } from 'virtual:pwa-register';
import { snapshotInitialCanonical } from "./lib/canonicalGuard";

// Snapshot prerendered canonical immediately, before React/Helmet hydrate.
snapshotInitialCanonical();

// Register service worker for offline support and caching
const updateSW = registerSW({
  onNeedRefresh() {
    // New content available, optionally prompt user
    console.log('[SW] New content available, refresh to update');
  },
  onOfflineReady() {
    console.log('[SW] App ready to work offline');
  },
  onRegisteredSW(swUrl, r) {
    console.log('[SW] Service Worker registered:', swUrl);
    // Check for updates every hour
    if (r) {
      setInterval(() => {
        r.update();
      }, 60 * 60 * 1000);
    }
  },
  onRegisterError(error) {
    console.error('[SW] Service Worker registration error:', error);
  }
});

createRoot(document.getElementById("root")!).render(<App />);
