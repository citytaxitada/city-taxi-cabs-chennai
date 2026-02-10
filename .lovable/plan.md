

# Performance Optimization Plan: Mobile Score 64 to 93+

## Current Scores (from PageSpeed report Feb 10, 2026)
- Performance: **64** (target: 93+)
- Accessibility: **93** (target: 95+ -- fix touch targets)
- Best Practices: **100** (maintain)
- SEO: **100** (maintain)

---

## Root Causes Identified

### 1. Render-Blocking: Google Fonts loaded via `<link>` in index.html
The font stylesheet preload/print-swap trick at line 21-23 of `index.html` still causes a render-blocking request. The inline critical CSS already defines the `Inter` font-family with system-ui fallback, so we can defer font loading further.

### 2. Framer Motion loaded on homepage (Services.tsx)
`framer-motion` is imported in `Services.tsx` which is lazy-loaded but still pulls in ~45KB+ of animation JS. The Services component is below-the-fold and uses simple fade-in animations that can be replaced with CSS `@keyframes` + Intersection Observer or just CSS-only animations.

### 3. Large inline critical CSS in index.html
74 lines of inline CSS in `<head>` increases HTML document size and time-to-first-byte. Some of it duplicates Tailwind output. Can be trimmed to only truly critical above-the-fold styles.

### 4. Call button has `animate-pulse` running continuously
The call button in `FloatingButtons.tsx` (line 279) has `animate-pulse` which causes constant GPU compositing, hurting performance on mobile. This is also flagged for touch targets.

### 5. Touch target sizing issues (Accessibility 93 to 95+)
From the screenshots, three elements fail touch target requirements:
- Cookie consent close button -- already `min-h-[48px] min-w-[48px]`, but the rendered class may not apply correctly due to Radix button size override
- WhatsApp button -- `w-12 h-12` (48px) but the inner gradient wrapper may reduce clickable area
- Call button -- same issue

### 6. GA4 inline script is parser-blocking
The inline `<script>` block at lines 153-158 of `index.html` (gtag config) executes synchronously even though the external script uses `defer`. This blocks parsing.

### 7. Excessive JSON-LD schema on homepage
The Index.tsx schema graph is ~300 lines of JSON-LD injected as a single script tag. This adds to DOM parsing time on mobile.

---

## Implementation Plan

### File 1: `src/components/Services.tsx`
**Replace framer-motion with CSS-only animations**
- Remove `import { motion } from "framer-motion"` (line 7)
- Replace `<motion.article>` with plain `<article>` elements
- Add a CSS class `animate-fade-in-up` using Intersection Observer via a simple `useEffect` or just CSS `@keyframes` with `animation-timeline: view()` fallback
- This removes the entire `framer-motion` chunk (~45KB gzip) from the critical path

### File 2: `src/components/FloatingButtons.tsx`
**Fix touch targets and remove animate-pulse**
- Remove `animate-pulse` from the Call button (line 279) -- continuous animation wastes GPU
- Increase outer touch target wrappers to ensure 48x48px minimum clickable area with proper spacing
- Add `min-h-[48px] min-w-[48px]` to WhatsApp button and Call anchor wrappers
- Ensure 8px minimum spacing between stacked floating buttons

### File 3: `src/components/CookieConsent.tsx`
**Fix close button touch target**
- The close button already has `h-12 w-12 min-h-[48px] min-w-[48px]` but needs `shrink-0` to prevent flex compression
- Add `flex-shrink-0` to ensure the button maintains its 48px size even in tight flex layouts

### File 4: `index.html`
**Optimize render-blocking resources and GA script**
- Move the Google Font `<link rel="preload">` and `<link rel="stylesheet">` to use `requestIdleCallback` JS loading instead of `<link>` tags, or remove them entirely and rely on the system font stack already defined in critical CSS (strongest approach)
- Wrap the inline GA4 config script in a `setTimeout` or move it to `defer` execution
- Trim critical CSS: remove duplicated grid/flex utility definitions that Tailwind already provides
- Update stale `meta name="date"` from `2026-01-11` to dynamic (or remove -- SEOHead handles it)

### File 5: `src/index.css`
**Add CSS-only scroll-triggered animations** (replacement for framer-motion)
- Add `@keyframes fade-in-up` animation
- Add `.animate-on-scroll` class using `animation-timeline: view()` for modern browsers with a fallback using `.is-visible` class toggled by a tiny Intersection Observer

### File 6: `vite.config.ts`
**Remove framer-motion from manual chunks** (since it will no longer be imported)
- Remove `'motion': ['framer-motion']` from `manualChunks` (line 162)

---

## Summary of Performance Impact

| Change | Estimated Impact |
|--------|-----------------|
| Remove framer-motion from homepage | -45KB JS, faster TTI |
| Remove animate-pulse from Call button | Reduces continuous GPU compositing |
| Defer/remove Google Fonts link | Eliminates render-blocking request |
| Defer GA4 inline script | Reduces parser-blocking time |
| Trim inline critical CSS | Smaller HTML document, faster TTFB |
| Fix touch targets | Accessibility 93 to 95+ |

## Technical Details

### CSS Animation Replacement (for framer-motion)
```css
@keyframes fade-in-up {
  from { opacity: 0; transform: translateY(40px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-on-scroll {
  opacity: 0;
  animation: fade-in-up 0.5s ease-out forwards;
  animation-play-state: paused;
}
.animate-on-scroll.is-visible {
  animation-play-state: running;
}
```

### Intersection Observer (lightweight, ~10 lines)
```typescript
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('is-visible');
    }),
    { threshold: 0.1, rootMargin: '-100px' }
  );
  document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
  return () => observer.disconnect();
}, []);
```

### Files Modified (6 total)
1. `src/components/Services.tsx` -- Remove framer-motion, use CSS animations
2. `src/components/FloatingButtons.tsx` -- Fix touch targets, remove animate-pulse
3. `src/components/CookieConsent.tsx` -- Fix close button flex-shrink
4. `index.html` -- Defer fonts/GA, trim critical CSS
5. `src/index.css` -- Add scroll animation CSS
6. `vite.config.ts` -- Clean up manual chunks

