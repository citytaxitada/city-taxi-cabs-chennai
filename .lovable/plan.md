# Hardening Pass — Booking Reference, Route Safety & Automated Tests

Five focused fixes that remove the remaining workarounds in the Phase 9–14 rollout and add a real safety net so the route system can never silently break again.

---

## 1. Fix `set_booking_reference` so QuickEnquiryForm gets a real `CCYYMMDD…` reference

**Problem today**
- `QuickEnquiryForm` sends `booking_reference: "ENQ-" + Date.now()` as a workaround, because earlier the trigger only fired when the field was `NULL`.
- The DB also has **3 duplicate triggers** all calling `set_booking_reference` (`set_booking_reference_before_insert`, `trigger_set_booking_reference`, `set_booking_reference_trigger`) — wasted work and a risk during future migrations.
- The submit handler never reads back the generated reference, so the user/admin never sees a unified ID.

**Migration (SQL)**
- Drop the two redundant triggers, keep only `set_booking_reference_trigger`.
- Update `set_booking_reference()` so it overwrites any value matching the legacy `ENQ-…` pattern (or any non-`CC######` value) with a proper `generate_booking_reference()` result. Keeps the `IF NULL` path for normal bookings.
- Update `sanitize_booking_insert()` to NULL out `booking_reference` for anonymous inserts so the trigger always assigns a clean `CCYYMMDD…` ref. Authenticated admin inserts that pass a legitimate ref are still respected.

**Code change — `src/components/routes/QuickEnquiryForm.tsx`**
- Remove the `booking_reference: ENQ-…` workaround from the insert payload.
- Use `.insert([...]).select('booking_reference').single()` to read the trigger-generated reference.
- Show the reference in the success card: "Enquiry received ✓ — Ref **CC2604261**".

---

## 2. Add a build-time audit: `routeContentMap` vs `allRoutes`

**New file** `scripts/audit-route-content.mjs`
- Imports `allRoutes` and `routeContentMap`.
- Reports three lists:
  1. Routes in `allRoutes` with **no** content entry (excluding the 3 bespoke pages).
  2. Content keys with **no** matching `allRoutes` id (orphans).
  3. Content entries missing required fields (`highlights`, `faqs ≥ 3`, `routeDescription ≥ 200 chars`, `tollCharges`).
- Exit code `1` on any mismatch so it can later be wired into CI.
- Writes a human-readable Markdown report to `route-content-audit.md` at repo root.
- Add npm script `"audit:routes": "node scripts/audit-route-content.mjs"`.

After implementation we run it once and include the result in the response.

---

## 3. Safe fallback in `DynamicRoutePage` instead of `Navigate to="/routes"`

**Edit** `src/pages/routes/DynamicRoutePage.tsx`
- Replace both `<Navigate to="/routes" replace />` returns with an inline error component:
  - Renders `<Header />`, a centred card showing:
    - "Route not found"
    - The actual `routeId` that was looked up (e.g. `chennai-foo`)
    - Whether the miss was in `allRoutes`, `routeContentMap`, or both
    - A link back to `/routes`
  - Sets `<SEOHead noindex />` so Google doesn't index the error.
- Logs `console.warn("[DynamicRoutePage] Missing route", { routeId, inAllRoutes, inContentMap })` so the issue surfaces in the user's preview console immediately.

---

## 4. Automated meta-title / meta-description test for every route

**Setup Vitest** (project currently has none):
- Add deps: `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`.
- Create `vitest.config.ts`, `src/test/setup.ts`, add `"test": "vitest run"` script.

**New test** `src/pages/routes/__tests__/DynamicRoutePage.test.tsx`
- Iterates over every entry in `allRoutes` (excluding 3 bespoke).
- For each: renders `<DynamicRoutePage destOverride={dest} />` inside `MemoryRouter` + `HelmetProvider`.
- Asserts:
  - `document.title` matches `Chennai to ${route.to} Taxi ₹${sedanFare} | One Way 40% Off`.
  - The rendered H1 contains the destination city name.
  - `meta[name="description"]` contains `"Chennai to ${route.to} drop taxi from ₹"`.
- One test per route via `describe.each` so failures point at the exact destination.

**New test** `src/pages/routes/__tests__/RouteHydration.test.tsx`
- Renders `DynamicRoutePage` with `destOverride="vellore"` and asserts:
  - The route H1 (`Chennai to Vellore Taxi`) appears.
  - At least one FAQ question text from `routeContentMap['chennai-vellore'].faqs[0].question` is in the DOM.
  - `TrustStrip`, `QuickEnquiryForm`, `RelatedRoutes` markers render (e.g. "Get Instant Quote", "10K+ Happy", related-routes heading).
- A second case uses `destOverride="nonexistent-foo"` and asserts the fallback "Route not found" + the missing id text is rendered (verifies fix #3).

---

## Technical notes

- The Supabase migration is data-safe: only function bodies + trigger DROPs are touched, no row data is altered. RLS unchanged.
- `bookings.insert(...).select('booking_reference').single()` works for anonymous users because the existing `Anyone can create bookings` INSERT policy is permissive; SELECT after INSERT uses `RETURNING`, which bypasses SELECT RLS for the inserting role.
- Route tests render only the page component (mocked `supabase` client where needed) — no network calls. They will run in <5 s for 45 routes.
- The audit script is plain Node ESM, no Vite/TS build needed; it imports the `.ts` files via a tiny `tsx` invocation: `npx tsx scripts/audit-route-content.mjs` (we'll add `tsx` to devDeps; package is ~2 MB).

## Files to be created / edited

Created
- `supabase/migrations/<timestamp>_fix_booking_reference_and_dedupe_triggers.sql`
- `scripts/audit-route-content.mjs`
- `vitest.config.ts`
- `src/test/setup.ts`
- `src/pages/routes/__tests__/DynamicRoutePage.test.tsx`
- `src/pages/routes/__tests__/RouteHydration.test.tsx`

Edited
- `src/components/routes/QuickEnquiryForm.tsx` — drop workaround, read generated ref, show in confirmation
- `src/pages/routes/DynamicRoutePage.tsx` — replace redirect with inline error + noindex
- `package.json` — add devDeps + `test` and `audit:routes` scripts

## Out of scope
- Wiring the audit / vitest into a CI pipeline (Lovable does not run CI; the scripts are runnable on demand).
- Backfilling existing `ENQ-…` references in already-stored bookings (low value, the format is still unique).
