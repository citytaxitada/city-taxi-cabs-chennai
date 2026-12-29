# Plan to reduce credit usage

## Where the credits went (this project, 29 Nov – 28 Dec 2026)

| Area | Credits | Share |
| --- | --- | --- |
| Build mode requests (changes to the site) | 286.2 | 61% |
| Chat mode messages | 80.1 | 17% |
| Project monitoring (automatic checks) | 57.3 | 12% |
| Database running time (428 hours) | 33.2 | 7% |
| Plan mode messages | 10.0 | 2% |
| Backend functions (38,138 calls) | 0.4 | under 1% |
| Data transfer | 0.03 | under 1% |
| Total | 467.3 | |

Workspace balance now: 41.4 credits (39.2 top-up, 2.2 daily). Making changes is about 93% of the spend; running the live site is about 7%. The plan is ordered by that.

## Part 1 — Project monitoring (largest quick saving, no build needed)

57.3 credits in 30 days went to automatic checks. You change this yourself, at no credit cost:

1. Open Project settings → General → Project monitoring → Configure.
2. Set the schedule to weekly instead of daily.
3. Under Runs choose "If edited since last check" and raise "Minimum edits made".
4. "View history" on the same screen shows what each past check cost.

Trade-off: problems such as today's finding (fare pages showing a slightly higher round-trip price than the booking quote) are caught later. Turning it off fully is possible but not recommended while tariffs are changing.

## Part 2 — Cheaper change requests (largest ongoing saving)

The costliest requests in this chat were broad tariff changes: 19.1, 15.1 and 7.1 credits each. One price change currently has to be repeated in 15–30 places (website, PDF, chatbot, WhatsApp, emails, checkout, AI tools), then re-audited.

Working habits (free, start now):
1. Send all confirmed price changes for a round in one message. Corrections sent mid-run or the next day repeat the full check cycle.
2. Ask questions, "what is pending" and "is it aligned" in Chat mode. It has a free daily allowance (97% unused today) and typically costs a fraction of a credit.
3. Use Plan mode only when a plan is needed: each message costs 1 credit or more.
4. Ask for a check of the named page or fare, not a whole-site audit, unless a release is due.
5. Approve one release for a round of changes rather than verifying after every edit.

One-time engineering investment (costs credits once, lowers every later tariff change; each needs your yes):
1. One shared fare source for the website, chatbot, WhatsApp, emails and checkout limits, replacing the hand-kept copies.
2. One shared rule for "tolls/permit/parking included" used by the confirmation screen and the booking email.
3. One shared title/description formula for route pages and their search-engine version.
4. Fix the open monitoring finding in the same pass: destination fare pages still add the garage allowance on both legs (Vellore SUV shows ₹6,400 vs the correct ₹6,220).

The cost of this investment cannot be estimated reliably in advance; it will be done in small, separately approved steps so each can be stopped.

## Part 3 — Running the live site (33.6 credits in 30 days)

Almost all of it is database running time on the smallest size. The 20-credit free monthly Cloud allowance already covers part. Functions and data transfer are negligible, and no AI usage was recorded for this project in the window.

Candidates, to be measured before any change:
1. Visitor counter in the footer contacts the backend on every page of every visit, including automated crawlers. Proposal: count once per visitor per day and skip known crawlers; show the saved number otherwise. Trade-off: the counter is slightly less live.
2. Page address checker reports to the backend from visitors' browsers (934 saved reports). Proposal: report each problem address once, not on every visit, and clear old reports.
3. Admin dashboard keeps three live connections open while the admin page is open. Proposal: keep the new-booking alert, refresh the other lists on demand.

First step is measurement: read 7 days of backend function logs to see which calls keep the database awake. A saving is only real if billed database hours drop, so results will be compared after two weeks. No resizing, pausing or data deletion is proposed.

## Part 4 — Keep the planned rate card download tracking cheap

- One small saved record and one function call per download (0.00001 credits per call).
- Email alert only for downloads 1–20, then silent counting.
- No AI, no live connection, no scheduled job; location read from the request itself, no paid lookup service.
- Built in one pass with the privacy-policy line, one targeted test, no site-wide re-audit.

## Order of work

1. You: adjust Project monitoring (Part 1).
2. Me, in Chat mode: 7-day measurement for Part 3.
3. Build: fare-page garage allowance fix + download tracking, in one request.
4. Build, on separate approval: Part 3 changes supported by the measurement.
5. Build, on separate approval: shared fare source (Part 2 investment), one step at a time.

## Technical details

- Figures are requested credits from the project usage record; today's date is partial.
- Files involved: `src/hooks/useVisitorCounter.tsx`, `supabase/functions/track-visitor`, `src/lib/canonicalGuard.ts`, `supabase/functions/log-seo-mismatch`, `src/pages/Admin.tsx`, `BookingsTable.tsx`, `LeadsTable.tsx`, `ActivityHistoryCard.tsx`, `src/data/fareDestinations.ts` (line 62), `supabase/functions/_shared/canonicalRates.ts`, `_shared/fareFloor.ts`, `src/lib/pricing.ts`.
- Largest tables are small (4 MB and under), so storage is not a cost driver.
- No scheduled jobs were found in the project's migration files; schedules set elsewhere remain unverified.
