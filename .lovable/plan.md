# Fix critical routing regression — 45/48 route pages currently 404

## Problem

`src/App.tsx` line 170:
```tsx
<Route path="/chennai-to-:dest-taxi" element={<DynamicRoutePage />} />
```

React Router v6 does not match partial-segment dynamic params. `:dest` must be a complete URL segment. Result: **every URL of the form `/chennai-to-{anything}-taxi` (except the 3 explicitly registered ones) returns 404 in the live app.**

Confirmed via browser smoke test — `/chennai-to-vellore-taxi` shows the 404 page in the running SPA.

This affects 45 of your 48 outstation route pages — currently invisible to users despite being in the sitemap.

## Fix

In `src/App.tsx`:

1. Add `import { allRoutes } from "@/data/allRoutes";` near the other imports.

2. Replace the broken catch-all (line 168–170) with explicit `<Route>` registrations generated from `allRoutes`, skipping the 3 bespoke destinations:

```tsx
{allRoutes
  .filter((r) => !["chennai-pondicherry", "chennai-tirupati", "chennai-bangalore"].includes(r.id))
  .map((r) => {
    const dest = r.id.replace(/^chennai-/, "");
    return (
      <Route
        key={r.id}
        path={`/chennai-to-${dest}-taxi`}
        element={<Suspense fallback={<PageLoader />}><DynamicRoutePage /></Suspense>}
      />
    );
  })}
```

This produces 45 explicit routes at runtime, each delegating to `DynamicRoutePage`, which already correctly looks up content by `chennai-${dest}`.

## Verification

After patching:
- `npx tsc --noEmit` clean
- Browser smoke test: navigate to `/chennai-to-vellore-taxi`, `/chennai-to-madurai-taxi`, `/chennai-to-mysore-taxi` — confirm full RoutePageTemplate renders (hero, trust strip, quick enquiry, related routes, mobile sticky CTA) with 0 console errors
- Re-run the 48-URL fetch script (still passes — it only proves the shell loads)
- Spot-check `/chennai-to-doesnotexist-taxi` correctly 301s to `/routes` (existing behaviour in DynamicRoutePage)

## Scope

One file changed. No DB, no new components, no new dependencies. ~15-line patch.