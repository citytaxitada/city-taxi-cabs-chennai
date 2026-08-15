# PageSpeed 15 Aug 2026 — Technical Diagnosis and Prioritised Plan (no code changed)

All findings below were verified against the live production response at https://cabschennai.in and the current source. Nothing was modified.

## Verified evidence

- `curl` to production origin: TTFB **85 ms**, HTTP 200, CSS asset TTFB **100 ms**.
- Headless Chromium on production `/`:
  - At load: `<title data-prerender="1">Cabs in Chennai ₹15/km | 24/7 Airport & Outstation Taxi</title>` present.
  - At +1 s and thereafter: **zero `<title>` elements in the DOM**, `document.title === ""`.
  - Canonical and meta description survive (re-created by react-helmet with `data-react-helmet="true"`).
  - Third-party requests: `cdn.gpteng.co/mcp-widgets/v1/fonts/CameraPlainVariable.woff2`, `googletagmanager.com/gtag/js`, `stats.g.doubleclick.net`, one Supabase `track-visitor` call.
- Production HTML line ~137: `@font-face CameraPlainVariable` inside the **`#lovable-badge`** style block — injected at serve time, not present anywhere in `dist/` or in source.
- Render-blocking head: exactly one stylesheet (`assets/index-*.css`) plus 5 modulepreload hints; entry module execution is deferred by the `defer-entry-hydration` plugin in `vite.config.ts`.

---

## Diagnosis table

### D1 — Missing `<title>` (Critical)
**Root cause.** Three correct mechanisms collide:
1. `scripts/vite-plugin-prerender.mjs` emits `<title data-prerender="1">` (line ~497) and the runtime manifest script also stamps `data-prerender="1"` on the title (`up('title','title',{},T)`).
2. `react-helmet` updates titles by **mutating the existing `<title>` node's text** (unlike meta/link, which it removes and re-creates), so the `data-prerender="1"` attribute stays on the element Helmet now owns.
3. `cleanupPrerenderTags()` in `src/main.tsx` removes **every** `[data-prerender="1"]` node at idle — deleting the live, Helmet-owned title.

**Explains:** "Document does not have a `<title>`", Agentic Browsing 1/3, accessibility-tree finding. **Severity:** Critical. **Perf impact:** none directly; SEO/AI-retrieval impact is large. **Risk of fix:** low. **Fix:** exclude `title` from the cleanup selector (or strip `data-prerender` from the title node before Helmet commits) — one file, `src/main.tsx`; optionally stop stamping the attribute on `<title>` in the prerender plugin. **Independent:** yes. **Order:** first.

### D2 — Field TTFB 3.1 s vs lab 20 ms (High, not an origin defect)
Origin measured at 85 ms from this sandbox and Lighthouse itself reports ~20 ms; so this is **not** server or React latency. Field TTFB is a 28-day CrUX aggregate over real Indian mobile networks and includes DNS + TLS + RTT on 4G, cold Cloudflare edge misses, and any `www` → non-www redirect hop. **Explains:** field TTFB only. **Fix:** measurement, not code — confirm redirect hops and edge cache-hit ratio for HTML before any code work. **Severity:** High to understand, Low to act on. **Independent:** yes (diagnostic only).

### D3 — LCP element render delay 2.31 s (Critical)
The LCP paragraph is already in the HTML response (`#static-home-hero .prerender-intro`), so the delay is **paint-blocking, not DOM-construction**. Contributors, in observed order of weight:
1. Render-blocking `index-*.css` (18.7 KiB) — must download before any paint; on Lighthouse's throttled mobile this alone is several hundred ms.
2. `#lovable-badge` inline style block with a remote `@font-face` on `cdn.gpteng.co` — a new origin (DNS+TLS+131 KiB) inserted at serve time into the critical dependency chain (967 ms measured by PSI).
3. Main-thread contention from GTM once it loads plus hydration long tasks pushing the paint commit.

**Fix:** remove the badge (publish setting, no code), then re-measure before touching CSS. **Severity:** Critical. **Risk:** none for the badge toggle. **Order:** after D1, before any CSS work.

### D4 — GPTeng "Camera" font 131 KiB (High)
Not first-party: it comes from the **Lovable badge** injected at serve time (`#lovable-badge` CSS). Not required for any above-the-fold content. **Fix:** disable the badge in publish settings (`publish_settings--set_badge_visibility`) — zero code, zero design impact, instantly reversible. **Independent:** yes.

### D5 — Google Tag Manager / GA4 (Medium — already well handled)
`index.html` loads `gtag/js` only on first interaction (`pointerdown|keydown|scroll|touchstart`) or `requestIdleCallback` with a 6 s timeout after `load`. It is **not** on the critical path; Lighthouse still loads it because the 6 s idle fallback fires within the trace. Its 184 KiB / 253 ms / 78 ms reflow are post-load costs. `src/lib/funnelTelemetry.ts` fires `gtag('event', 'funnel_*')` and buffers safely when gtag is absent. **Options (P1, low value):** raise the idle timeout, or gate the idle fallback behind `navigator.connection.saveData`/slow-4G. **Do not remove.** Conversion tracking unaffected because interaction-based loading already covers every booking path.

### D6 — CLS lab 0.661 vs field 0 (Medium)
Lab CLS is produced during hydration: React replaces the static hero, the booking panel resolves from `BookingPanelSkeleton` into the real panel, and `CookieConsent` mounts with `animate-slide-up`. CookieConsent is `fixed bottom-4 left-4 z-40` — a fixed element cannot itself shift layout, so the 0.504 attribution is Lighthouse pinning the shift to the newly painted region during the same frame. Field CLS is 0 because real users have the SW/HTTP cache warm and hydrate before the shift window closes. **Action:** measure precisely with a Layout Instability observer before changing anything; do not alter design based on the lab number alone. **Severity:** Medium. **Order:** last, and only if the observer confirms a real shift.

### D7 — First-party JS / 44 KiB unused Supabase (Medium)
Homepage initial chunks: `react-vendor`, `ui-core`, `ui-forms`, `ui-display`, `helmet` (modulepreload) plus entry. Supabase is pulled in on `/` by the idle-mounted `HomepageQuickCallback` (`Hero.tsx` `useIdleMount`) and the `track-visitor` call — both fire during the Lighthouse trace, so its bytes count as "unused". Current budget: initial JS 106 KB gzip vs 174 KB ceiling — **already inside budget**. Recommendation: no bundle surgery. At most, delay `track-visitor` until first interaction. Low priority.

### D8 — Security headers (out of scope here)
Missing CSP, HSTS, COOP, frame-ancestors are edge/header concerns, not app code. Track as a separate workstream; no action in this plan.

---

## Prioritised implementation plan

### P0 (do first, independently)
1. **Restore `<title>` after hydration.**
   - Changes: `src/main.tsx` cleanup selector excludes `title`; optionally `scripts/vite-plugin-prerender.mjs` stops stamping `data-prerender` on `<title>`.
   - Does NOT change: prerender output, route metadata, canonical/description handling, SEO architecture, routing, design.
   - Safe because: the duplicate-meta problem was about description/canonical/og, which Helmet re-creates as fresh nodes; the title is a single node Helmet owns after hydration.
   - Validation: headless check on `/`, `/airport-transfers`, `/routes`, `/sri-city` — exactly one `<title>` at t=0 and t=6 s, and its text equals the route title. `bun run build` audits stay green.
   - Rollback: revert one selector line.
2. **TTFB verification (no code).** Trace redirect hops for `http://`, `www.`, trailing-slash variants and check edge cache headers on HTML. Report only.

### P1
3. **Disable the Lovable badge** (publish setting) → removes the gpteng font, the third origin, and ~131 KiB from the critical chain. Re-run PSI before doing anything else. Rollback: re-enable the toggle.
4. **GTM idle fallback tuning** — only if step 3 does not clear the main-thread findings. Interaction trigger untouched, so conversions and attribution are unchanged.
5. **CLS instrumentation** — add a temporary `PerformanceObserver('layout-shift')` capture in a local run, identify the real shifting node, then decide. No design change without evidence.

### P2
6. Re-measure CSS render-blocking cost after P1; only then consider a critical-CSS split (high CLS risk historically — 1.16 — so treat as last resort).
7. Security headers (CSP/HSTS/COOP/frame-ancestors) as a separate ticket.

---

## Proposed Phase 1 implementation prompt (for separate approval)

> Implement P0 only. In `src/main.tsx`, change `cleanupPrerenderTags()` so it never removes a `<title>` element (keep removing prerender meta/link/body nodes). In `scripts/vite-plugin-prerender.mjs`, stop adding `data-prerender="1"` to the emitted `<title>` and to the runtime manifest's title update, leaving all other tags untouched. Do not modify routing, prerender coverage, hub links, schema, GTM, Supabase, booking, or styling. Validate with a headless check that `/`, `/airport-transfers`, `/routes` and `/sri-city` each expose exactly one `<title>` with the correct route text both at load and 6 s after hydration, and that `bun run build` passes all audits including perf budget and prerender validation. Separately report the redirect/cache-header trace for TTFB. No other changes.
