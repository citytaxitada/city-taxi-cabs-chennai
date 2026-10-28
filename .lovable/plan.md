# Fix two stale route title tests (test file only)

Only file changed: `src/pages/routes/__tests__/DynamicRoutePage.test.tsx`.

## Change
- Title: if `route.metaTitle` is defined, expect `document.title` to equal it exactly; otherwise keep the existing generic formula with progressive 60-char fallback.
- Description: if `route.metaDescription` is defined, expect the meta description to equal it exactly; otherwise keep the existing `Chennai to X cab ₹{fare}` contains-check.
- H1 check unchanged. No assertions skipped or loosened (bespoke cases become exact-match).

## Not touched
`allRoutes.ts`, `DynamicRoutePage.tsx`, fares, vehicle selection, routing, database. No publish/deploy.

## Verification
1. `bunx vitest run src/pages/routes/__tests__/DynamicRoutePage.test.tsx`
2. `bunx vitest run` — report exact pass/fail counts; any remaining failure reported with cause, not weakened.
