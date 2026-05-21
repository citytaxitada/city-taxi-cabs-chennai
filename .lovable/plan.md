## Root causes found

### 1. Tamil Nadu page shows "No locations found" (and this IS hurting indexing)

Network shows every `tn_locations` request from the public site is returning **HTTP 401**:

```
{"code":"42501","message":"permission denied for function has_role"}
```

Why: the table has two RLS policies. The public read policy is fine, but the admin policy `Admins can manage locations` is declared `FOR ALL` (covers SELECT too) and its `USING` expression calls `has_role(auth.uid(), 'admin')`. The `anon` role does not have `EXECUTE` on `public.has_role(uuid, app_role)`, so Postgres aborts the whole SELECT before the public policy is even reached. Result: 352 rows in the DB, 0 rendered, page looks empty.

This also explains why Google parks `/tamil-nadu`, `/tamil-nadu/madurai`, `/chennai/adyar`, etc. in "Crawled – not indexed" — Googlebot loads the SPA, JS fails to populate locations, prerendered HTML is the only thing present, and the page reads as a thin "No locations found" shell with no internal links.

The same 401 is hitting `/tamil-nadu/krishnagiri` (visible in the network log) and will affect every Locality/TN detail page that reads `tn_locations` on the client → likely the main reason Bucket C never recovered after the last content push.

### 2. "Get Instant Quote — 2 Fields" form is not connected to WhatsApp

`src/components/routes/QuickEnquiryForm.tsx` only inserts a row into `bookings`. It never calls `send-whatsapp-message` or `send-booking-notification`, so no WhatsApp ping fires for the operator or the customer. The other booking surfaces (`BookingForm.tsx`, `BookingDetailsDialog.tsx`) already invoke `send-booking-notification` — Quick Enquiry needs the same hook.

---

## Plan

### A. Restore public read on `tn_locations` (migration)

Pick the least-risky fix: scope the admin policy so it does not run on SELECT, and grant `EXECUTE` on `has_role` to `anon`/`authenticated` so any other table with the same pattern stops 401-ing.

```sql
-- 1. Replace the FOR ALL admin policy with one scoped to write commands
DROP POLICY "Admins can manage locations" ON public.tn_locations;

CREATE POLICY "Admins can insert locations" ON public.tn_locations
  FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update locations" ON public.tn_locations
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete locations" ON public.tn_locations
  FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- 2. Ensure anon can call has_role (safe — function is SECURITY DEFINER,
--    only returns boolean, no row leakage)
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role)
  TO anon, authenticated;
```

I'll also audit other tables for the same `FOR ALL … has_role(…)` pattern in the same migration if found.

### B. Connect Quick Enquiry form to WhatsApp

Edit `src/components/routes/QuickEnquiryForm.tsx`:

After the successful `bookings` insert, fire-and-await `supabase.functions.invoke('send-booking-notification', { body: { bookingId, type: 'quick_enquiry' } })` so the existing edge function sends:
- WhatsApp message to the operator number (+91 84282 97982) with name, phone, route
- Optional customer WhatsApp confirmation with booking reference

Failure of the notification call must not block the success toast (lead is already saved). Errors logged to console only.

If `send-booking-notification` doesn't already branch on `quick_enquiry`, I'll extend that edge function to format a shorter WhatsApp body for enquiries (no fare, no times) — will confirm by reading it before editing.

### C. Verify

1. Open `/tamil-nadu` in the preview — expect 352 locations rendered, no 401 in network.
2. Open `/tamil-nadu/madurai` and `/chennai/adyar` — expect content to hydrate.
3. Submit Quick Enquiry on a route page — expect operator WhatsApp message within seconds + booking row created.
4. In GSC, request re-indexing on `/tamil-nadu` and the 6 TN hubs after deploy — Google will now see a fully populated link hub instead of "No locations found".

## Files to touch

- New migration via `supabase--migration` (RLS fix on `tn_locations` + GRANT)
- `src/components/routes/QuickEnquiryForm.tsx` (WhatsApp invoke after insert)
- Possibly `supabase/functions/send-booking-notification/index.ts` (add `quick_enquiry` branch — read first, decide)

## Out of scope

- Bulk content generation for Bucket C (the RLS fix alone should unstick most of them; reassess after 7-day recrawl).
- Any change to `client.ts`, `types.ts`, `.env`, `supabase/config.toml`, or brand identity.
- Re-adding retired `/reliable-cab-booking-*` slugs.
