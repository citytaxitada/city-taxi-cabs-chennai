# 03 · TypeScript Report

## Configuration
`tsconfig.json` + `tsconfig.app.json` currently ship with:
- `strict: false`
- `noImplicitAny: false`
- `strictNullChecks: false`
- `noUnusedLocals: false`
- `noUnusedParameters: false`
- `allowJs: true`

**Verdict:** TypeScript is effectively opt-in. This is the largest single defect gate for the project.

## Findings

### T1 · Strict mode disabled (Critical)
Enabling `strict: true` will surface hundreds of null/undefined bugs. Repair path is phased: enable `strictNullChecks` first, fix incrementally, then flip `strict`. Not a one-turn change.

### T2 · `any` density (High)
See report 02-Q2. Concentrated in admin tooling and legacy pages.

### T3 · Duplicate interface names (Requires Manual Verification)
Multiple `RouteData`, `Locality`, `District` shapes exist across `src/data/*` and `src/pages/routes/*`. Consolidate into `src/types/` in a follow-up.

### T4 · `allowJs` on (Low)
No `.js` source files exist under `src/`. Recommend flipping to `false` to prevent regressions.

### T5 · Generated Supabase types (OK)
`src/integrations/supabase/types.ts` (1,246 LOC) is auto-generated — do not edit.

## Severity Roll-up
Critical 1 (T1) · High 1 (T2) · Medium 0 · Low 2 (T3, T4)
