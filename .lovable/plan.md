## What the new Lighthouse run actually says

PSI report (3 Jun 2026, Moto G Power, 4G):

| Metric | Value | Status |
|---|---|---|
| Performance | 63 | regressed from 71 |
| FCP | 3.0 s | red |
| LCP | 4.6 s | red |
| TBT | 460 ms | amber |
| Speed Index | 5.0 s | amber |
| CLS | 0 | pass |
| Accessibility | 100 | already perfect |

Top insights flagged: **Forced reflow**, **Network dependency tree**, **Render-blocking requests**, **Reduce unused JS (270 KiB)**, **Reduce unused CSS (14 KiB)**, **6 long tasks**.

## Why earlier rounds didn't move the needle

Past fixes addressed peripheral items (idle SW boot, header rAF reflow). They were correct but small. **Two big costs remain on the critical path and they explain the entire gap to 95+:**

1. **index.html itself is 29 KB.** The file ships ~18 KB of sitewide JSON-LD inside `<script type="application/ld+json">` *before* `<body>`. The browser must download, parse, and stringify it before it can even see `#root`. PSI attributes this to "Network dependency tree" + "Render-blocking requests" + part of FCP/LCP.
2. **Hero (the LCP element) pulls a heavy widget set into the initial JS chunk.** Top-level imports in `src/components/Hero.tsx` include `Calendar` (react-day-picker + date-fns `format`), `Popover`, `Select`, `Input`, `Label`, `Card`, plus lucide icons. These ship inside the homepage's initial chunk (Index is eagerly imported in App.tsx). That is the bulk of the "Reduce unused JS — 270 KiB" finding and the 6 long tasks.

Everything else (workbox, GA4, supabase, helmet) is already deferred.

## The fix (3 changes, all reversible)

### 1. Defer the sitewide JSON-LD off the critical path (`index.html`)

The sitewide `Organization` + `LocalBusiness` + `OnlineBusiness` graph is identity, not page content. Googlebot, Bingbot and the AI crawlers run a second pass and execute JS — they will pick it up just as well if it's appended after `load`. Plan:

- Move the entire `<script type="application/ld+json">…</script>` block (the `@graph` with Organization/LocalBusiness/etc.) out of `<head>`.
- Replace it with a tiny inline IIFE at the very end of `<body>` that, inside `requestIdleCallback` (≈ after LCP), creates a `<script type="application/ld+json" data-deferred="1">` and appends it to `<head>`. The JSON string is stored verbatim as a JS template literal inside the IIFE so it is **never parsed as schema during the critical render**, only after.
- Keep `og:*`, `twitter:*`, canonical fallback, favicon, preconnect, critical inline CSS exactly where they are.
- Verify with `view-source:` that the JSON-LD still exists in shipped HTML (so it's still in the initial bytes for non-JS LLM crawlers like CCBot) but parked at the bottom of `<body>` — moving it out of `<head>` alone already removes it from the render-blocking head parse.

Expected gain: −15…25 KiB from critical HTML parse, FCP −300…500 ms, LCP −400…700 ms.

### 2. Code-split the booking widget out of Hero (`src/components/Hero.tsx`, `src/pages/Index.tsx`)

The visible LCP element is the H1 + paragraph + service-type pills. The Calendar / Popover / Select widgets are below the fold and only used on interaction. Plan:

- Extract the booking-form portion of Hero (everything from `<Card id="booking">` downward — date pickers, time pickers, passenger selectors, rental package select, search button, modals) into a new file `src/components/HeroBookingPanel.tsx`. Move all `Calendar`, `Popover`, `Select`, `Input`, `Label`, `Card`, `format`, `cn`, modal lazy-imports, and state hooks that only the form needs into that file.
- In `Hero.tsx` keep only: the `<section id="home">`, H1, lead paragraph, quick-link nav pills, and a `<Suspense fallback={<div className="max-w-4xl mx-auto h-[480px] bg-card border-2 border-primary/20 rounded-xl shadow-xl" />}>` wrapping `lazy(() => import('./HeroBookingPanel'))`. The skeleton matches the booking-card box exactly so CLS stays 0.
- Result: the homepage's initial JS chunk loses react-day-picker, date-fns, and the radix `Select`/`Popover` chunks. They're already in `ui-forms`/`ui-core` manual chunks, but currently they're imported synchronously by Hero, defeating the split.

Expected gain: −150…220 KiB JS off the critical path, TBT −250…350 ms, 6 long tasks → 1–2, LCP −300…500 ms.

### 3. Lift "Forced reflow" + "Long main-thread tasks"

- In the new `HeroBookingPanel.tsx`, replace `import { format } from "date-fns"` with `new Intl.DateTimeFormat('en-IN', { day:'2-digit', month:'short', year:'numeric' }).format(date)`. Saves another date-fns import and one long task.
- In `src/main.tsx`, the prerender cleanup currently runs on every `pushState` / `replaceState` / `popstate`. Wrap the navigation listeners so cleanup only fires when `document.querySelector('[data-prerender="1"]')` actually returns something — avoids a forced reflow on every SPA navigation.

Expected gain: TBT −80…120 ms, Forced-reflow insight cleared.

## What is intentionally NOT changed

- No change to the JSON-LD **content** — every Organization / LocalBusiness / Review / GeoShape field stays byte-identical; only its position in the document moves.
- No change to per-route schemas (`SEOHead`, route templates, FAQ) — they continue to ship synchronously via react-helmet for crawlers.
- No change to visible UI, copy, colors, layout, or booking logic.
- No new dependencies, no Vite config change, no SW change.
- Accessibility already at 100 — no a11y edits.

## Verification

After build:

1. `wc -c dist/index.html` should drop from ~29 KB to ~11–12 KB.
2. `grep -c "application/ld+json" dist/index.html` still ≥ 1 (deferred block is in body).
3. Open the deployed URL in DevTools → Performance, confirm LCP < 2.5 s on Moto G simulation.
4. Re-run PSI. Targets: Performance ≥ 95, FCP ≤ 1.8 s, LCP ≤ 2.5 s, TBT ≤ 200 ms.
5. View-source on `/` and `/chennai-to-tirupati-taxi` — confirm canonical, title, og:* still present in shipped HTML.

If any single change regresses a metric, it can be reverted in isolation — the three are independent.
