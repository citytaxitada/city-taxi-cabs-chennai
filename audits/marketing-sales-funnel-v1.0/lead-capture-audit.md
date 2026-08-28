# Lead Capture Audit

## Entry points

### 1. Hero booking panel → Quotation modal → Booking form
- **Path (OBSERVED):** `HeroBookingPanel.tsx` (service, pickup/drop, date/time, pax/bags) → `QuotationModal.tsx` (canonical `calculateFare` from `src/lib/pricing.ts`) → `BookingForm.tsx` → `supabase.rpc('create_public_booking')`.
- **Captured:** name, phone, email, address, pax, bags, route, date/time, distance, fare breakdown, notes.
- **Not captured:** source, UTM, referrer, device, landing page, campaign.
- **Abandonment:** nothing is persisted until final submit, so drop-off between quote and submit exists only as GA4 events (`funnel_quote_shown` → `funnel_booking_submitted`), which are lossy (see `tracking-audit.md`).

### 2. Quick callback strip (2 fields)
- **Path (OBSERVED):** `HomepageQuickCallback.tsx:34-98` → same `create_public_booking` RPC.
- **Synthetic data written:** `pickup_date` = tomorrow, `pickup_time` 09:00, fare `0`, email `callback+<digits>@cabschennai.in`, placeholder pickup/drop text when blank.
- **Impact:** 18 of 31 live rows are these placeholders. They inflate booking counts, drag average fare to zero and are only distinguishable by a string pattern on the email column (P1 data-quality).
- **Duplicate risk:** no de-dupe on phone. Repeated submits create repeated bookings (OBSERVED — no uniqueness check in code or DB).

### 3. Contact form (`/contact`)
- **Path (OBSERVED):** `Contact.tsx:108` → `supabase.functions.invoke('send-contact-email')`. Grep of that function shows **no database insert**.
- **Consequence:** if the email fails, is filtered or is missed, the enquiry is gone with no recoverable record. This is the clearest lead-loss vector in the system (P0).
- **Fields:** name, email, phone, message. No route/service context, no source.

### 4. Phone / WhatsApp
- Plain anchors. No record, no event, no context handoff (P0 — see `attribution-audit.md`).

### 5. Chatbot / Voice assistant
- Conversational surfaces exist (`Chatbot.tsx`, `VoiceAssistant.tsx`). No lead write to `bookings` was observed from either. A user who states an intent to the assistant produces no capture unless they then use the booking panel (P1).

## Field and validation assessment

| Aspect | Finding |
|---|---|
| Mandatory fields | Booking form requires name/phone/email — email is a real friction point for phone-first Indian users, which the callback strip correctly works around |
| Validation | Zod schema on callback (name ≥2, Indian mobile regex); booking form validated + reCAPTCHA v3 non-blocking |
| Error handling | Toast-based, with a phone-number fallback message on failure (good) |
| Success confirmation | Booking reference returned and shown; callback shows a confirmation card |
| Duplicate submission | Submit button disables during flight, but **no server-side de-dupe** — resubmission after a page reload creates a second row |
| Incomplete leads | Not retained — abandoned funnels leave no row at all |
| Mobile usability | Softened validation gates redirect to the callback strip instead of dead-ending (good, OBSERVED at `HeroBookingPanel.tsx:288-306`) |
| Guest read-back | No anon SELECT policy on `bookings` currently exists; the RPC returns the reference directly, so this does not block the flow (VERIFIED via `pg_policies`) |

## Can leads be lost?

**Yes, in three places (OBSERVED):**
1. Contact-form submissions — email-only, no record.
2. Phone/WhatsApp enquiries — no record at all.
3. Notification-email failure on an otherwise successful booking — the row exists, so this is recoverable, but 54 of 56 rows have `email_sent_at` set, i.e. 2 rows never had a recorded notification.
