# 02 · Code Quality Report

## Method
`rg -c "TODO|FIXME|console.(log|debug)"` and `rg -c "\bas any\b|@ts-ignore"` across `src/`.

## Findings

### Q1 · `console.log` / debug residue (Medium)
Files with debug output that reaches production:
- `src/main.tsx` (4) — service-worker + prerender diagnostic logs.
- `src/hooks/useWebVitals.tsx` (3) — Web Vitals console print.
- `src/components/ReCaptcha.tsx` (9) — verbose lifecycle logs.
- `src/components/VoiceAssistant.tsx` (2), `booking/BookingForm.tsx` (7).

Aggregate: ~30+ `console.*` calls shipping to browsers. **Repair:** wrap in `if (import.meta.env.DEV)` or route through a `logger` util.

### Q2 · `as any` / `@ts-ignore` usage (High)
Highest offenders:
- `src/components/admin/SystemReportGenerator.tsx` — **22** casts to `any`.
- `src/pages/HotelComparison.tsx` — 7
- `src/pages/Reports.tsx` — 4
- `src/components/VoiceAssistant.tsx`, `Chatbot.tsx`, `FloatingButtons.tsx` — 3 each

Root cause = weak `tsconfig` strictness (see report 03).

### Q3 · God components (High)
See 01-A4. Any file > 800 LOC is a review-time hazard: `SystemReportGenerator`, `HotelComparison`, `BulkContentGenerator`, `ContentUniquenessScanner`, `ChennaiToPondicherryTaxi`, `Tariff`, `TNLocationPage`, `Contact` (910), `SEOValidator` (903).

### Q4 · Commented-out code / TODO (Low)
No pervasive TODO markers found by grep. Clean signal.

### Q5 · Memory leak / render-loop risk (Requires Manual Verification)
Hot components with interval/subscription code (`Chatbot`, `VoiceAssistant`, `HomepageQuickCallback`, `useVisitorCounter`) should be re-reviewed for missing effect cleanups. No confirmed leak identified statically.

## Severity Roll-up
Critical 0 · High 2 (Q2, Q3) · Medium 1 (Q1) · Low 1 (Q4)
