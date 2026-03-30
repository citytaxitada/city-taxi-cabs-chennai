

# A-Z Alphabetical Navigation for Tamil Nadu Locations

## What Changes

Enhance the `/tamil-nadu` locations index page with:

1. **Alphabetical sorting** — Sort all locations by display name (city_town || taluk || district) instead of grouping by district
2. **A-Z sticky sidebar/scrollbar** — A vertical strip of clickable letter buttons (A–Z) fixed on the right edge of the screen that smooth-scrolls to the corresponding letter section
3. **Letter section headers** — Group locations under bold letter headings (A, B, C...) with anchor IDs for scroll targeting
4. **View mode toggle** — Add "By District" (current) and "A-Z Index" view modes so users can switch between both
5. **Active letter highlighting** — Use IntersectionObserver to highlight the current visible letter in the sidebar as user scrolls
6. **Location count per letter** — Show count badge next to each letter in the A-Z bar
7. **Mobile optimization** — On mobile, the A-Z bar becomes a horizontal scrollable strip at the top of the results section

## Technical Details

### File: `src/pages/TNLocationsIndex.tsx`

- Add `viewMode` state: `'district' | 'az'` (default `'az'`)
- Add `useMemo` to compute `locationsByLetter` — group filtered locations by first letter of display name, sorted alphabetically
- Add `useRef` + `useEffect` with `IntersectionObserver` to track which letter section is in viewport
- Add `activeLetter` state updated by the observer
- Render A-Z sidebar as a `fixed right-4 top-1/2 -translate-y-1/2` column of small buttons, each calling `document.getElementById('letter-X').scrollIntoView({ behavior: 'smooth' })`
- Each letter section gets `id={`letter-${letter}`}` for scroll targeting
- Letters with no locations are shown grayed out / disabled
- View toggle buttons ("By District" / "A-Z") added next to region filter row

### Mobile A-Z Bar
- On `md:` breakpoint and below, the A-Z sidebar switches to a `sticky top-[var(--header-h)]` horizontal scroll strip using `overflow-x-auto flex gap-1`
- Letters are compact `w-7 h-7` rounded buttons

### Existing Features Preserved
- Search still works (filters locations before grouping)
- Region filter still works
- District view remains available via toggle
- All SEO markup unchanged

