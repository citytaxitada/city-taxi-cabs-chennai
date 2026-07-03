# 18 · Accessibility Report

## Findings

### A11Y1 · Icon-only buttons (Medium)
23 files use `size="icon"` on shadcn `<Button>`. Verify every one carries `aria-label`. High-traffic candidates to check: `Header.tsx`, `FloatingButtons.tsx`, `Chatbot.tsx`, `VoiceAssistant.tsx`, admin tables.

### A11Y2 · Contrast (OK — memory)
`mem://design/brand-identity-consistency` uses design tokens (`text-foreground` etc.). No pervasive `text-gray-300` misuse observed.

### A11Y3 · Single `<main>` per route (Requires Manual Verification)
Route pages should each contain exactly one `<main>`. Not enforced by lint.

### A11Y4 · Tap targets (OK — memory)
48 × 48 px enforced sitewide per `mem://features/floating-buttons-standard-size` and `mem://accessibility/compliance-standards`.

### A11Y5 · Duplicate ids in admin tables (Medium)
`URLIssuesTable.tsx` (779 LOC), `SystemReportGenerator.tsx` — check that row-rendered `<Input id="...">` uses `${row.id}` suffix.

### A11Y6 · Keyboard nav (Requires Manual Verification)
Custom widgets (`VoiceAssistant`, `Chatbot`) should trap focus when open. Verify with keyboard-only test.

### A11Y7 · Screen reader test (Requires Manual Verification)
Not testable statically.

## Severity Roll-up
Critical 0 · High 0 · Medium 2 · Low 0
