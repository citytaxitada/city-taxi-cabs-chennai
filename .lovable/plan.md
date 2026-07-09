## Objective

Upgrade the Admin CRM booking module to full parity with the customer booking form, plus admin-only capabilities (driver fleet, audit log, alerts, quick actions, drawer UX). Delivered in **4 phases** with no regressions to the public site or performance budgets.

Non-goals: no redesign of public pages, no changes to fare engine or pricing logic beyond wiring existing calculators into the admin editor.

---

## Phase 1 — Editor Parity + Save Notifications + Alerts (Foundation)

### 1.1 Admin Booking Editor rebuild

Replace the current basic edit dialog with a new `AdminBookingEditor` component that reuses the same building blocks as the public form:

- **Service Type** selector (Airport / One Way / Round Trip / Local Rental / Luxury)
- **Dynamic pickup + drop lists** — reuse `LocationAutocomplete`, support add/remove/reorder, unlimited stops
- **Date + time picker** — Shadcn Calendar + time input, min = today
- **Passenger block** — adults, kids, 23kg bags, 15kg bags, special-luggage flags, wheelchair, pets
- **Vehicle selector** bound to `vehicles` table with auto fare recalculation using existing pricing engine
- **Driver block** — free-text name / phone / vehicle number / ETA (see 1.2)
- **Fare breakdown** — base, extra-stop, night, waiting, driver allowance, parking, toll, discount, coupon, manual adjustment, tax, total, paid, balance, refund (fields exposed as editable numeric inputs; total auto-computed with manual override)
- **Payment** — method, status, transaction id, notes; supports split payment as JSON on `payment_notes`
- **Status workflow** — extend `booking_status` enum (New, Pending, Confirmed, Assigned, DriverAccepted, DriverReached, PassengerOnboard, TripStarted, Completed, Cancelled, Refunded, NoShow)
- **Notes tabs** — internal / customer / driver (stored on booking as separate columns)

Layout: right-side slide-over `Sheet` on desktop, full-screen on mobile. Reused by both "Edit" and "New booking" actions.

### 1.2 Driver fleet (auto-save from free text)

- New table `driver_fleet` (name, phone, vehicle_number, notes, last_used_at, active)
- On save, if driver name+phone doesn't exist, upsert into fleet
- Combobox in editor: type-ahead against fleet, pick to auto-fill; free text still allowed

### 1.3 Save → Notification dialog

After save, open a dialog with checkboxes:

- Send Updated Booking Email (Resend, existing `send-booking-notification`)
- Send Updated Invoice (existing `send-invoice`)
- Send SMS (stub — wire only if secret present)
- Send WhatsApp (existing `send-whatsapp-message`)

Only fires the selected channels. Result surfaced via toasts.

### 1.4 Pending-booking alert cron

- New edge function `check-pending-bookings` — every 15 min via pg_cron
- Sends staged reminders to `booking@cabschennai.in` (Resend): immediate on create if still pending after 15 min, +2h, T-5h, T-1h before pickup
- Tracks sent stages in new columns `pending_alert_stages jsonb` on `bookings`
- Stops when status ∈ {Confirmed, Assigned, Cancelled, Completed}

### 1.5 Small UX/defaults

- Dashboard "Show Activity Cards" toggle default OFF, persisted in `localStorage`

---

## Phase 2 — Booking Detail Drawer + Audit Timeline

### 2.1 Booking detail slide-over

Click a row → right drawer with tabs: Customer · Trip · Driver · Vehicle · Fare · Payments · Notes · Timeline · Audit. All heavy sub-panes (map, timeline, audit) **lazy-loaded**.

### 2.2 Activity Timeline

Renders derived events from booking columns (created, edited, cancelled, email_sent_at, invoice_sent_at, sms_sent_at, payment status changes) plus `activity_logs` entries — one vertical timeline with actor + timestamp.

### 2.3 Audit log (extend `activity_logs`)

Migration adds columns: `booking_id uuid`, `before jsonb`, `after jsonb`, `ip inet`, `user_agent text`. RLS: admins can SELECT only — no UPDATE/DELETE for anyone (append-only). DB trigger on `bookings` UPDATE writes a row with `before`/`after` diff, IP + UA passed via edge function `log-booking-change` used by the editor.

### 2.4 Audit export

Admin button → CSV export of `activity_logs` filtered by booking or date range (client-side CSV via `PapaParse` already in bundle, or lightweight custom serializer). "Copy Google Sheets link" = downloads CSV + instructions toast.

### 2.5 Google Maps mini-map

Inside drawer: show pickup→drop polyline (existing `useGoogleMaps` lazy loader). Distance/duration via Routes API through the Google Maps connector gateway (edge function `compute-route` — avoids exposing key beyond current usage). Buttons: Open in Google Maps, Copy coordinates.

---

## Phase 3 — Table, Filters, Bulk Ops, Magnifier

### 3.1 Enhanced Bookings table

- Wrapped pickup/drop cells (max 3 lines, ellipsis), tooltip on hover
- Click 🔍 icon opens **Magnifier Modal** with full addresses + inline map + copy buttons
- Sticky header, resizable columns (persist widths in localStorage), column chooser
- Saved filter presets (localStorage), global search, status/vehicle/date-range/corporate/driver filters

### 3.2 Bulk operations

Row selection → toolbar: Assign Driver, Send Email, Send Invoice, Cancel, Export CSV, Archive (soft-delete), Delete (admin-only). All actions batched with progress toast.

### 3.3 Improved dashboard cards

Color-coded (New blue, Pending amber+pulse, Confirmed green, Active blue, Completed green, Cancelled red, Revenue purple), animated number counters (`react-countup` — already-small dep or hand-rolled).

---

## Phase 4 — Quick Actions, Payments, Polish

### 4.1 Quick Actions toolbar in drawer

Duplicate Booking · Print · Invoice · Resend Email · Resend WhatsApp · Copy Booking Link · Generate Payment Link (Razorpay/UPI deep link — stub if no secret).

### 4.2 Split payment

Additional payments captured in `booking_payments` table (booking_id, method, amount, txn_id, received_at). Sum shown vs. total; balance auto-updated.

### 4.3 UX polish

- Auto-grow textareas, large address inputs, rounded modern inputs
- Keyboard shortcuts: Ctrl/Cmd+S save · Esc close · Tab order
- Unsaved-changes prompt on close
- Full-screen editor on tablet/mobile (`Sheet` side="bottom" full height)

### 4.4 Performance guardrails

- All new admin routes lazy-loaded (`React.lazy`)
- Google Maps, timeline, audit, invoice preview loaded only on drawer open
- Verified via `bun run audit:perf-budget` after each phase — build must stay under existing budget in `mem://performance/budgets`
- No changes to public bundles (admin code path already `/admin/*` — confirm chunk split)

---

## Technical Details

**New/changed files (indicative)**

- `src/pages/Admin.tsx` — wire new editor + drawer, default toggle OFF
- `src/components/admin/BookingEditor/*` — modular sections (LocationsList, PassengerBlock, FareBreakdown, PaymentBlock, StatusStepper, NotesTabs, DriverCombobox)
- `src/components/admin/BookingDrawer/*` — Sheet + tab panes (lazy)
- `src/components/admin/BookingsTable.tsx` — enhanced version
- `src/components/admin/BulkActionsBar.tsx`
- `src/components/admin/DriverFleetManager.tsx`
- `src/hooks/useBookingEditor.ts` — form state, dirty tracking, fare recalc
- `src/lib/bookingAudit.ts` — diff + log helper
- `supabase/functions/check-pending-bookings/index.ts`
- `supabase/functions/log-booking-change/index.ts`
- `supabase/functions/compute-route/index.ts`

**Migrations (one per phase, each includes GRANTs)**

- P1: extend `booking_status` enum; add columns `pending_alert_stages jsonb`, `internal_notes`, `customer_notes`, `driver_notes`, `driver_eta`, `driver_vehicle_number`, `payment_transaction_id`, `payment_notes` on `bookings`; create `driver_fleet`; pg_cron schedule for `check-pending-bookings`
- P2: add `booking_id`, `before`, `after`, `ip`, `user_agent` to `activity_logs`; revoke UPDATE/DELETE from authenticated; add `bookings` update trigger
- P4: create `booking_payments`

**Dependencies (all existing)** — no new heavy libs. Reuse shadcn Sheet/Sheet, existing Google Maps hook, existing edge functions.

**Testing per phase**

- Phase gate = `bun run build` clean, `bun run audit:all` still 15/15, `bun run audit:perf-budget` green, manual smoke on `/admin` (edit → save → notification dialog → alert stage recorded).

**Rollout order**
Ship P1 → verify in prod for 24–48h → P2 → P3 → P4. Each phase is independently revertible.  
  
 AI Readiness (Future-Proof)

Design the data model so that future AI features can plug in without schema changes, such as:

- AI fare anomaly detection
- AI duplicate booking detection
- AI route optimization
- AI dispatch suggestions
- AI customer summaries
- AI-generated operational reports

Reserve extension points now rather than redesigning later.