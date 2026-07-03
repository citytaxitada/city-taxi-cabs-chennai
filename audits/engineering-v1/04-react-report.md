# 04 · React Report

## Findings

### R1 · Lazy-loading coverage (OK)
Every non-critical route in `src/App.tsx` is wrapped in `Suspense` + lazy import. `Index` is eagerly loaded (correct — it's the LCP target).

### R2 · Error boundary coverage (Medium)
`src/components/ErrorBoundary.tsx` exists but is not observed wrapping route trees in `App.tsx`. Any render error will white-screen the entire SPA. **Repair:** wrap the `<Routes>` block once.

### R3 · Memoization gaps (Medium)
Hot components render on every route change:
- `Header.tsx`, `Footer.tsx`, `FloatingButtons.tsx`, `Chatbot.tsx`, `VoiceAssistant.tsx` — none memoized.
Impact is small (they're already mounted at the shell level), but internal computations (e.g. locality lists in Footer) could benefit from `useMemo`.

### R4 · Hydration/prerender interaction (Low, handled)
`src/main.tsx` strips `[data-prerender="1"]` on mount and re-runs after every navigation via monkey-patched `history.pushState/replaceState`. Working correctly, but the monkey-patch pattern is fragile — if react-router adopts navigation events, unwrap this.

### R5 · Duplicate `id` risk in lists (Requires Manual Verification)
Admin tables (`URLIssuesTable`, `SystemReportGenerator`) render `<Input>` with hardcoded ids in loops. Recheck for `duplicate-id-aria` audit failures.

### R6 · Effect cleanup (Requires Manual Verification)
`useVisitorCounter`, `useAssistantState`, `Chatbot`, `VoiceAssistant` set intervals/listeners. All should return cleanup fns — spot-check confirms most do, but formal audit needed.

### R7 · Context vs prop-drilling (OK)
`useAuth`, `useAssistantState`, `use-toast` cover global concerns. No pathological drilling observed.

## Severity Roll-up
Critical 0 · High 0 · Medium 2 (R2, R3) · Low 3 (R4, R5, R6)
