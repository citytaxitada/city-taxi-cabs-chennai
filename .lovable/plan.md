
## What's actually burning credits — ground truth

I pulled the real workspace usage for the current billing period (993 credits total). The breakdown matters because most of the cost is NOT what the dashboard tile suggested:

```text
Build mode messages           672.50    ← me writing code for you
Plan mode messages            212.30    ← me planning (1 cr/message)
                              ───────
Lovable Agent (chat with me)  884.80   ≈ 89% of all spend

AI Gateway gemini-2.5-flash    65.31    ← the app
AI Gateway gemini-2.5-flash-lite 1.54   ← the app
AI Gateway gemini-3-flash      0.01    ← the app
                              ───────
App AI total                   66.86   ≈  7% of spend

Cloud compute (Postgres)       29.19
Cloud usage                    11.41
Cloud functions/egress/storage  1.36
                              ───────
Cloud total                    41.96   ≈  4% of spend
```

Your app itself only costs **~3.6 credits/day** (≈108/month). The other **~89% comes from messaging me** in plan + build mode. The "Jun 21 = 15.7 credits" tile you saw includes the cost of our conversations that day, not just visitor activity.

## How to make this near-free without breaking the app

### A. Reduce what YOU spend on Lovable Agent (biggest lever — 89%)

This is the only thing that moves the needle to "fully free." Concretely:

1. **Stop using plan mode for small asks** — each plan-mode message costs 1 credit even before I implement anything. Switch to build mode and just say "do X" for short tasks.
2. **Batch requests** — one message with 5 changes costs far less than 5 messages with 1 change each (fewer round-trips of re-reading files).
3. **Avoid "try to fix" loops** — when a fix doesn't land in 2 tries, paste the actual error/log rather than re-prompting blind.
4. **Skip cosmetic re-spins** — every "make it look nicer" is a full build pass. Be specific (`button color → #4285F4`) instead of open-ended.

I cannot enforce these in code — they're usage habits. But they're where the 884 credits went.

### B. Cut the app's AI cost from ~67 → ~0 credits/month

The 65 credits of `gemini-2.5-flash` on the gateway come from an admin tool falling back to the paid gateway when your free Google Gemini quota is exhausted. I will:

1. **`supabase/functions/generate-location-content/index.ts`** — remove the silent Lovable Gateway fallback. If the free `GEMINI_API_KEY` quota is hit, return `429 "Free Gemini quota exhausted — try again tomorrow"` instead of switching to paid credits.
2. **`supabase/functions/batch-generate-content/index.ts`** — same treatment.
3. Add an env flag `ALLOW_PAID_AI_FALLBACK` (default **false**). The paid path only runs if you explicitly flip it on.
4. **Chatbot** (`supabase/functions/chatbot/index.ts`) already uses your own `GEMINI_API_KEY` directly (not the gateway) — confirmed, no Lovable cost. I will additionally:
   - swap model `gemini-2.5-flash` → `gemini-2.5-flash-lite` (cheaper on your own Google quota too)
   - drop `maxOutputTokens` 512 → 256
   - add a soft per-IP cap (20 messages/IP/day) using a tiny `chatbot_rate_limit` table — over the cap, the bot falls back to "call/WhatsApp +91 84282 97982".

Result: app-side AI spend ≈ **0 credits/month** in normal use; chatbot still works for real visitors; admin AI generation still works until Google's free daily quota runs out, then stops cleanly.

### C. Cloud (~42 credits/month) — what's possible

Lovable Cloud Postgres bills mostly for **uptime**, not per-query. You cannot get this to 0 without disabling Cloud, which **deletes all bookings, admin data, and chatbot history** and breaks:
- the booking form
- admin dashboard
- visitor counter
- WhatsApp webhook
- contact form storage

I will NOT touch Cloud without your explicit "disable Cloud" instruction.

Small efficiency wins I will apply:
- `useVisitorCounter.tsx` — change `sessionStorage` guard to a daily `localStorage` key so returning visitors don't re-hit `track-visitor` each tab.
- Confirm `canonicalGuard.ts` throttle is intact (one POST per session max).

These trim Cloud function/egress, not the always-on compute charge.

### D. The "truly $0" option (only if you ask for it explicitly)

If you want **zero credits/day from the app**, the only path is:
- Disable Lovable Cloud (Connectors → Lovable Cloud → Disable).
- Replace the booking form with a `wa.me/918428297982` + `mailto:` flow (no backend).
- Remove chatbot, voice assistant, admin dashboard, visitor counter.
- Keep the static SEO site only.

**This is destructive and irreversible — all booking history and admin data is wiped.** I will only do this if you say "yes, disable Cloud and strip dynamic features."

## Expected outcome after Plan B + C

| Bucket | Now (per month) | After |
|---|---|---|
| Lovable Agent (you talking to me) | 884 | depends on your usage |
| App AI Gateway | 67 | ~0 |
| Cloud (Postgres + functions) | 42 | ~40 |
| **App-side total** | **~109/month (~3.6/day)** | **~40/month (~1.3/day)** |

The "Jun 21 = 15.7 credits" day will look more like **~1.5 credits/day** for app activity, plus whatever you spend chatting with me.

## Files I will change in build mode

- `supabase/functions/generate-location-content/index.ts` — remove gateway fallback, add `ALLOW_PAID_AI_FALLBACK` guard.
- `supabase/functions/batch-generate-content/index.ts` — same.
- `supabase/functions/chatbot/index.ts` — model → `gemini-2.5-flash-lite`, tokens 256, per-IP daily cap.
- New migration — `chatbot_rate_limit` table (date + ip + count) with RLS + grants per project rules.
- `src/hooks/useVisitorCounter.tsx` — daily-key localStorage guard.
- `audits/cost-reduction.md` — written record of what changed and why.

No visitor-facing UI changes. Booking form, chatbot, voice assistant, admin tools all keep working.

## I need you to confirm before I implement

1. **Apply Plan B + C** (disable paid AI fallback, swap chatbot model, add rate limit, trim visitor counter) — yes?
2. **Chatbot daily cap at 20 messages per IP** — OK, or different number?
3. **Leave Lovable Cloud enabled** (keeps booking/admin working, ~40 credits/month floor) — confirm yes.

Reply "yes, apply" and I'll switch to build mode and ship it. If you also want the destructive "disable Cloud" path, say so separately and I'll plan that as its own change.
