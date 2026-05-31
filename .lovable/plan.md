# SEO audit fix + Domain Authority lift

## What the audits actually caught

Both audit tools tripped on the **same real bug** — they aren't seeing a properly built page, they're seeing the runtime injector script as if it were content:

- **websiteseochecker**: `Title length: 0`, `Content: 23 words`, "Exact Keyword does NOT exist in Title / Description / H1". Their parser couldn't find a usable title at all.
- **SEOptimer**: Title Tag rendered as literal `'+esc(m.t)+'<\/title>');document.write(...` and flagged **"more than one H1"**.
- **SEOptimer GEO score**: "Reduce Rendered Content" — same root cause.

I verified on production (`curl https://cabschennai.in/`) — the raw HTML contains, **outside any executed script context the parsers honor**:

```html
<title>'+esc(m.t)+'        ← from injector string literal
<h1 ...>'+esc(m.h)+'       ← from injector string literal
<h1>City Cabs Chennai      ← real React H1 (after hydration)
```

That's the `scripts/vite-plugin-prerender.mjs` runtime `document.write` injector. Googlebot (which executes JS) is fine, but **every audit tool, AI crawler, social-preview bot, and Bingbot's text parser sees the broken string first**. That's why on-page audits score 23% and Domain Authority signals look weak even though we have ~450 indexed pages.

The SEOptimer audit also flagged: extra H1 on home, inline styles, plain-text email addresses. All originate from the same prerender block.

The Moz/Semrush Domain Authority score of 5 is a **separate problem** (only ~5 dofollow backlinks, all from `mambazham.in`) — see Section 2.

---

## Section 1 — Code fixes (this build)

### 1.1 Replace runtime `document.write` injector with build-time static HTML

Rewrite `scripts/vite-plugin-prerender.mjs` so that during `vite build` it **writes real per-route `dist/<route>/index.html` files** with the final `<title>`, `<meta name=description>`, canonical, OG/Twitter tags, and a single visible `<h1>` + intro paragraph baked into the HTML. No `document.write`, no `'+esc(m.t)+'` strings shipped to the browser.

Specifically:

- Remove the `injectorScript` and `bodyInjectorScript` blocks entirely.
- For every route in the manifest (homepage + all routes/locations/long-tail), emit a real HTML file with:
  - One `<title>` (real tag, real string)
  - One canonical, one og:url, one og:title, one og:description, one twitter:title, one twitter:description (no `data-prerender="1"` clutter)
  - One `<h1>` in a `<noscript>`-style content block that React's hero replaces on hydration via `document.getElementById('prerender-content')?.remove()` in `src/main.tsx` (run before `createRoot`).
- The visible React hero keeps its single `<h1>`. After removal of the prerender block on hydrate, total H1 = 1 for users; for crawlers without JS execution it's also 1 (just the prerendered one).
- Move the inline `style="…"` attributes on the prerender block into a single `.prerender-content { … }` class in `index.html`'s critical CSS — kills the "Inline Styles" finding.

### 1.2 Strengthen homepage `<title>` in `index.html`

Replace bare `<title>City Cabs Chennai</title>` with the homepage-metadata-standard title (≤60 chars, primary keywords up front):

```html
<title>City Cabs Chennai — Outstation, Airport & One-Way Drop Taxi</title>
```

This satisfies "Exact Keyword in Title" for `cabs`, `taxi`, `chennai`, `airport`, `outstation`, `one way drop taxi` — the exact cluster the audit tested.

### 1.3 Obfuscate plain-text emails

SEOptimer "Email Privacy" finding. In `index.html` head meta + the prerender block, replace `booking@cabschennai.in` strings with HTML-entity-encoded form (`&#98;&#111;&#111;...`) or a JS-assembled `mailto:` so scrapers can't harvest. Keep the visible "Email us" UI in components unchanged (React renders fine).

### 1.4 Validation step

Add a one-line check to `scripts/validate-sitemap.mjs` (or a new tiny `scripts/validate-prerender.mjs`) run in `prebuild`/`postbuild`:

- For every emitted `dist/**/index.html`, assert: exactly one `<title>`, exactly one `<h1>`, no occurrence of the string `esc(m.t)` or `document.write('<title`. Fail the build on regression.

### 1.5 Re-run the two audits after deploy

Both audits should immediately swing — title length 0 → ~55, H1 duplicate cleared, GEO "Reduce Rendered Content" cleared, websiteseochecker keyword-in-title/description/content/H1 all green.

---

## Section 2 — Domain Authority lift plan (deliverable, not code)

Moz DA 5 + Semrush AS 9 reflects **only 5 dofollow backlinks from 1 referring domain** (`mambazham.in`). On-page SEO doesn't move DA — backlinks do. This is a 60–90 day workstream, not a build step. I'll write the playbook to `MARKETING_CHECKLIST.md` as a tracked checklist:

**Quick wins (week 1, ~+10 referring domains)**

- JustDial, Sulekha, IndiaMART, Yellow Pages India, AskLaila, TradeIndia — free business listings with dofollow profile link.
- Google Business Profile, Bing Places, Apple Business Connect — verified NAP + website link.
- TripAdvisor, MakeMyTrip vendor profile, Yatra cab vendor, ixigo cabs.
- Wikidata entity for "City Cabs Chennai" linking to cabschennai.in.

**Niche / authority (week 2–4, ~+15 referring domains)**

- Tamil Nadu Tourism partner listing (TTDC vendor application).
- Krea University / IFMR / Sri City corporate-park supplier directories (you already serve them — ask for a vendor-page link). Memory note: 11-year relationship since 2015.
- Chennai Airport ground-transport partner / Yelagiri & Pondicherry hotel concierge link-swaps.
- Chamber of commerce (Hindustan Chamber, Madras Chamber) member listing.

**Content-led link earning (ongoing, monthly target +5 referring domains)**

- 1 guest post / month on TN travel blogs (Pondicherry weekend itinerary, Tirupati VIP darshan guide, Mahabalipuram day-trip) linking back to the matching route page.
- The embeddable fare-widget already on the roadmap (`mem://seo/backlink-strategy-fare-widget`) — ship v1 so partner hotels can embed it (dofollow back).
- HARO / Qwoted: respond to "Chennai mobility / EV / cab industry" media queries — 1 successful pitch = DA 60+ news link.

**Tracking**

- Use the Semrush connector (already configured) to pull `backlinks_overview` weekly into the admin dashboard. Surface DA + referring-domain delta on the existing Reports page. (Small code task — can ship in a follow-up build.)

Realistic trajectory: DA 5 → 15 in 60 days, → 25 in 6 months, given consistent execution. DA is logarithmic — getting to 15 is fast, 30+ takes sustained work.

---

## Files touched this build

- `scripts/vite-plugin-prerender.mjs` — rewrite: emit per-route static HTML, drop runtime `document.write`.
- `src/main.tsx` — remove `#prerender-content` before `createRoot` to prevent double H1 on hydration.
- `index.html` — strengthen homepage `<title>`, move prerender inline styles into a `.prerender-content` CSS class, entity-encode the visible booking email in head/meta.
- `scripts/validate-prerender.mjs` (new) — postbuild assertion: 1 title, 1 H1, no `esc(m.t)` string.
- `package.json` — wire the validator into `postbuild`.
- `MARKETING_CHECKLIST.md` — append the DA lift playbook with weekly checkboxes.

## Risk

Low for the code changes — prerender plugin is isolated, validator catches regressions, React hydration path unchanged. Zero risk for the backlink plan (it's a doc). The only behavior change end-users will notice is a brief flash of the prerendered H1 before React hydrates, identical to today.

## What I'm NOT doing in this build (and why)

- Facebook Pixel install — needs your call on whether to add ad tracking.
- YouTube subscriber growth — out of scope for a code change.
- Mobile PageSpeed — current score is already in the 90s per our own audit; SEOptimer flagged it "low priority". Skipping unless you see a real drop.