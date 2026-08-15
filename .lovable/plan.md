# Performance Root-Cause Fix — measured, minimal change set

Measurement is done. Below are the actual numbers from a headless `PerformanceObserver('layout-shift')` run plus a geometry trace, not assumptions. Approve to implement (I am still in plan mode, so no code has been changed).

## Done already (no code): Lovable badge

`hide_badge` was `false`; it is now set to **true** via the supported publish setting. Classification: **C — Lovable hosting/publishing controlled**. The `#lovable-badge` block and the 131 KiB `cdn.gpteng.co/.../CameraPlainVariable.woff2` are injected at serve time, so this removes them from the critical path on the next publish. No CSS hiding, no replacement, no typography change.

## Measured CLS — before

Mobile 360x800, 4x CPU: **CLS 0.1553** (2 shifts)
- 0.0990 @2502 ms — `div#booking`
- 0.0563 @2138 ms — `section#home`

Desktop 1350x940: **CLS 0.0724** (2 shifts)
- 0.0372 @985 ms — `div#booking`
- 0.0352 @829 ms — `section#home`

CookieConsent produced **zero** shifts in either run — the Lighthouse attribution was regional, as suspected. No change to CookieConsent.

## Confirmed causes (geometry trace)

1. **`section#home` shift** — `PageStickyNav` mounts on hydration directly under the header and pushes the whole hero down. Traced: `section#home` top 65 → 114 px (+49). The static hero reserves the 4 rem header but nothing for this sub-nav. Measured nav height: 49 px mobile, 51 px ≥768 px.
2. **`div#booking` shift** — `HomepageQuickCallback` idle-mounts in flow *above* the booking panel and pushes it down. Traced: `#booking` top 628 → 970 px at ~2.7 s. Measured widget card height: 331 px mobile, 131 px ≥768 px (plus its own `mb-3`).
3. Secondary: `BookingPanelSkeleton` reserves 680/460 px while the real panel measures 683 px mobile, 562 px at 768 px, 578 px at 1350 px — the desktop gap contributes to the `#booking` shift.

## The fix (2 files)

**`index.html`** — inside the existing inline critical CSS and static hero only:
- add a `.ph-stickynav` placeholder (49 px, 51 px ≥768 px, same bottom border) and one `<div class="ph-stickynav" aria-hidden="true">` between the existing header placeholder and `.ph-hero`;
- correct the existing `.ph-booking` reservation to the measured panel heights (683 / 562 / 578) instead of the stale 680 / 460.

**`src/components/Hero.tsx`** — two changes:
- wrap the idle-mounted `HomepageQuickCallback` in a flex container that reserves its measured height (`min-h-[343px] md:min-h-[143px]`) from first paint, so the idle mount fills reserved space instead of pushing the booking panel down. Flex container prevents margin collapse; the idle mount itself is unchanged, so Supabase stays off the critical path;
- update `BookingPanelSkeleton` min-heights to the measured 683 / 562 / 578.

Nothing else changes: no CookieConsent change, no GTM/gtag change (single loader confirmed — verdict: not duplicated), no CSS extraction, no bundle work, no forced-reflow refactor, no design/SEO/booking/schema/route changes.

## Validation

1. Re-run the identical layout-shift observer at both viewports; target desktop < 0.1 and a large mobile reduction.
2. `bun run build` with the existing audit suite (expect 21/21, perf budget within limits).
3. Headless booking smoke test — panel renders, fields interactive, quick-callback still mounts.
4. One focused performance measurement against the 15 Aug 2026 baseline.

Final report will cover files changed, badge setting, before/after observer numbers and shifting nodes, mobile/desktop FCP-LCP-CLS-TBT, LCP render delay, whether the 131 KiB font is gone, the GTM verdict, booking test, audits, and what was deliberately left alone.
