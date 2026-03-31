

# Fix Tamil Nadu Locations Page — Layout, A-Z Navigation, Card Styling

## Issues Identified

1. **Page width mismatch**: TNLocationsIndex uses `container-compact` (only padding, no max-width) while all other pages use `container` (max-width: 1400px). This makes the page wider than the rest of the site.

2. **A-Z navigation on right sidebar**: Currently a fixed vertical strip on the right edge of the screen (desktop) and a separate horizontal strip (mobile). User wants it moved to the header area, below the page title.

3. **Red-tinted location cards**: The global `Card` component (card.tsx line 10) has `ring-1 ring-secondary/10` where `--secondary` is red (0 72% 51%). This gives ALL cards a subtle red ring/highlight. The `location-card` CSS class in index.css is fine (neutral border), but the base Card applies the red ring.

4. **Mobile UX**: The `container-compact` with `px-2` works, but needs `container` for width consistency.

## Changes

### 1. `src/components/ui/card.tsx`
- Remove `ring-1 ring-secondary/10` from the base Card component to eliminate the red tint on all cards
- Keep the hover effects but use neutral/primary colors only

### 2. `src/pages/TNLocationsIndex.tsx`
- Replace all `container-compact` with `container` for consistent page width
- Remove the fixed right-side A-Z sidebar (desktop) and separate mobile horizontal strip
- Add A-Z letter bar inline, directly below the hero section heading — a single horizontal row of letter buttons that works on both mobile (scrollable) and desktop (centered wrap)
- Make it sticky below the header on scroll
- Keep IntersectionObserver for active letter highlighting
- Keep view mode toggle (A-Z / District)
- Ensure mobile-first responsive design matches site-wide spacing standards

### 3. `src/index.css` (location-card)
- No changes needed — the `.location-card` CSS is clean; the issue comes from the Card component

## Technical Notes
- The A-Z bar will be a single `<div>` with `flex flex-wrap justify-center gap-1` on desktop and `overflow-x-auto` on mobile
- Sticky positioning: `sticky top-[calc(var(--header-h,64px)+40px)]` to sit below header + PageStickyNav
- Card red ring fix is global — improves all pages, not just TN locations

