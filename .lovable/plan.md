# Lead & Booking Attribution P0/P1 Patch

Goal: make source → landing page → phone/WhatsApp/web enquiry → lead → quote → booking traceable, without rebuilding the CRM, changing booking flow, pricing, or GA4 deferred loading.

## 1. Attribution helper — `src/lib/attribution.ts` (new)
- First-touch capture on app start (called from `src/main.tsx`, no render cost): utm_source, utm_medium, utm_campaign, gclid, fbclid, referrer_url (external only), landing_page (path, no query).
- Stored once per session in sessionStorage; never overwritten by later pages. Safe when storage is blocked.
- `getAttribution()` and `getRouteContext()` (current path + route/locality slug) exported.

## 2–3. Phone and WhatsApp tracking (one global listener)
- A single delegated click listener on `document` (installed in `attribution.ts`) catches every `a[href^="tel:"]` and every `wa.me` / `api.whatsapp.com` link across 49 files (Header, Footer, FloatingButtons, MobileStickyCTA, route/locality CTAs).
- Fires `click_to_call` / `whatsapp_chat_initiated` with page_location and route_context.
- No link markup, destination or behaviour changes; covers future links automatically.

## 4. Early event queue — `src/lib/funnelTelemetry.ts`
- New generic `trackEvent(name, payload)`; `trackFunnel` routes through it.
- If `gtag` is not yet defined: buffer in memory (cap 50), flush in order once GA4 initialises (poll on idle + hook the existing loader via a `window.__ccFlushAnalytics` call added to the deferred loader in `index.html`). Loader timing untouched.

## 5. Quote tracking — `QuotationModal.tsx`
- Fire `funnel_quote_shown` once per real computed quote (fare > 0) with vehicle, quoted_amount, service_type, pickup, drop, page_location. No event for empty/failed quotes.

## 6. Contact form persistence
- No existing contact table in the schema, and `bookings` requires trip fields, so add a minimal `contact_enquiries` table (name, email, phone, message, attribution jsonb, email_status, created_at).
- `send-contact-email` inserts the row with service role BEFORE sending, then updates email_status to sent/failed. Lead survives email failure. Anonymous users cannot read it; admins can read via `has_role`.
- Small read-only "Contact enquiries" list in Admin.

## 7. Booking attribution
- Add nullable `bookings.attribution jsonb` (utm_source, utm_medium, utm_campaign, gclid, landing_page, referrer_url, contact_method).
- Update `create_public_booking` to store `payload->'attribution'` (only new column; all existing fields, triggers and pricing unchanged).
- BookingForm, HomepageQuickCallback, QuickEnquiryForm attach `getAttribution()` + contact_method (`web_booking` / `callback` / `quick_enquiry`).

## 8. Lead vs booking separation (Admin)
- `BookingsTable.tsx`: derived "Record type" badge + filter — Callback/Enquiry (base_fare = 0 or placeholder callback/enquiry email), Quotation (pending with fare), Confirmed, Completed.
- Dashboard booking counts exclude callback/enquiry rows. Status workflow untouched.

## 9. Standard conversion events
- `generate_lead` (with value/currency INR) fired only after the booking RPC returns a real booking id/reference; `booking_succeeded` kept. No `purchase` from clicks — only after Razorpay verification succeeds server-side response.

## 10–11. Safety and validation
- No changes to pricing files, pinned fares, Crysta/Hycross data, prerender or LCP code.
- New tests: `attribution.test.ts` (first-touch persistence, no overwrite, storage failure) and `funnelTelemetry.test.ts` (buffering, ordered flush, cap).
- Run `node scripts/audit-p0-truth-sync.mjs`, `bun run test`, `bun run build`; browser checks for call/WhatsApp/quote events, contact persistence, booking attribution stored, callbacks not counted.

## Technical details
- Migration: `ALTER TABLE bookings ADD COLUMN attribution jsonb`; `CREATE TABLE contact_enquiries` + GRANT (service_role all, authenticated select) + RLS admin-select policy; `CREATE OR REPLACE create_public_booking` adding the column.
- Report format per spec: files changed, new fields/events, CRM changes, test/build, remaining gaps (call outcomes, WhatsApp conversations, GBP calls, offline cash stay unmeasurable).
