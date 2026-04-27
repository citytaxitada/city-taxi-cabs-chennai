# Cleanup & Lightweight Performance Pass

Goal: cut bundle size, remove dead code, and trim assets without changing any user-facing behavior. Target: ~200–400 KB gzipped reduction in first-load JS, lighter `node_modules`, faster cold builds.

## What gets removed (verified safe)

### 1. Unused page & helper files (5)
- `src/pages/ReliableCabService.tsx` — not in router
- `src/components/admin/SEOToolsStatus.tsx` — not imported (only string match was the function name it calls)
- `src/components/booking/PriceEditor.tsx` — orphan
- `src/lib/activityLogger.ts` — superseded by inline logging
- `src/hooks/usePricingEngine.tsx` — unused
- `src/config/pageLastmod.ts` — unused
- `src/App.css` — unused (Vite default)

### 2. Unused shadcn/ui components (16)
Delete from `src/components/ui/`:
`alert.tsx, aspect-ratio.tsx, avatar.tsx, breadcrumb.tsx, carousel.tsx, chart.tsx, command.tsx, context-menu.tsx, drawer.tsx, form.tsx, hover-card.tsx, menubar.tsx, navigation-menu.tsx, radio-group.tsx, resizable.tsx, slider.tsx, toggle-group.tsx, toggle.tsx`

### 3. Unused dependencies (18 packages, ~30 MB in node_modules)
Remove from `package.json`:
- Radix orphans: `@radix-ui/react-aspect-ratio`, `react-avatar`, `react-context-menu`, `react-hover-card`, `react-menubar`, `react-navigation-menu`, `react-radio-group`, `react-slider`, `react-toggle`, `react-toggle-group`
- Other libs: `@hookform/resolvers`, `react-hook-form`, `cmdk`, `embla-carousel-react`, `framer-motion`, `react-resizable-panels`, `vaul`, `@tailwindcss/typography`

`framer-motion` removal alone shaves ~60 KB gzipped from the bundle.

### 4. Unused exports & dead code (~30 entries)
Trim non-imported exports from `ui/sidebar.tsx`, `ui/dropdown-menu.tsx`, `ui/sheet.tsx`, `ui/select.tsx`, `data/internalLinksMap.ts`, `data/chennaiLocalities.ts`, `data/routeDetails.ts`, `config/seoConfig.ts`, `hooks/useWebVitals.tsx` (also fixes duplicate default export warning).

### 5. Stale public assets
- `public/_redirects` (28 KB) — Netlify-only file; Hostinger uses `.htaccess`. Already irrelevant.
- `public/city-cabs-logo-512.png` (1.3 MB) — replace references with the existing `city-cabs-logo.webp` (22 KB) or generate a 512 .webp (~30 KB). Verify references in `index.html` / manifest first; only delete after swap.
- `public/city-cabs-logo-new.webp` (94 KB) — duplicate of `city-cabs-logo.webp`; consolidate.
- `src/assets/city-cabs-logo.webp` (102 KB) vs `public/city-cabs-logo.webp` (22 KB) — keep the public one, remove the src duplicate if unimported.

### 6. Stale scripts
- `scripts/audit-sitemap.mjs`, `scripts/snapshot-sitemap.mjs` — one-off audit scripts, not in CI. Delete.

## What stays (false positives confirmed)

Knip flags all 15 edge functions as "unused" because it can't read `supabase.functions.invoke('name')` string calls. **All are kept** — verified in use across `Chatbot`, `VoiceAssistant`, `Contact`, `BookingForm`, `BookingDetailsDialog`, admin tools, and `whatsapp-webhook` (external HTTP).

## Performance side-effects

- **Bundle**: removing `framer-motion` + 16 unused Radix primitives → est. 200–350 KB smaller gzipped first-load JS.
- **TBT/INP**: fewer modules → less parse/compile work on slow phones.
- **LCP**: 1.3 MB logo PNG removal alone improves mobile LCP significantly if any page references it.
- **node_modules**: ~30 MB lighter, faster `bun install` on Lovable & Hostinger CI.

## Validation steps

1. After removing files: `bun run build` must succeed.
2. Grep the final `dist/` for "framer", "embla", "cmdk" — should be 0 matches.
3. Quick smoke check on Index, Tariff, Booking, Admin, Locality, Route pages — no console errors.
4. PageSpeed Insights re-run on `/` and `/tariff` — confirm Performance score does not regress (expect +2 to +6).

## Out of scope (not touching this pass)

- No route changes, no schema/JSON-LD changes, no content edits.
- No refactor of large pages (`HotelComparison` 1332 lines, `Tariff` 1086 lines) — flagged for a future pass if you want code-splitting work later.
- Edge function code untouched.

## Files to modify/delete summary

- **Delete**: ~25 files (5 orphans + 16 ui + 2 scripts + 2 stale public assets)
- **Edit**: `package.json` (remove 18 deps), 8 ui/data/config/hook files (prune exports)
- **Edit**: `index.html` / `vite.config.ts` only if a deleted asset is referenced
