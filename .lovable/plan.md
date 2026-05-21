## Problem

Yes — right now the visitor counter counts **every** session that loads the Footer, including:

- Lovable preview (`id-preview--*.lovable.app`)
- Published Lovable sandbox (`chat-web-build.lovable.app`)
- `localhost` dev
- You browsing as admin
- Bots/crawlers (Googlebot, etc.)

`useVisitorCounter` fires `track-visitor` once per `sessionStorage` session with no host or bot filter, so build/QA visits inflate both **total** and **today** counts. That explains the jump you're seeing.

## Fix (frontend-only, no schema change)

Update `src/hooks/useVisitorCounter.tsx` so it only calls `increment` when **all** are true:

1. `window.location.hostname` is exactly `cabschennai.in` or `www.cabschennai.in` (skip `*.lovable.app`, `localhost`, `127.0.0.1`, IP previews).
2. `navigator.webdriver` is false (skips headless/Lighthouse/Puppeteer).
3. UA does not match `/(bot|crawler|spider|crawling|preview|lighthouse|headless|gtmetrix|pingdom|pagespeed)/i`.
4. User is not signed in as admin — check `supabase.auth.getSession()` + `has_role` (cheap: skip increment if any session exists with admin role; simpler heuristic: skip if pathname starts with `/admin`).

If any check fails, still call the `get` action so the Footer can **display** the count, but never `increment`.

Also add a `respectDoNotTrack` short-circuit (`navigator.doNotTrack === '1'` → display only).

## Optional: reset to a clean baseline

Since the current totals are polluted by ~weeks of preview/build traffic, offer two options at implementation time:

- **A. Keep current numbers** — just stop the bleed going forward.
- **B. Reset baseline** — one migration that sets `visitors.visit_count` to a realistic number (e.g. from GA4 Users for the same period) and truncates `daily_visitors`. I'll ask you for the GA4 number before running it.

## Files touched

- `src/hooks/useVisitorCounter.tsx` — add host/bot/admin/DNT gate around the `increment` call; `get` still runs so the Footer shows live numbers.

No edge function, schema, or RLS changes needed for the core fix.

## Out of scope

- Switching to GA4 as the live source (would require a server-side GA Data API integration and a new secret).
- Counting unique visitors via IP hash (privacy + needs edge function changes).
