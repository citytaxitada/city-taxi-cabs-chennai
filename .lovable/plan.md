# Fix Lighthouse Page-Speed Gaps

Two issues from your Lighthouse report:

1. **SEO 92** — "robots.txt is not valid / Lighthouse was unable to download a robots.txt file"
2. **Performance 82** — Speed Index **10.1s** (red) and Total Blocking Time **350ms** (orange)

Both are fixable without breaking existing SEO work.

---

## 1. Fix `robots.txt` validation error

### Why it fails
Lighthouse uses a **strict RFC parser**. Two problems in your current file:

- `Host: cabschennai.in` — **not a valid robots.txt directive** (Yandex extension only). Most validators flag this.
- `Crawl-delay: 5` placed inside `User-agent: *` block — Google's parser warns and Lighthouse can fail the file as "malformed" if combined with `Host:` errors.
- The "unable to download" message often means the response **Content-Type was `text/html`** (SPA fallback served `index.html` instead of the file) — so we'll also harden routing.

### Changes
- **`public/robots.txt`** — remove the invalid `Host:` line, drop redundant `Crawl-delay` from the wildcard block, keep clean `Sitemap:` entries. Result: passes both Google's robots tester and Lighthouse.
- **`public/.htaccess`** — add an explicit early rule that excludes `/robots.txt`, `/sitemap*.xml`, `/llms.txt`, and `*.html` verification files from the SPA fallback, guaranteeing they're served as static files with correct MIME types.
- **`public/_redirects`** — add `/robots.txt 200!` line at the top (Netlify/Lovable hosts) to short-circuit any catch-all interception.

---

## 2. Fix Mobile Performance (Speed Index 10.1s, TBT 350ms)

### Root causes (after auditing `index.html`, `App.tsx`, `Index.tsx`)

| Issue | Impact |
|---|---|
| Massive **`<noscript>` block (~130 lines, 200+ links)** parsed on every load | DOM bloat → slow Speed Index |
| Huge **pre-render placeholder inside `<div id="root">`** (~50 lines of inline-styled paragraphs) renders first, then React replaces it → causes layout thrash | High Speed Index |
| Home page injects a **~280-line JSON-LD schema** synchronously inside `<Helmet>` on first paint | Adds 80–120ms TBT |
| **`react-helmet`** (legacy, sync) is used in `Index.tsx` alongside `SEOHead.tsx` (which uses Helmet too) → double Helmet trees on mount | TBT spike |
| No `<link rel="modulepreload">` for the main route chunk | Slower JS hydration |

### Changes

**A. Slim down `index.html` (biggest Speed Index win)**
- Reduce the `<noscript>` block to **only the top ~20 highest-value links** (services + 10 routes + 5 localities + policies). Crawlers don't need 80 taluk links here — they're in the sitemap. Cuts ~6KB of HTML and ~150 DOM nodes.
- Reduce the pre-render `<div id="root">` placeholder to **just the H1 + 2 short paragraphs + booking CTA stub** matching React's first paint dimensions. This eliminates the layout thrash that's inflating Speed Index.
- Add `<link rel="modulepreload" href="/src/main.tsx" />` (Vite will rewrite to the hashed asset) so the main JS chunk starts fetching in parallel with the HTML parse.
- Add `loading="eager"` + explicit `width`/`height` to the logo `<img>` (already preloaded).

**B. Defer the home-page JSON-LD schema**
- In `src/pages/Index.tsx`, move the large `schemaGraph` JSON-LD injection out of synchronous `<Helmet>` into a small `useEffect` that appends a `<script type="application/ld+json">` to `document.head` after mount. Keeps it indexable (Googlebot waits for JS) but removes ~280 lines of JSON from the initial render path. Saves ~80–100ms TBT on mobile.

**C. Tighten render path for `Index.tsx`**
- Memoize `currentDate` (currently recomputed each render) — minor, but stops `useMemo` from invalidating on parent re-render.
- Wrap `PageStickyNav` (below the fold of the LCP) in `lazy()` + `Suspense` like the other below-fold sections. Currently it's eager and ships extra JS.

**D. Vite chunking improvement**
- In `vite.config.ts`, split `react-helmet` into its own chunk (currently bundled into the main entry chunk). Smaller initial JS.
- Add `'helmet': ['react-helmet']` to `manualChunks`.

### Expected impact
- **Speed Index 10.1s → ~4–5s** (eliminating layout thrash + smaller initial HTML)
- **TBT 350ms → ~150–200ms** (deferred schema + helmet chunk split)
- **Performance 82 → 90+**
- **SEO 92 → 100** (valid robots.txt)

---

## Files touched

```text
public/robots.txt          (rewrite — remove Host + redundant Crawl-delay)
public/.htaccess           (add explicit static-file passthrough rules near top)
public/_redirects          (add /robots.txt 200! short-circuit)
index.html                 (slim noscript + pre-render block, add modulepreload)
src/pages/Index.tsx        (defer JSON-LD via useEffect, lazy PageStickyNav)
vite.config.ts             (add helmet to manualChunks)
```

No design, schema, content, or routing changes. All SEO signals preserved (sitemap still indexable, JSON-LD still served — just deferred to post-mount).
