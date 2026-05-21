
## 1. Sitemap audit & rebuild

### Findings vs current `scripts/generate-sitemaps.mjs`

Routes in `src/App.tsx` that are **missing from the sitemap**:
- Policy/trust pages: `/privacy-policy`, `/terms-conditions`, `/cancellation-policy`, `/refund-policy`, `/delivery-policy`, `/best-practices`, `/data-deletion`
- `/sitemap` (the HTML sitemap hub)
- Tamil Nadu **taluk** URLs: DB has 352 active `tn_locations`, but generator only emits 15 district roots. ~314 deep `/tamil-nadu/:district/:taluk` URLs are never advertised — direct cause of "Discovered – not indexed" for the TN hub.

URLs in sitemap that should **NOT be there**:
- `/chennai-to-tirupati-cab` (App.tsx now 301-redirects it to `/chennai-to-tirupati-taxi`) — currently emitted in `generate-sitemap-index` edge fn route list (stale).
- The `generate-sitemap-index` edge function uses an outdated hardcoded list and a different `/sitemap-*.xml` naming scheme than the static generator. It's not wired into the live sitemap-index but is misleading — align or delete.

Routes correctly excluded (keep excluded): `/auth`, `/admin*`, `/reports`, `/review`, `*` (NotFound), `/dd6a0…txt`, `/sullurpet` (alias of `/sullurupeta`), `/chennai-to-tirupati-cab` (redirect).

### Changes to `scripts/generate-sitemaps.mjs`

1. **Add policy pages** to the `pages[]` array at priority `0.3`, `changefreq: yearly` (per `sitemap-robots` convention for legal pages):
   `/privacy-policy`, `/terms-conditions`, `/cancellation-policy`, `/refund-policy`, `/delivery-policy`, `/best-practices`, `/data-deletion`.
2. **Add `/sitemap`** at priority `0.4`, `changefreq: monthly`.
3. **Pull TN taluks from the database** at build time:
   - New step reads `tn_locations` via the Supabase REST endpoint using the publishable anon key (already in `.env` as `VITE_SUPABASE_PUBLISHABLE_KEY`). Filters: `is_active=true`. Skips rows where `taluk` slug == `district` slug (already enforced by the edge fn — replicate the filter).
   - Emits `/tamil-nadu/{district}` for the 15 keep-list districts (unchanged) **plus** `/tamil-nadu/{slug}` for every active taluk row whose slug contains a `/`. Priority `0.5`, `changefreq: monthly`.
   - On network failure, fall back to the current static district list and log a warning so the build never breaks.
4. **Update `PRIORITY_PATHS`** to include any policy/route pages that GSC's latest "Indexed" export shows as already indexed (verified from the existing `indexing-audit.md`). Keep ≤ 40 URLs.
5. **Refresh lastmod** for any group that gained URLs so Google re-crawls.
6. After regenerate, `scripts/audit-sitemap-canonicals.mjs` is rerun via `prebuild` (already wired) to confirm every sitemap URL matches its on-page canonical.

### Changes to other sitemap files

- Delete or rewrite `supabase/functions/generate-sitemap-index/index.ts` so it serves the **same** XML as the static `public/sitemap-index.xml` (or remove the function entirely — it's not used by `robots.txt` and contradicts the source of truth).
- `public/robots.txt` already references the single `sitemap-index.xml` — no change.
- `public/sitemap.xml` is auto-mirrored from `sitemap-index.xml` by the generator — no change.

### Verification

- Run `node scripts/generate-sitemaps.mjs` then `node scripts/validate-sitemap.mjs` and `node scripts/audit-sitemap-canonicals.mjs`.
- Spot-check: each sitemap URL returns 200, has a `<link rel="canonical">` pointing to itself, and no policy/taluk URL is missing.
- Total URL count expected: ~30 pages + ~48 routes + 30 localities + ~315 TN (districts + taluks) ≈ **420 URLs** (up from current ~190).

## 2. Knowledge center — chatbot

Rewrite `KNOWLEDGE_BASE` in `supabase/functions/chatbot/index.ts` so it mirrors the **actual live site map** (updated header to today's date):

- **Add missing service pages** with full URL + 1-line description: `/outstation-taxi-chennai`, `/one-way-cab-chennai`, `/round-trip-taxi-chennai`, `/tempo-traveller-chennai`, `/corporate-cab-chennai`, `/night-taxi-chennai`, `/wedding-car-hire-chennai`, `/cab-booking-chennai`, `/sri-city`, `/sri-city-corporate-cab`, `/sullurupeta`, `/data-deletion`, `/sitemap`.
- **Add the 48 routes** programmatically: include the canonical `/chennai-to-{dest}-taxi` URL for every entry in `allRoutes.ts` (generated at function build time as a const list, no runtime DB call).
- **Add the 30 Chennai localities** by slug from `chennaiLocalities.ts` with their `/chennai/{slug}` URL.
- **Add the TN hub** with note that 350+ taluks are reachable at `/tamil-nadu/{district}/{taluk}`.
- Keep pricing / vehicle / fleet sections (already accurate per memory).
- Bump header comment to `Updated <today>` so cache busts.

(All changes are in one file; edge function auto-deploys.)

## 3. Knowledge center — voice assistant

Refactor `src/components/VoiceAssistant.tsx`:

- **Source of truth:** replace the hand-maintained `ROUTE_TOPICS` array with a derivation from `allRoutes.ts` — one Topic per route, label = destination name, query = spoken sentence with distance/hours. Guarantees parity with the actual indexed routes.
- **Add missing service topics:** Night Taxi, Wedding Cars (currently in FAQ only — promote to SERVICE_TOPICS with the dedicated URL), Corporate Cab, Round Trip, One-Way Drop dedicated URLs.
- **Add policy/info topics:** Refund Policy, Cancellation Policy, Privacy, How to Reach Sitemap.
- **Frequent shuffle:** today `getSmartTopics` runs only when the panel `isOpen` flips. Change to also re-shuffle every time the user clicks "Next" / "Previous" on the topic carousel, and on a 30-second interval while the panel is open. Keep user-preferred topics pinned to the front (existing behavior) but reshuffle the priority + remaining pools each cycle.

## 4. Related cards — frequent shuffle

`src/components/routes/RelatedRoutes.tsx` currently picks the **5 nearest-distance** routes deterministically and the first 5 pickup areas. Change:

- Expand the candidate pool to nearest **12** routes by distance, then `Math.random()`-pick 5 per render. Same idea for pickup areas: random 5 of all `chennaiPickupAreas`.
- Wrap selection in `useMemo` keyed on `currentTo` + a `sessionStorage` "shuffle nonce" that rotates every 10 minutes, so the same visitor sees the same set within a session (prevents layout shift on re-renders) but a fresh set on a later visit / new tab.
- No SSR concern — these cards are client-rendered after hydration.

Apply the same shuffle pattern to `PopularRoutes.tsx` if it uses a static slice (will verify during implementation).

## Technical notes

- TN sitemap DB call uses `fetch(`${SUPABASE_URL}/rest/v1/tn_locations?is_active=eq.true&select=slug,district,taluk`, { headers: { apikey, Authorization } })` — runs in Node during `prebuild`, no extra deps.
- All XML continues to be written to `public/` so Lovable's static hosting serves it directly (per the Lovable hosting memory — no `.htaccess`/`_redirects` needed).
- Edge function `chatbot` redeploys automatically on push; no config change.
- No DB migration, no new secrets, no RLS change.

## Out of scope

- Switching sitemap delivery from static files to an edge function (would break the existing GSC verification).
- Adding new content pages (only indexing existing ones).
- Bot/visitor-counter changes (handled in previous turn).
