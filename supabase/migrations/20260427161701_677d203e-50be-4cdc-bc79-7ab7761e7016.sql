
-- ============================================================
-- 1. Re-attach missing triggers on public.bookings
-- ============================================================
DROP TRIGGER IF EXISTS sanitize_booking_insert_trigger ON public.bookings;
CREATE TRIGGER sanitize_booking_insert_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.sanitize_booking_insert();

DROP TRIGGER IF EXISTS set_booking_reference_trigger ON public.bookings;
CREATE TRIGGER set_booking_reference_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.set_booking_reference();

DROP TRIGGER IF EXISTS bookings_updated_at ON public.bookings;
CREATE TRIGGER bookings_updated_at
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================================
-- 2. Tighten public INSERT policy on bookings
-- ============================================================
DROP POLICY IF EXISTS "Anyone can create bookings" ON public.bookings;
CREATE POLICY "Anyone can create bookings"
  ON public.bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    driver_name IS NULL
    AND driver_phone IS NULL
    AND cab_number IS NULL
    AND edited_by IS NULL
    AND cancelled_by IS NULL
    AND deleted_at IS NULL
    AND edited_at IS NULL
    AND invoice_sent_at IS NULL
    AND email_sent_at IS NULL
    AND sms_sent_at IS NULL
    AND COALESCE(invoice_sent, false) = false
    AND COALESCE(reminder_sent, false) = false
    AND COALESCE(payment_status, 'pending') = 'pending'
    AND COALESCE(status::text, 'pending') = 'pending'
  );

-- ============================================================
-- 3. Split user_roles admin ALL policy into per-action policies
-- ============================================================
DROP POLICY IF EXISTS "Admins can manage all roles" ON public.user_roles;

CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can insert roles"
  ON public.user_roles FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can update roles"
  ON public.user_roles FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins can delete roles"
  ON public.user_roles FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::app_role));

-- ============================================================
-- 4. Revoke EXECUTE on internal SECURITY DEFINER functions
-- ============================================================
REVOKE EXECUTE ON FUNCTION public.update_updated_at() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.sanitize_booking_insert() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.set_booking_reference() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.generate_booking_reference() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.calculate_word_count(text) FROM anon, authenticated, PUBLIC;

-- has_role is needed by RLS evaluation but should not be callable by anon
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM anon, PUBLIC;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;
