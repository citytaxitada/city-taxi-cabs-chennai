# Performance Root-Cause Fix — Mobile + Desktop (minimal change set)

Evidence gathered from the current source before writing this plan: `index.html` (critical CSS, static hero, GA loader), `src/components/Hero.tsx`, `src/components/CookieConsent.tsx`, `src/components/DeferredProviders.tsx`, `src/index.css`, `scripts/vite-plugin-prerender.mjs`, and the publish badge setting.

## Root cause 1 — GPTeng badge font (131 KiB)

Verified: `hide_badge` is currently `false` in the project's publish settings. The `CameraPlainVariable.woff2` request and the `#lovable-badge` style block are injected by Lovable at serve time — they exist nowhere in the repo or in `dist/`.

Classification: **C — Lovable hosting/publishing controlled**, and it *is* switchable from the supported publish setting.

Action: flip the badge visibility setting off. No code, no CSS hiding, no substitute badge. Reversible at any time.

## Root cause 2 — CLS (P0)

Confirmed facts:
- `CookieConsent` is `position: fixed` and its `animate-slide-up` keyframes animate only `opacity` + `transform: translateY` (`src/index.css` line 118). Transform/opacity animations on a fixed element cannot produce a layout shift. The Lighthouse attribution to Cookie Consent is therefore almost certainly a *region* attribution for a shift happening in the same frame — not the banner itself.
- The real geometry risk is the hero swap: `#static-home-hero` inside `#root` is wiped when `createRoot(...).render()` commits. The static block reserves height with hand-tuned constants — `.ph-hero` padding-top `5.125rem` (mobile) / `7rem` (desktop) and `.ph-booking { margin-top: 25rem; min-height: 680px }` (desktop `20rem` / `460px`) — while the hydrated `Hero.tsx` renders header + H1 + intro + `HeroValueStrip` + quick-link nav + `BookingPanelSkeleton`. Those two heights are maintained by hand and can drift.

Because the exact shifting node is not yet measured, step 1 is measurement, not editing:

1. Run a local headless capture on `/` at both mobile (360x800, 4x CPU throttle) and desktop viewports with a `PerformanceObserver('layout-shift')` that records each shift's value and the `node` of every source. Output the ranked list of actual shifting elements.
2. Fix only what that list names. Expected fixes, in order of likelihood:
   - Align the static-hero reserved geometry with the hydrated hero: measure the hydrated hero's real height at both breakpoints and set `.ph-hero` / `.ph-booking` reservations from those numbers (pure CSS constants in the existing inline critical block — no design change).
   - If the value strip / quick-link nav is the shifting region, add its equivalent reserved box to the static hero markup so pre- and post-hydration DOM occupy the same height.
   - If the observer genuinely attributes a shift to `CookieConsent`, delay its mount to the same idle window the other deferred UI uses (it already sits behind `DeferredProviders`) — no removal, no design change.

Success gate: re-run the same observer and require desktop CLS well below 0.1 and a large mobile reduction, verified from the observer numbers rather than the Lighthouse score.

## Root cause 3 — GTM / gtag

Verified: exactly **one** gtag loader exists in the whole codebase — the inline IIFE at `index.html` line ~186, guarded by a `loaded` flag, attached once via interaction listeners plus a `requestIdleCallback(load, {timeout: 6000})` fallback on `load`. `src/lib/funnelTelemetry.ts` only calls `gtag('event', ...)`; it never injects a script. There is no GTM container, and the measurement ID is configured exactly once.

Conclusion: **not a genuine duplicate initialization.** The two `/gtag/js?id=...` entries in the Lighthouse trace are the tag script plus Google's own follow-on request from the same origin. No code change; this will be reported, not "fixed".

Only optional tweak, applied *only if* the post-P0 trace still shows GTM on the measured critical path: raise the idle fallback timeout so it lands outside the Lighthouse trace window. The interaction trigger stays untouched, so every booking path still fires analytics.

## Root cause 4 — LCP render delay

The LCP paragraph is already in the HTML response, so the delay is paint-blocking, not DOM construction. The two measured blockers on that chain are (a) the gpteng font origin from root cause 1 and (b) the hydration frame that also produces the shift from root cause 2. Both are addressed above. No bundle surgery, no CSS extraction, no new lazy boundaries in this pass — re-measure after P0 and only then decide.

## Root cause 5 — forced reflow (49 ms)

Read-back after write inside React/ui-display during hydration. It will be re-checked in the post-fix trace. If it is not on the LCP/CLS path it stays as-is — the expected gain does not justify refactoring vendor-adjacent code.

## CSS

No action in this pass. Revisit only if the post-P0 trace proves the 18.7 KiB stylesheet is still materially delaying FCP/LCP.

## Files expected to change

- `index.html` — only the numeric height constants inside the existing inline critical CSS block (and, if the observer requires it, one reserved placeholder div in the static hero).
- `src/components/CookieConsent.tsx` or `src/components/DeferredProviders.tsx` — only if the observer attributes a real shift to the banner.
- Publish setting: badge visibility off.

Nothing else. No new dependencies, no new abstractions, no route/SEO/schema/booking/pricing/content changes.

## Validation

- Layout-shift observer before/after on `/` at mobile and desktop.
- One `bun run build` with the existing 21 audit guards (perf budget, prerender validation, link graph).
- One headless booking smoke check: booking panel renders, form fields interactive.
- One focused performance measurement compared against the 15 Aug 2026 baseline — a single pass, not repeated PSI cycles.

Final report will cover: files changed, setting changed, confirmed root cause per issue, mobile/desktop FCP-LCP-CLS-TBT before/after, LCP render delay before/after, whether the 131 KiB font is gone, the GTM duplication verdict, booking test result, audit status, and anything deliberately left alone.
