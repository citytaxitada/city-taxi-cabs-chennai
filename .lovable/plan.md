# Homepage PageSpeed Fix — CLS (Desktop) + FCP/LCP (Mobile)

## Root cause analysis

### Desktop CLS = 0.931 (catastrophic)
The static prerender block `#static-home-hero` in `index.html` (~250 px tall, plain text) sits inside `#root`. When React's `createRoot` mounts, it **wipes `#root` and renders the real tree**: `Header` (64 px) + `Hero` (min-height 600 px) + 6 lazy sections. Document height jumps from ~250 px → ~3000 px in a single frame → near-viewport shift = 0.931.

Secondary contributor: `.cv-auto { contain-intrinsic-size: auto 600px }` is applied to every below-fold section. When the user scrolls and a real section is ≠ 600 px, layout reflows = extra CLS.

### Mobile FCP 3.2 s / LCP 4.6 s
- Prerender block paints text fast, but React swap **replaces the LCP candidate**. The new LCP element (the H1 inside `<Hero>`) only paints after `main.tsx` + `HeroBookingPanel` chunks load on 4G → LCP slips to 4.6 s.
- The static prerender H1 is `1.875rem` while the real Hero H1 is `clamp(1.875rem, 5vw, 3.75rem)` — Lighthouse treats them as different elements.

Desktop is unaffected because the network is fast enough that the post-swap H1 paints under 1 s.

---

## Fix plan (no functional changes)

### 1. Eliminate the prerender → React swap shift  (`index.html`)
Reserve the exact above-the-fold height on `#root` so the document height does not change when React replaces children:

```css
/* added to inline critical CSS */
#root{min-height:100vh}
#static-home-hero{min-height:700px}          /* desktop hero+header reserve */
@media (max-width:768px){
  #static-home-hero{min-height:980px}        /* mobile hero + booking-panel skeleton */
}
```

Also make the prerender H1 visually match the real Hero H1 so Lighthouse keeps the same LCP candidate across the swap:

```css
.prerender-h1{font-size:clamp(1.875rem,5vw,3.75rem);line-height:1.1}
```

Result: when React mounts, the H1 stays the same size/position → LCP candidate is preserved → mobile LCP drops back near FCP (~1 s).

### 2. Right-size `.cv-auto` reserves (`src/index.css`)
Replace the single 600 px reserve with realistic per-position reserves so revealing a section does not push later sections:

```css
.cv-auto{content-visibility:auto;contain-intrinsic-size:auto 900px}
.cv-auto-sm{content-visibility:auto;contain-intrinsic-size:auto 500px}
.cv-auto-lg{content-visibility:auto;contain-intrinsic-size:auto 1400px}
```

In `src/pages/Index.tsx` swap per section:
- `Services`, `ServiceCoverage`, `AboutSection` → `cv-auto` (900)
- `PopularRoutes`, `TamilNaduDistrictHubs`, `FAQ` → `cv-auto-lg` (1400)

### 3. Footer skeleton shift (`src/pages/Index.tsx`)
`<Suspense fallback={<div className="h-64 bg-muted" />}>` reserves 256 px but real Footer is ~600 px. Bump fallback to `min-h-[600px]`.

### 4. Hero booking-panel skeleton (`src/components/Hero.tsx`)
`min-height: 480` is correct on desktop but mobile real panel is ~720 px. Use:
```jsx
style={{ minHeight: 480 }}
className="... md:min-h-[480px] min-h-[720px]"
```

### 5. Validation
- `npm run build` must still pass `validate-prerender.mjs` (≤2 `<h1>` rule unchanged).
- Re-test PSI after deploy: expected Desktop CLS < 0.1, Mobile LCP ~1.8 s, FCP ~1.4 s.

---

## Files touched
1. `index.html` — inline critical CSS additions only (no markup or schema changes).
2. `src/index.css` — add `.cv-auto-sm` / `.cv-auto-lg`, widen default reserve.
3. `src/pages/Index.tsx` — swap `cv-auto` class names per section, bump Footer fallback height.
4. `src/components/Hero.tsx` — mobile-aware booking-panel skeleton height.

No JSON-LD, no SEO meta, no component logic, no route, and no asset changes. Pure layout-reservation tuning to satisfy CWV.
