# Credit-reduction verification and limits

- The approved plan's financial table is **requested credits**, not deductions or cash paid, for 29 November–28 December 2026. Its 93% includes automatic monitoring and chat, not only site changes. The workspace balance is a different scope/window.
- The generic 20-credit monthly Cloud allowance does **not** establish which allowance funded this project's recorded usage. No funded share or achieved saving was verified.
- The source read confirmed that the visitor counter already excludes bots and counts once per production visitor/day. Other page loads fetch the count. No change to it was justified by the available runtime sample.
- The requested 7-day log query returned 9 calls only: MCP 6, visitor counter 2, pending bookings 1. Coverage is too sparse to reconcile 38,138 recorded invocations or identify causes of active compute hours. Sustained CPU/connection/activity history and deployed schedules remain unverified.
- Table sizes are small in the inspected sample, but table sizes alone do not prove allocated storage cost is zero. No rows were deleted and no Cloud pause/resize was attempted.
- Monitoring is on. Available CLI/tools expose status but not cadence edits. The owner must set weekly/if-edited in Project settings → General → Project monitoring → Configure. No monitoring setting was changed.
- Shared fare, inclusion and title refactors remain separately approved investments. Runtime candidates likewise require measurement and approval; no achieved credit savings are claimed.

## Download tracking

One public production click request, validated and consent-gated; no AI, paid geolocation, recurring jobs or live subscription. Database writes and numbering are service-only; read access is admin-only. Concurrent requests serialize the first-twenty counter, and repeated event IDs do not trigger another email. No visitor identity or IP is stored. Network location headers are optional, unverified hints, not a guarantee of city/country. Missing hints remain unknown.

Counts measure download requests, not completed saves or unique people. Declined/unset analytics consent, GPC/DNT, blockers, preview and direct PDF links are excluded. The native PDF download is never delayed by telemetry. The first twenty tracked events qualify for email; failures are saved and shown in the private list. Existing business-inbox email settings are reused, not replaced. The admin-only test-email button does not consume a download slot.

Verification: 600 regression tests passed, 1 skipped; final 12 focused tests passed. Both PDF links downloaded 234,160 bytes, and Vellore SUV return ₹6,220 was verified in the browser. Real available account lacks admin access; access denial checked, report UI checked with mocked access, no test email sent and no live download record created. Production tracking remains dependent on publishing frontend changes. Actual email and end-to-end persistence are not verified.
