

# Performance Fix Plan: Score 65 to 90+

## Current Metrics (from PageSpeed report)
- **FCP: 4.4s** (target: <1.8s)
- **LCP: 5.9s** (target: <2.5s) -- LCP element is the hero `<p>` description text, with 2,340ms render delay
- **TBT: 60ms** (good)
- **CLS: 0** (good)
- **SI: 6.0s** (target: <3.4s)
- Performance: **65** | Accessibility: **93** | Best Practices: **100** | SEO: **100**

## Root Causes from PageSpeed Report

### 1. Reduce unused JavaScript -- 266 KiB savings
Biggest offenders on the homepage critical path:
- `charts-DUYOiG86.js` -- **108 KiB** (recharts, never used on homepage)
- `motion-Borxdfw9.js` -- **37 KiB** (framer-motion chunk still bundled even though no imports exist)
- `supabase-BHf4YMC9.js` -- **42 KiB** (loaded eagerly for Supabase client init)
- `index-DDr_rH09.js` -- **78 KiB** (main bundle, 31.6 KiB unused)

### 2. Reduce unused CSS -- 16 KiB savings
- `index-BQF0tCG2.css` -- 18.4 KiB transferred, 15.7 KiB unused on initial load

### 3. LCP element render delay -- 2,340ms
- The LCP is the hero `<p>` text. TTFB is 0ms, but element render delay is 2,340ms. This means JS is blocking the render. The critical chain: `index.html` (149ms) -> `index.css` (1,253ms) -> `index.js` (1,195ms) -> `workbox SW` (1,733ms).

### 4. Cache TTL: None on all first-party assets -- 509 KiB
- All JS/CSS chunks have `Cache-TTL: None`. This is a hosting/CDN config issue, not code.

### 5. 3rd party impact
- Google Tag Manager: **168 KiB, 182ms** main thread
- Google Fonts: **134 KiB** (font files cached, 0ms thread time)
- 3 long main-thread tasks: GTM (123ms + 92ms), react-vendor (140ms)

### 6. Non-composited animation
- `.running-border` uses `background-position-x` animation -- not GPU-composited, causes jank

### 7. Render-blocking CSS
- `index-BQF0tCG2.css` -- 19.2 KiB, 470ms blocking

### 8. Forced reflow
- `index-DDr_rH09.js:152:36665` -- 50ms reflow
- `motion-Borxdfw9.js:1:90569` -- 0ms (still loaded!)

---

## Implementation Plan (8 changes, ordered by impact)

### Change 1: Remove framer-motion from build entirely
**File: `vite.config.ts`**
- Remove `'motion': ['framer-motion']` from `manualChunks` -- this chunk is still being generated even though no code imports it, because Vite's manual chunks config forces the chunk creation
- This eliminates the 37 KiB `motion-Borxdfw9.js` chunk

### Change 2: Lazy-load recharts to eliminate 108 KiB from homepage
**File: `vite.config.ts`**
- Remove `'charts': ['recharts']` from `manualChunks` so recharts is only loaded by the pages that import it (Reports, PerformanceMonitor) -- none of which are the homepage
- The chart UI component `src/components/ui/chart.tsx` imports `recharts` at top level. Since it's only used by admin pages (already lazy-loaded), this should naturally tree-shake. But the manual chunk config forces it into a named chunk that gets preloaded.

### Change 3: Replace running-border CSS animation with GPU-composited alternative
**File: `src/index.css`**
- The `running-border` class uses `background-position` animation which PageSpeed flagged as non-composited
- Replace with a pseudo-element approach using `transform: translateX()` or remove the animation entirely and use a static gradient border
- Simplest fix: replace with a static gradient border (removes continuous animation overhead)

### Change 4: Defer Google Tag Manager loading
**File: `index.html`**
- GTM is the biggest 3rd party offender: 168 KiB, 182ms main thread, creating 2 of 3 long tasks
- Move GTM loading to after `load` event with a 3-second delay, or use `requestIdleCallback`
- Change from `defer` to loading via JS after page is interactive

### Change 5: Self-host Inter font to eliminate Google Fonts 134 KiB 3rd party
**File: `index.html` + font files**
- Google Fonts downloads 2 woff2 files (84 KiB + 48 KiB = 132 KiB)
- Option A: Remove Google Fonts entirely and use system font stack (already defined in critical CSS as fallback) -- saves 134 KiB and eliminates a 3rd party entirely
- Option B: Self-host the woff2 files with proper cache headers
- Recommend Option A (system fonts) for maximum performance gain

### Change 6: Reduce main bundle size by code-splitting heavy homepage imports
**File: `src/components/Hero.tsx`**
- `date-fns/format` is imported eagerly -- this pulls in date-fns into the main bundle
- The `Calendar` component from `@/components/ui/calendar` uses `react-day-picker` which depends on `date-fns` -- these are needed for the booking form but could be loaded after initial paint
- Wrap Calendar/date-fns behind dynamic import or accept current size (lower priority)

### Change 7: Reduce CSS bundle size (15.7 KiB unused)
**File: `src/index.css`**
- Remove unused utility classes: `.animate-flicker`, `.card-gradient-border`, `.seo-content-block`, `.aeo-answer`, and other classes not used on the homepage
- Move admin-only CSS classes to a separate file imported only by admin pages
- This reduces the render-blocking CSS from 19.2 KiB

### Change 8: Fix Accessibility issues (93 to 95+)
**File: `src/components/FloatingButtons.tsx` + `src/components/Hero.tsx`**
- "Links do not have a discernible name" -- add `aria-label` to any icon-only links
- "Touch targets do not have sufficient size or spacing" -- ensure 48x48px minimum with 8px spacing
- "Uses ARIA roles only on compatible elements" -- audit and fix incorrect ARIA usage

---

## Expected Impact

| Change | Metric Impact | Size Savings |
|--------|--------------|--------------|
| Remove framer-motion chunk | FCP/LCP -200ms | -37 KiB JS |
| Remove recharts from homepage | FCP/LCP -400ms | -108 KiB JS |
| Fix running-border animation | CLS stability | GPU savings |
| Defer GTM | FCP -180ms, TBT -215ms | Deferred 168 KiB |
| Remove Google Fonts | FCP -300ms | -134 KiB |
| Reduce CSS | FCP -100ms | -16 KiB CSS |
| Fix accessibility | A11y 93 to 95+ | -- |

**Total estimated JS/CSS savings: ~463 KiB deferred/removed from critical path**
**Estimated new score: 88-95 (from 65)**

## Files Modified (5 files)
1. `vite.config.ts` -- Remove motion + charts manual chunks
2. `src/index.css` -- Replace running-border animation, remove unused CSS
3. `index.html` -- Defer GTM, remove Google Fonts
4. `src/components/FloatingButtons.tsx` -- Fix touch targets + accessibility
5. `src/components/Hero.tsx` -- Fix ARIA issues

