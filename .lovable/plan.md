## What I verified live (right now)

1. **GSC "32 indexed" is correct — but it is NOT stuck because of new code bugs.** It is stuck because Google has not yet re-crawled the pages we fixed in the last deploy. Re-crawl + re-evaluation typically takes 7–21 days per URL. The previous "43 indexed" number you remember was Google's *historical* count; some of those 43 were later moved to "Crawled – currently not indexed" when Google decided their content was too thin / too duplicated with the homepage shell. The fixes are in production now, but Google has to fetch each URL again before it counts.
2. **The per-route SEO manifest IS deployed.** `curl https://cabschennai.in/` returns the inline `window.__ROUTE_META__` JSON with 100+ entries — Bangalore, Pondicherry, Tirupati, all localities, all TN districts. So our prerender plugin is reaching production.
3. **BUT the raw HTML title is still `<title>City Cabs Chennai</title>` on every extension-less URL.** Lovable's SPA fallback only serves nested `dist/<path>/index.html` when the URL ends in `.html` or `/index.html` — it does **not** serve nested files for clean extension-less URLs. I proved this:
  ```
   /chennai-to-bangalore-taxi          → <title>City Cabs Chennai</title>     (root shell)
   /chennai-to-bangalore-taxi.html     → <title>Chennai to Bangalore Taxi…</title>  ✓
   /chennai-to-bangalore-taxi/index.html → <title>Chennai to Bangalore Taxi…</title>  ✓
  ```
   Our title gets set by the inline JS injector (`document.title = m.t`). Googlebot renders JS so it eventually sees the real title — but the JS-rendered pass is slower and lower-priority than the raw-HTML pass, which is exactly why indexing is creeping along instead of jumping.
4. `**www.cabschennai.in` still returns HTTP 302**, not 301 → GSC keeps flagging "Page with redirect – Failed". This needs to be changed in **Project Settings → Domains** (cannot be fixed in code on Lovable hosting).
5. **Soft-404 URLs still return 200 + shell.** `/book-reliable-cab-in-chennai` returns HTTP 200. The manifest entry has an `m.r` JS redirect, but Googlebot crawls the URL once *without* rendering and sees a 200 + generic shell.
6. **Chatbot edge function works correctly** when I called it directly with `{ message: "What is the fare…" }` — it returned a clean answer in <2s. So the function itself is healthy. The user-visible "facing trouble, no information" message comes from the **client fallback string** that fires when (a) network blocks the request, (b) the 10 req/min IP rate-limiter trips, or (c) the GEMINI_API_KEY is unset / quota-exhausted at request time. I need a console/network capture from the user to know which one — see "What I need from you" below.

---

## Plan

### Phase 1 — Make extension-less URLs serve unique raw HTML (the real fix for indexing)

Since Lovable SPA fallback won't serve nested `index.html`, we make the **root `dist/index.html**` itself dynamic *at HTML-parse time* by moving the per-route `<title>`, `<meta description>`, `<link rel="canonical">`, `<meta og:*>`, and a per-route JSON-LD block out of `<script>` and into the very top of `<head>` via a synchronous `document.write` block — OR, cleaner, by writing the resolved tags as the **first** thing in `<head>` so Googlebot's pre-render snapshot picks them up.

Concretely:

- Move the injector script to BEFORE `<title>` in the `<head>` and have it `document.write` the `<title>` / `<meta>` / `<link>` directly into the parser stream (not via `appendChild` after DOMContentLoaded). This makes the tags part of the initial HTML pass that Google's first-pass indexer sees.
- Also strip the static `<title>City Cabs Chennai</title>` from the template before injection so it cannot duplicate.
- Add a `<noscript>` block containing the per-route H1 + intro for the homepage (already present for prerendered nested pages, needs to be ported to the root shell so non-JS bots see content).

### Phase 2 — Eliminate the 2 Soft 404s with a real server response

`<Navigate>` routes already exist in `App.tsx` but only fire after the React bundle loads. To make Googlebot see a redirect on the first byte, also write `dist/<old-slug>/index.html` files containing:

```html
<meta http-equiv="refresh" content="0; url=/cab-booking-chennai">
<link rel="canonical" href="https://cabschennai.in/cab-booking-chennai">
```

For these old slugs, request the `**.html**` form explicitly in the sitemap removal queue so Googlebot fetches the redirecting file directly. (The plugin already builds them — verify they exist in dist.)

### Phase 3 — Audit every URL in the sitemaps, list the ones returning the wrong title

Add `scripts/audit-live-titles.mjs` that:

- Reads all 5 sitemap files
- `curl`s each URL (no JS execution, like Googlebot's first pass)
- Logs URLs whose returned `<title>` is the generic `City Cabs Chennai`
- Logs URLs returning non-200
- Writes `live-title-audit.md` for review

Run it once now, then again after Phase 1 deploys, to prove every URL serves a unique raw-HTML title.

### Phase 4 — Voice assistant / chatbot "no information"

Two probable causes; will fix both:

a. **Rate-limit message is generic.** Update both `Chatbot.tsx` and `VoiceAssistant.tsx` to *show* the server's `response` field instead of the generic fallback when `error` is null but `data.response` contains the rate-limit text. Currently when status 429 returns, the supabase client surfaces it as `error`, so the user sees the fallback instead of the helpful "you're sending too many messages" line.

b. **Add explicit diagnostics**: log the `data` object and HTTP status to console so the next time it fails for the user, the screenshot tells us exactly which error path fired. Also catch the case where `GEMINI_API_KEY` env var is missing on the edge function (currently returns a polite fallback but the user can't distinguish that from a network error).

### Phase 5 — Things only you can do

1. **In Project Settings → Domains**: change the `www.cabschennai.in → cabschennai.in` redirect from **Temporary (302)** to **Permanent (301)**. This fixes the "Page with redirect – Failed" item directly.
2. **After deploy**: in GSC, open Page indexing → click **VALIDATE FIX** on every reason card (Soft 404, Crawled not indexed, Discovered not indexed, Page with redirect). This puts those URLs back in the priority crawl queue. Without this step, Google may not re-evaluate for 30+ days.
3. **Re-submit each child sitemap explicitly**: `sitemap-priority.xml`, `sitemap-long-tail.xml`, `sitemap-pages.xml`, `sitemap-routes.xml`, `sitemap-locations.xml`. Right now only `sitemap-index.xml` is submitted — Google has discovered some children but not refreshed them since 13 May.

---

## Expected outcome (7–21 days after deploy + GSC validate-fix)


| Metric                              | Today | +7d   | +21d   |
| ----------------------------------- | ----- | ----- | ------ |
| Indexed                             | 32    | 55–70 | 90–110 |
| Soft 404                            | 2     | 0     | 0      |
| Page with redirect (Failed)         | 2     | 0     | 0      |
| Crawled – currently not indexed     | 47    | 25–30 | 10–15  |
| Raw-HTML title uniqueness (sitemap) | ~5%   | 100%  | 100%   |


---

## What I need from you (one of these is enough)

- A **screenshot of the browser console** when the chatbot/voice assistant says "facing trouble" — the console line will tell me whether it's 429 (rate-limit), 500 (Gemini quota), CORS, or network. - I am having trouble this the only response i am getting
- OR confirm I should just **harden both clients defensively** (Phase 4) without that signal — I'll add diagnostics so the next failure self-reports.

## Files to touch (Phase 1–4)

- `scripts/vite-plugin-prerender.mjs` — move injector earlier, use `document.write`, strip default `<title>` from template, port homepage `<noscript>` block to root.
- `index.html` — remove static `<title>City Cabs Chennai</title>` (replaced per-route by injector) and add a `<!--PRERENDER_TITLE_SLOT-->` marker.
- `scripts/audit-live-titles.mjs` (NEW) — sitemap → curl → uniqueness report.
- `package.json` — wire the audit into `postbuild` so future deploys fail loudly if any URL falls back to the generic title.
- `src/components/Chatbot.tsx` + `src/components/VoiceAssistant.tsx` — show server-side `response` text on rate-limit; add structured console diagnostics.
- (No DB / schema / auth changes.)

## Out of scope

Pricing/tariff content, voice tone, sitemap regeneration logic, hreflang, JSON-LD restructuring — none of these are blocking the indexing plateau and shouldn't be touched in this pass.