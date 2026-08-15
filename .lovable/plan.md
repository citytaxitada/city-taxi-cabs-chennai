# Mobile Critical-Path Investigation — Evidence Report + One Proposed Change

Investigation only so far. No source file has been modified.

## 1. How this was measured

One controlled headless run against production `https://cabschennai.in/`, Pixel-5 viewport (390x844, DPR 3), 4x CPU throttling, ~1.6 Mbps / 150 ms RTT, with `PerformanceObserver` for LCP and long tasks plus the full resource timeline.

Result (lab, mobile emulation):

| Metric | Value |
|---|---|
| TTFB | 221 ms |
| FCP | 1096 ms |
| LCP | 1096 ms (hero `<p>`, no image) |
| DOMContentLoaded | 1248 ms |
| Long tasks after paint | 314, 76, 102, 69, 70, 186, 133 ms (~950 ms total) |

## 2. The stated hypothesis is disproven

`HomepageQuickCallback → Supabase → track-visitor` does **not** affect mobile FCP or LCP.

Evidence from the resource timeline:

```text
FCP / LCP                       1096 ms
app entry index-*.js  starts    1249 ms   (after paint)
HomepageQuickCallback  starts   2233 ms
supabase chunk (54 KB) starts   2236 ms → ends 3955 ms
```

Supabase is requested ~1.14 s *after* the LCP paint, because the callback widget is already gated behind `useIdleMount` in `src/components/Hero.tsx` and the visitor counter is already gated behind a post-paint flag in `src/components/Footer.tsx` with a dynamic client import in `src/hooks/useVisitorCounter.tsx`. `track-visitor` is not even called on non-production hostnames and is localStorage-capped once per day.

Conclusion: deferring visitor tracking further would produce **no** FCP/LCP improvement and only a marginal, unmeasurable TBT effect. Recommendation: leave Supabase, the callback widget and visitor tracking unchanged.

## 3. Field TTFB is out of scope, as instructed

Lab origin TTFB measured 221 ms here (65–85 ms unthrottled previously). The 3.1 s field TTFB is a CDN/cache/redirect matter, not application code. Field FCP 3.7 s ≈ 3.1 s TTFB + ~0.6 s render, so most of the mobile field gap is that one number.

## 4. The next proven bottleneck

`/prerender-manifest.js` — **284 KB uncompressed, ~37 KB over the wire** — is the only external script in `<head>`, tagged `defer`.

Measured behaviour on mobile:

- Requested at 294 ms, still downloading at **1217 ms** — it occupies the constrained mobile bandwidth for the entire FCP window, in parallel with `react-vendor` (58 KB), the 18 KB CSS and four modulepreloads.
- Deferred scripts execute **before** DOMContentLoaded, so its 284 KB parse+execute sits between download completion (1217 ms) and DCL (1248 ms); the app entry chunk only starts at 1249 ms.

Why it is safe to move off the FCP window (from the plugin's own documented reasoning in `scripts/vite-plugin-prerender.mjs`): on `/` the static `<title>`/canonical in `dist/index.html` are already correct, so the injector rewrites nothing. Every indexed route has its own prerendered `dist/<route>/index.html`. The script only matters for the SPA-fallback case of unknown URLs, which are `noindex`.

## 5. Proposed single controlled change

**Hypothesis:** loading `/prerender-manifest.js` after first paint instead of during it improves mobile FCP/LCP by freeing bandwidth in the 294–1217 ms window, with no SEO effect.

**Change (one line, in one file):** in `scripts/vite-plugin-prerender.mjs`, replace the injected tag

```html
<script defer src="/prerender-manifest.js"></script>
```

with a tiny inline loader that appends the same script after the `load` event (idle callback, timeout fallback). Same file, same behaviour, later timing. Nothing else changes — not the manifest content, not routes, canonicals, schema, prerender documents, hero geometry or booking.

- Expected improvement: mobile FCP/LCP earlier by roughly 150–350 ms in lab; TBT reduced by the manifest's parse task.
- Regression risk: low. Only risk is the SPA-fallback metadata rewrite for unknown/noindex URLs running slightly later; redirect entries (`m.r`) would also fire post-load. If the validation shows any prerender/SEO audit failure, the change is reverted in full.
- Files that would change: `scripts/vite-plugin-prerender.mjs` only.

**Pre-implementation experiment (no source change):** copy `dist/` to a temp directory, patch the tag in the copy only, serve both copies locally, and measure each three times under identical mobile throttling. Implement only if the copy is measurably faster; otherwise report and move to the next candidate.

## 6. Validation gate

After implementation: one build + full audit suite run (21 audits, including `validate-prerender`), then one mobile and one desktop measurement compared against the protected baseline (Desktop 95 / FCP 0.3 / LCP 0.7 / CLS 0 / TBT 150; mobile CLS 0). Any CLS, desktop, LCP/FCP/TBT, booking, analytics or SEO regression triggers a full revert.

## 7. Honest ceiling statement

With CLS at 0 and lab FCP/LCP already ~1.1 s, the remaining mobile field gap is dominated by the 3.1 s field TTFB, which cannot be fixed from React or application code. Even a perfect application will not reach mobile 95 while field TTFB stays at 3.1 s; that requires HTML edge caching at the hosting/CDN layer. The change above is the largest remaining *application-side* lever.
