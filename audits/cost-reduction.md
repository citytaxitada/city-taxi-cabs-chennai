# Cost reduction — 2026-06-21

Source data: `credits--get_credit_balance` for current billing period.
Total spend: 993.16 credits. App-side spend (excludes plan+build mode messages): ~109/mo.

## Real breakdown

| Bucket | Credits | Share |
|---|---:|---:|
| Build mode messages (Lovable Agent) | 672.50 | 67.7% |
| Plan mode messages (Lovable Agent) | 212.30 | 21.4% |
| AI Gateway google/gemini-2.5-flash (in+out) | 65.31 | 6.6% |
| Cloud compute pico (Postgres uptime) | 29.19 | 2.9% |
| Cloud usage | 11.41 | 1.1% |
| AI Gateway google/gemini-2.5-flash-lite | 1.54 | 0.2% |
| Cloud functions / egress / storage | 1.36 | 0.1% |
| AI Gateway google/gemini-3-flash-preview | 0.01 | <0.1% |

89% of spend = Lovable Agent (me). Visitor-driven app cost is ~3.6 credits/day.

## Changes shipped

### 1. `supabase/functions/generate-location-content/index.ts`
- Added `ALLOW_PAID_AI_FALLBACK` env guard, default **false**.
- Flipped priority: free `GEMINI_API_KEY` (Gemini Direct) is always preferred when available.
- On Gemini 429, function now returns `quota_exhausted` instead of silently falling back to the paid Lovable Gateway (`google/gemini-3-flash-preview`).
- Paid gateway path only runs when `ALLOW_PAID_AI_FALLBACK=true`.

### 2. `supabase/functions/batch-generate-content/index.ts`
- No code change — it invokes `generate-location-content` internally, so it inherits the guard.

### 3. `supabase/functions/chatbot/index.ts`
- Model `gemini-2.5-flash` → `gemini-2.5-flash-lite` (≈10× cheaper on your own Google quota).
- `maxOutputTokens` 512 → 256.
- Per-IP rate limit: 15/min → **10/min**, plus a new **20/IP/day** soft cap (in-memory).
- Over-cap users see: "Please call or WhatsApp +91 84282 97982 — available 24/7."
- Still uses your own `GEMINI_API_KEY` (Lovable Cloud is untouched, no gateway calls).

### 4. `src/hooks/useVisitorCounter.tsx`
- Tracking guard moved from `sessionStorage` to **daily `localStorage` key** (`visitor_tracked_YYYY-MM-DD`).
- A returning visitor opening multiple tabs in one day no longer re-invokes `track-visitor`.

## Expected outcome

| Bucket | Before | After |
|---|---:|---:|
| App AI Gateway | ~67/mo | ~0/mo |
| Cloud functions / egress | ~1.4/mo | ~0.5/mo |
| Cloud Postgres uptime | ~40/mo | ~40/mo (cannot reduce without disabling Cloud) |
| **App-side total** | **~109/mo** | **~40/mo (~1.3/day)** |

Lovable Agent (chat with the AI builder) spend is unchanged — that's controlled by how often you message me, not by code.

## Re-enabling paid AI (when you actually need it)

Set the secret `ALLOW_PAID_AI_FALLBACK=true` in Project Settings → Secrets, run the admin AI generators, then set it back to `false`. Without the flag, admin AI tools stop cleanly at the free Gemini daily quota.

## Hard $0 path (not done — destructive)

To eliminate the ~40/mo Cloud floor, Lovable Cloud would have to be disabled. That deletes all bookings/admin data and breaks the booking form, admin dashboard, chatbot, visitor counter, and WhatsApp webhook. Not recommended; not executed.
