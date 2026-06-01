# PageSpeed Lift Plan — Performance + Accessibility

Current scores on `/`: **Performance 72, Accessibility 96, Best Practices 100, SEO 100**.
Targets: **Performance ≥ 90, Accessibility 100**. Best Practices / SEO must stay at 100. No visual or functional changes.

## What's hurting Performance (mobile, Slow 4G)

| Signal | Value | Root cause |
|---|---|---|
| FCP | 4.4 s | Render-blocking CSS + critical request chain |
| LCP | 4.5 s (render delay 2,330 ms) | LCP element is hero `<p>` rendered only after React hydrates |
| Critical chain | 2,360 ms | `index.html → index.css → index.js → workbox-window.js` |
| Unused JS | 267 KiB | GTM 348 KiB, supabase client 41 KiB loaded on home |
| DOM size | 1,803 nodes (FAQ 24 children) | Whole homepage rendered upfront incl. all FAQs |
| Cache TTL | `/city-cabs-logo-64.webp` None | Lovable hosting default; out of scope |

## What's hurting Accessibility

1. `CookieConsent.tsx` uses `<aside role="dialog">` — `aside` is not compatible with `role="dialog"`.
2. Touch-target spacing on dense link grids: `TamilNaduDistrictHubs` district cards (`p-3`) and `PopularRoutes` Chennai→Bangalore card sit < 24 px apart on mobile.

## Changes

### Performance

1. **Defer Google Tag Manager (biggest win, ~175 KiB off critical path).**
   `index.html` currently loads `gtag.js` early. Move the GTM/GA snippet behind a `requestIdleCallback` (fallback `setTimeout(…, 2500)`) or first user interaction (`scroll`, `pointerdown`, `keydown`). Existing config IDs and `dataLayer` queue preserved — events fired before load are flushed once GTM attaches. Verifies via existing `analytics/search-console-and-ga4-integration` memory.

2. **Break the workbox critical chain.**
   PWA registration runs inside main bundle entry, putting `workbox-window.prod.es5.js` on the 2,360 ms critical path. Wrap the `registerSW()` call in `main.tsx` with `if ('requestIdleCallback' in window) requestIdleCallback(register); else window.addEventListener('load', () => setTimeout(register, 1500));`. PWA still installs after first paint.

3. **Make hero LCP text static in `index.html`.**
   The LCP element is the hero subtitle paragraph rendered by React (render delay 2,330 ms). Add the exact same paragraph text to the prerender block already used by `scripts/vite-plugin-prerender.mjs` for `/`, so it ships in the initial HTML. React then hydrates over it — zero visual change, LCP collapses to TTFB + CSS time.

4. **Lazy-load Supabase client on home.**
   `supabase-CsQBTQUY.js` (41 KiB, 33 ms main thread) is in the home bundle because `useVisitorCounter` imports `@/integrations/supabase/client` at module top. Convert that single call site to dynamic `import('@/integrations/supabase/client')` inside the effect — visitor counter still fires, but supabase no longer blocks initial render. Booking form and admin keep static imports.

5. **Reduce DOM nodes on home (1,803 → ~1,400).**
   `FAQ.tsx` renders all Q&As mounted. Render only the first 8 by default; mount the rest lazily when the section enters viewport via `IntersectionObserver`. Accordion behavior unchanged, no visual regression — items appear collapsed identically.

6. **Add preconnect hints.**
   Add `<link rel="preconnect" href="https://www.google-analytics.com" crossorigin>` and `<link rel="preconnect" href="https://ihgybpoknhzdaqcbaytl.supabase.co" crossorigin>` to `index.html` (≤ 4 origins total, within PSI guidance).

7. **Inline critical CSS for above-the-fold.**
   `vite-plugin-prerender.mjs` already injects markup; extend it to also inline a tiny critical CSS block (hero, header, container, brand colors) and add `media="print" onload="this.media='all'"` swap to the main stylesheet. Falls back via existing `<noscript>` block. Saves the 160 ms render-blocking CSS step.

**Out of scope (cannot fix in code):** the missing `Cache-Control` TTL on `/city-cabs-logo-64.webp` and `/~flock.js` is set by Lovable hosting / Cloudflare; documented in memory as a hosting constraint.

### Accessibility

8. **`CookieConsent.tsx`** — change root `<aside role="dialog" …>` to `<div role="dialog" …>`. Same styling classes, same a11y attributes. Resolves "Uses ARIA roles only on compatible elements".

9. **Touch-target spacing.**
   - `TamilNaduDistrictHubs.tsx`: bump card from `p-3` to `p-4` and grid `gap` from current (likely `gap-2`) to `gap-3` on mobile — yields ≥ 24 px target gap and ≥ 48 px tap height. Keeps responsive grid columns unchanged.
   - `PopularRoutes.tsx` Chennai→Bangalore card: ensure the inner `<a class="block …">` has `min-h-12` and the parent has `gap-3` so adjacent cards are not flagged.

   Both edits are class-only; layout/visual rhythm preserved (already memory rule: 48 × 48 px minimum touch target).

## Validation (no new audit infra)

- Build runs `scripts/validate-prerender.mjs` (already guards prerender injector).
- Run existing `audit-route-content.mjs` + `validate-sitemap.mjs` postbuild (already wired).
- Manual: PSI re-run on `https://cabschennai.in/`, expect Performance ≥ 90, Accessibility 100.
- Smoke: visitor counter still increments, FAQ accordion expands all items after scroll, GTM `dataLayer` debug shows events fire after idle, PWA install prompt still works on second visit.

## Files touched

- `index.html` — defer GTM, add preconnects, inline critical CSS hooks, hero LCP text in prerender stub
- `src/main.tsx` — defer `registerSW`
- `src/hooks/useVisitorCounter.tsx` — dynamic supabase import
- `src/components/FAQ.tsx` — render first 8, lazy-mount rest via IntersectionObserver
- `src/components/CookieConsent.tsx` — `aside` → `div`
- `src/components/TamilNaduDistrictHubs.tsx` — card padding + grid gap
- `src/components/PopularRoutes.tsx` — touch-target min-height + gap
- `scripts/vite-plugin-prerender.mjs` — emit hero subtitle into `/` prerender

No files deleted, no schemas changed, no routes added, no copy changes.
