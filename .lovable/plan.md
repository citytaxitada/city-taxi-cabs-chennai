## Goal

Add Vitest coverage for two gaps in the dynamic route page tests:

1. The `RouteNotFound` fallback inside `DynamicRoutePage` — verify it renders the missing `routeId`, the failure reason, and emits a `noindex,follow` robots meta via `SEOHead`.
2. Extend the existing SEOHead snapshot tests to also lock the `og:image` and `twitter:image` tags (plus `twitter:card`) for the same sample of dynamic destinations.

No production code changes. Tests only.

## Changes

### 1. New file: `src/pages/routes/__tests__/RouteNotFound.test.tsx`

Renders `<DynamicRoutePage destOverride="nonexistent-zzz" />` inside `MemoryRouter` and asserts:

- Heading `Route not found` is in the document.
- The displayed `routeId` text contains `chennai-nonexistent-zzz`.
- The reason line shows `missing from both allRoutes and routeContentMap`.
- A "Browse all routes" link is present pointing to `/routes`.
- After `waitFor`, `meta[name="robots"]` is `noindex,follow`.
- A second case with `destOverride={undefined}` (passed by rendering with no override and an empty route param) confirms the `(none)` routeId branch — covered by mounting `<DynamicRoutePage />` under a `MemoryRouter` route that doesn't supply `:dest`.

Supabase client is mocked the same way as the existing tests.

### 2. Update `src/pages/routes/__tests__/SEOHead.snapshot.test.tsx`

Inside the existing `it.each(SAMPLE_DESTS)` block:

- Extend `MetaSnapshot` with `ogImage`, `twitterImage`, `twitterCard`.
- Capture them in `captureHead()` via `meta[property="og:image"]`, `meta[name="twitter:image"]`, `meta[name="twitter:card"]`.
- Add hard assertions:
  - `snap.ogImage === "https://cabschennai.in/og-image.jpg"`
  - `snap.twitterImage === snap.ogImage` (parity)
  - `snap.twitterCard === "summary_large_image"`
- Add the three fields to the `toMatchSnapshot()` payload (`ogImage`, `twitterImage`, `twitterCard`) so drift in social-card images is caught.
- Update `resetHead()` selector list — already covers `meta[property^="og:"]` and `meta[name^="twitter:"]`, no change needed.

Existing snapshot file (`__snapshots__/SEOHead.snapshot.test.tsx.snap`) will be regenerated on first run; expected diff is the addition of the three new keys per route. Acceptable since snapshots haven't shipped externally.

## Verification

Run `bun run test`. Expect:

- All previously passing tests still pass.
- 1 new test file (`RouteNotFound.test.tsx`) with 2 cases passing.
- Updated snapshot test: 5 routes × extended assertions; snapshots auto-update on first run, then stable.

## Out of scope

- No changes to `SEOHead.tsx`, `DynamicRoutePage.tsx`, or `RoutePageTemplate.tsx`.
- No new sample destinations.
- No changes to migrations or runtime behaviour.