# Security Hardening Plan

Fix 4 security findings flagged on the `bookings`, `user_roles`, and SECURITY DEFINER functions.

---

## Finding 1 (ERROR): `bookings` INSERT allows arbitrary sensitive fields

**Root cause:** The `sanitize_booking_insert()` function exists and correctly nulls out sensitive fields (driver, payment_status, edit_history, status, etc.), but the schema shows **no triggers are actually attached**. So the function never runs — anon users can submit any column value.

**Fix:** Recreate the BEFORE INSERT trigger and tighten the RLS WITH CHECK clause.

```sql
-- 1. Attach the sanitization trigger (it was missing)
DROP TRIGGER IF EXISTS sanitize_booking_insert_trigger ON public.bookings;
CREATE TRIGGER sanitize_booking_insert_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.sanitize_booking_insert();

-- 2. Attach booking reference trigger (also missing per schema)
DROP TRIGGER IF EXISTS set_booking_reference_trigger ON public.bookings;
CREATE TRIGGER set_booking_reference_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_booking_reference();

-- 3. Attach updated_at trigger
DROP TRIGGER IF EXISTS bookings_updated_at ON public.bookings;
CREATE TRIGGER bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- 4. Tighten the public INSERT RLS policy
DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;
CREATE POLICY "Anyone can create bookings"
  ON public.bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    -- Customer-controlled fields only; staff fields must be empty/default
    driver_name IS NULL
    AND driver_phone IS NULL
    AND cab_number IS NULL
    AND edited_by IS NULL
    AND cancelled_by IS NULL
    AND deleted_at IS NULL
    AND invoice_sent = false
    AND reminder_sent = false
    AND payment_status IN ('pending')
    AND status IN ('pending')
  );
```

The trigger acts as defense-in-depth: even if RLS is bypassed, sensitive fields are wiped server-side.

---

## Finding 2 (WARN): `user_roles` privilege escalation risk

**Fix:** Add explicit WITH CHECK and split the ALL policy so non-admins can never INSERT/UPDATE roles.

```sql
DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;

CREATE POLICY "Admins can select all roles"
  ON public.user_roles FOR SELECT TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert roles"
  ON public.user_roles FOR INSERT TO authenticated
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update roles"
  ON public.user_roles FOR UPDATE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete roles"
  ON public.user_roles FOR DELETE TO authenticated
  USING (has_role(auth.uid(), 'admin'::app_role));
```

The existing "Users can view their own roles" policy stays.

---

## Findings 3 & 4 (WARN): SECURITY DEFINER functions executable by anon/authenticated

Several SECURITY DEFINER functions are exposed to the PostgREST API. Lock down EXECUTE grants — only keep what the app actually calls from the client.

**Functions client/anon needs to call** (keep EXECUTE):
- `has_role(uuid, app_role)` — used by RLS policies; authenticated only
- `get_visitor_count()`, `get_daily_visitor_count()`, `increment_visitor_count()`, `increment_daily_visitor_count()` — called by `useVisitorCounter`

**Functions only triggers/internal use** (revoke EXECUTE from anon + authenticated):
- `update_updated_at()`, `update_updated_at_column()`
- `sanitize_booking_insert()`
- `set_booking_reference()`
- `generate_booking_reference()`
- `handle_new_user()`
- `calculate_word_count(text)`

```sql
REVOKE EXECUTE ON FUNCTION public.update_updated_at() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.sanitize_booking_insert() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.set_booking_reference() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.generate_booking_reference() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.calculate_word_count(text) FROM anon, authenticated;

-- Restrict has_role to authenticated only (not anon)
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM anon;
```

Triggers and internal SQL still run these functions because they execute as SECURITY DEFINER (table owner), independent of caller EXECUTE grants.

---

## Code impact

**No frontend code changes required.** The booking form (`BookingForm.tsx`, `QuickEnquiryForm.tsx`) already only submits customer fields — the new RLS WITH CHECK matches what they already send. The sanitization trigger silently nulls anything extra.

## Deliverables

- 1 Supabase migration covering all DDL above
- No `.tsx` / `.ts` edits needed
