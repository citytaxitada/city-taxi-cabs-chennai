# Booking Conversion — Root Cause Audit & Fix Plan

## What the data shows

| Month | Pending | Cancelled | Completed | Total |
|---|---|---|---|---|
| Jan 2026 | 0 | 0 | 1 | 1 |
| Feb 2026 | 1 | 0 | 5 | **6** |
| Mar 2026 | 6 | 1 | 1 | **8** |
| Apr 2026 | 1 | 1 | 0 | 2 |
| May 2026 | 0 | 1 | 0 | 1 |
| Jun 2026 | 1 | 0 | 0 | 1 |

So bookings did not "stop" — Feb–Mar averaged 6–8/mo and **collapsed** from Apr onward. That timing lines up with the migration to `create_public_booking` RPC + reCAPTCHA + notification-token hardening. Cross-checked against code: no insert breakage today, but the funnel has multiple silent dead-ends users can fall into.

## Root causes (ranked)

### 1. Homepage flow is 9 steps before submit — no shortcut
`Hero → HeroBookingPanel → QuotationModal → BookingForm` requires:
service pill → pickup (Google autocomplete) → drop (Google autocomplete) → date → time → Search → pick vehicle → name/phone/email/address → reCAPTCHA → submit → WhatsApp popup. The 2-field `QuickEnquiryForm` (name + phone) exists but **only on route pages**, not on the homepage where 80% of paid/SEO traffic lands.

### 2. Hard gates that silently kill the click
`HeroBookingPanel.handleSearch` blocks unless **all** of these are true:
- `pickupLocations[0].coordinates` present (requires user to *click* a Google Places suggestion — typing & blurring sets value but not coords)
- `dropoffLocations[...].coordinates` present (same)
- `distance > 0` (requires Google Directions API success in `RouteMap`)

If Google Maps script is slow/blocked/over-quota, or the user types "Velachery" and hits Search without picking a suggestion, they see a toast and bounce. No fallback path.

### 3. Email is mandatory in BookingForm
`bookingSchema` requires a valid email. Mobile users routinely abandon when forced to type an email for a cab booking.

### 4. WhatsApp `window.open` after submit
Triggered only if phone starts with `+`. On mobile Chrome/Safari it's often blocked or steals focus from the confirmation modal — feels broken.

### 5. Mobile LCP layout pushes the form below the fold
`BookingPanelSkeleton` reserves `min-h-[720px]` on mobile. H1 + nav pills + 720px skeleton = the booking card is well below the fold on a phone, before the panel even hydrates.

### 6. No funnel telemetry
We cannot see *where* users drop (service pill clicked? location typed but no coords? Search button error toast? Quotation opened but no vehicle selected? BookingForm opened but submit never fired?). Without this we are guessing.

### 7. reCAPTCHA on production blocks if Google script fails
On `cabschennai.in` there is no bypass — if grecaptcha is slow or AdBlock removes it, the "Loading security verification…" sits forever and the submit button stays disabled-feeling.

### 8. Many March bookings sit at `pending` forever
6 of 8 March bookings = pending. Suggests an ops gap (no admin follow-up → repeat customers don't return). Out of scope for code, but worth flagging.

---

## Fix plan (no destructive changes, opt-in shortcuts)

### Patch A — Homepage "Quick Call-Back" strip (biggest lever)
Add a 2-field `QuickEnquiryForm`-style card **above** the full `HeroBookingPanel` on the homepage:
- Fields: Name + Phone (+ optional From/To free-text).
- Uses the same `create_public_booking` RPC with `special_notes = "Homepage quick callback"`.
- Headline: "Call me back in 5 minutes — no email needed."
- Keeps full booking panel below for users who want instant quote.

### Patch B — Soften the homepage booking gates
In `HeroBookingPanel.handleSearch`:
- If pickup/drop text is entered but `coordinates` are missing, **fall back** to a "we'll confirm by call" flow that opens a slimmed `BookingForm` with `distance = 0` and `total_fare = 0` instead of toasting an error.
- Show inline hint under the input: *"Pick a suggestion from the dropdown for instant fare, or just type and we'll call you."*

### Patch C — Make email optional in `BookingForm`
- Loosen Zod schema: `email: z.union([z.literal(''), z.string().email()]).optional()`.
- If empty, send a synthetic `noemail+<phone>@cabschennai.in` to satisfy the RPC's non-empty check (or relax the RPC's email length check to allow empty — separate migration).
- Label changes to *"Email (optional)"*.

### Patch D — Remove blocking WhatsApp popup, replace with click-to-open button
- Don't auto-`window.open` WhatsApp inside `handleSubmit`.
- Show it as a prominent button on the `ConfirmationModal`: *"Send confirmation to my WhatsApp"*. User-initiated → never blocked.

### Patch E — Mobile LCP fix
- Reduce skeleton `min-h-[720px]` to `min-h-[520px]` on mobile (the actual hydrated panel is shorter than 720px until service type expands), so the booking card is visible on the first screen.
- Optionally collapse the "Quick Links" nav row on mobile.

### Patch F — reCAPTCHA resilience on production
- Add the same 5-second readiness timeout that already exists for `executeAsync` to the *initial load* path: if `grecaptcha` doesn't appear in 5s, flip to `canBypass = true` and log it server-side via `verify-recaptcha` (still scored, just never blocks the submit).
- Net effect: no user ever sees "Loading security verification…" stuck forever.

### Patch G — Funnel telemetry (lightweight, no new deps)
Add named events fired to the existing `track-visitor` edge function (or a new tiny `track-event` action):
- `booking_service_selected`
- `booking_locations_filled`
- `booking_search_clicked`
- `booking_search_blocked` (with reason: `no_coords` / `no_distance` / `no_datetime`)
- `quotation_opened`
- `vehicle_selected`
- `booking_form_opened`
- `booking_submitted_ok` / `booking_submitted_error`

Report surfaced in `Admin → Reports` as a simple daily funnel.

### Patch H — Admin nudge for stale pendings
Add a one-glance card in `Admin` showing pending bookings older than 6 h with a "Mark contacted / cancel / confirm" button. Stops the silent attrition of March-style pendings.

---

## Order I'd ship (lowest risk → highest impact)

1. **Patch A** (Quick Call-Back strip) — fastest win, isolated component.
2. **Patch C + D + E** (email optional, WhatsApp click-to-open, mobile LCP) — small edits to existing flow, immediate friction drop.
3. **Patch B** (soften gates) — touches `handleSearch`, validate carefully.
4. **Patch F** (reCAPTCHA timeout) — small, prod-only effect.
5. **Patch G** (telemetry) — so we can measure A–F.
6. **Patch H** (admin pending nudge) — ops hygiene.

## What I will NOT touch
- The `create_public_booking` RPC contract, RLS, notification token flow, or any security-fix code already shipped.
- SEO/sitemap/prerender pipeline.
- Pricing logic.
- Admin auth, roles, or activity logs.

## How we'll verify
- Manually run the homepage flow on mobile viewport with Playwright (screenshot each step).
- Confirm a quick-callback submission appears in `bookings` with `status=pending` and a `CC…` reference.
- Confirm Admin still receives the notification (token path unchanged).
- Watch funnel telemetry for 48 h after deploy to see where the next biggest drop sits.

Approve and I'll start with **Patch A** (homepage Quick Call-Back) and bundle **C + D + E** in the same batch.
