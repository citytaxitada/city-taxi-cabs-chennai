# Trip Planner — Google Maps loading fix (one file)

Only `src/components/planner/TripPlannerBuilder.tsx` changes. Nothing else.

## Changes
1. `useGoogleMaps()` becomes `useGoogleMaps(true)`, and `error` is read from the hook as well. The hook itself is not changed.
2. In `buildRoute()`, the `if (!loaded) { loadMaps(); setRouteError("Loading maps… press Build My Route again…"); return; }` block is replaced with a plain `if (!loaded) return;` guard.
3. The Build My Route button is also disabled while `!loaded`. Its label reads "Loading maps…" while loading, "Building route…" while routing, and "Build My Route" otherwise.
4. If the hook reports a load error, a short message appears under the button: "Maps could not load. Please refresh or request a quote on WhatsApp."
5. No stale loading error can remain, because the misleading message is no longer set. Real route errors are not changed.

The route algorithm, pricing, booking, WhatsApp, date/time and drop-off logic stay as they are.

## Validation (one pass)
- Targeted typecheck.
- An rg check that `useGoogleMaps(true)` is present and "press Build My Route again" is gone.
- A diff check that only this file changed.
- If anything fails, stop and report the error. No full test suite.

Final report: items A–F.
