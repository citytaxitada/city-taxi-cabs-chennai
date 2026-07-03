# 17 · Performance Report

## Static Signals

### P1 · Bundle chunking (OK)
`vite.config.ts:manualChunks` — react-vendor, ui-core, ui-forms, ui-display, forms, query, supabase, helmet. Sensible split.

### P2 · Route lazy-loading (OK)
Every page except `Index` is code-split.

### P3 · Deferred service worker (OK)
`src/main.tsx` boots SW inside `requestIdleCallback`, not on critical path. Fixes prior 2,639 ms LCP penalty.

### P4 · Image formats (Partial)
`src/assets/pondy/*.webp` — WebP used. Verify AVIF fallback + `vite-imagetools` not yet installed. Consider adding for hero images on top routes.

### P5 · PWA caching (OK)
`VitePWA` + Workbox runtime caching for fonts, images, Supabase API.

### P6 · LCP hero preload (Verify)
Check `index.html` for `<link rel="preload" as="image">` on the LCP image. Not confirmed present.

### P7 · CLS prevention (OK — memory)
`mem://technical/seo-indexing/performance-cls-prevention` — 300 px min-height on iframes enforced.

## Requires Manual Verification
- Real Lighthouse scores on production
- Core Web Vitals from CrUX / GSC
- Bundle size in kB (run `bun run build -- --report`)

## Severity Roll-up
Critical 0 · High 0 · Medium 1 (P6) · Low 1 (P4)
