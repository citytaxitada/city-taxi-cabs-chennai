# Analytics and Attribution Audit

## Instrumentation inventory — VERIFIED

| Layer | Implementation | Notes |
|---|---|---|
| GA4 | `G-7RMK0VW792`, injected in `index.html` by a deferred loader firing on first `pointerdown`/`keydown`/`scroll`/`touchstart`, or `requestIdleCallback`/5–6 s after `load` | Deliberate, for PageSpeed |
| Funnel events | `src/lib/funnelTelemetry.ts`, 3 call sites: `HeroBookingPanel`, `booking/BookingForm`, `HomepageQuickCallback` | pushes to `dataLayer` + `gtag` |
| Visitor counter | `supabase/functions/track-visitor` → `increment_visitor_count` / `increment_daily_visitor_count` RPCs | count only: no source, no page, no session |
| Lovable analytics | visitors / pageviews / sources / devices / countries | aggregate only |
| Server audit | `activity_logs` | booking lifecycle, not marketing |

## Lovable analytics evidence, 2026-08-02 → 2026-09-01 — VERIFIED

- 1,886 visitors, 2,699 pageviews, 1.43 pv/visit, 82% bounce, 76 s average session.
- Top pages: `/` 994, `/tariff` 402, `/airport-transfers` 64, `/corporate-cab-chennai` 50, `/blog` 49, `/contact` 41, `/routes` 34, `/chennai-to-tirupati-taxi` 27.
- Sources: **Direct 1,350**, google.com 574, trends.glance.com 290, bing.com 68, youtube.com 45, newsbytesapp.com 41, contents.lsmagazineimg.com 28, atlas.taboolanews.com 25, duckduckgo.com 11, `com.google.android.googlequicksearchbox` 11.
- Devices: mobile 1,393 / desktop 1,251 / tablet 9.
- Countries: IN 1,366, **US 752, CN 372**, RU 11, GB 10.

### Readings

1. **Direct is the largest bucket (≈50%).** Direct is where referrer-less traffic lands — which
   includes most AI-surface referrals, app clicks and GBP taps. It is therefore the *bucket that
   would hide AI traffic*, and it is currently un-decomposable. INFERRED, not proof of AI traffic.
2. **trends.glance.com (290), newsbytesapp.com, lsmagazineimg.com, atlas.taboolanews.com** are
   content-feed/adtech surfaces, not customer intent. Combined with US 752 + CN 372 against a
   Chennai-only service and an 82% bounce rate, a material share of the visitor total is
   **non-customer traffic**. Traffic totals are therefore not a demand metric today.
3. `com.google.android.googlequicksearchbox` (11) is Google app traffic — the closest observable
   proxy to an assistant/answer surface, but far too small and too coarse to attribute.

## Capture gaps — VERIFIED by code read

| Signal | Captured? | Evidence |
|---|---|---|
| UTM parameters | **No** — no `utm_` parsing anywhere in `src/` | grep |
| `document.referrer` | **No** — never read | grep |
| Landing page (first page of session) | **No** first-party capture; GA4 session-scoped only | code read |
| Device on the lead record | No | schema, per `marketing-sales-funnel-v1.0` |
| Client/session id shared with a booking | **No — the join key does not exist** | `attribution-audit.md` (funnel v1.0) |
| CTA clicks (`tel:`, `wa.me`, chatbot open, voice open, contact submit) | **No events at all** | `tracking-audit.md` (funnel v1.0) |
| GA4 conversion/purchase event with value | No | grep, funnel v1.0 |
| `funnel_quote_shown` | Declared in the type union, **never fired** | `funnelTelemetry.ts` + grep |

## Tracking-integrity defects — OBSERVED, re-verified

1. **Pre-GA4 event loss.** `trackFunnel` pushes only `if (Array.isArray(window.dataLayer))`. Before
   the deferred loader runs, `dataLayer` is undefined and the event is **silently dropped, not
   queued**. Every `funnel_*` total under-reports by an unknown amount. P1.
2. **Two disagreeing traffic numbers.** The server-side visitor counter and client-side GA4 count
   differently, and neither is labelled authoritative. P2.
3. **Client-only success event.** `funnel_booking_succeeded` fires client-side only, so GA4 and the
   database can never reconcile. P2.

## Conclusion

Analytics answers *how much traffic* at an aggregate level. It cannot answer *which source produced
which lead*, because no source field is captured at the point of conversion and no identifier is
shared between the analytics session and the booking row.
