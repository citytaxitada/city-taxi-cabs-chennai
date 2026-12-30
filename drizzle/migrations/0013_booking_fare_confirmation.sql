ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS fare_confirmed_by uuid,
  ADD COLUMN IF NOT EXISTS fare_confirmed_at timestamptz;

COMMENT ON COLUMN public.bookings.fare_confirmed_at IS 'Set by trigger when an admin or manager saves the booking; the customer-submitted fare is unconfirmed until then.';

CREATE OR REPLACE FUNCTION public.track_booking_fare_confirmation()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  IF auth.uid() IS NOT NULL
     AND (public.has_role(auth.uid(), 'admin'::public.app_role)
       OR public.has_role(auth.uid(), 'manager'::public.app_role)) THEN
    NEW.fare_confirmed_by := auth.uid();
    NEW.fare_confirmed_at := now();
  ELSIF coalesce(auth.role(), '') IN ('anon', 'authenticated') THEN
    -- Customers and other signed-in users can never mark a fare as confirmed.
    IF NEW.total_fare IS DISTINCT FROM OLD.total_fare THEN
      NEW.fare_confirmed_by := NULL;
      NEW.fare_confirmed_at := NULL;
    ELSE
      NEW.fare_confirmed_by := OLD.fare_confirmed_by;
      NEW.fare_confirmed_at := OLD.fare_confirmed_at;
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.track_booking_fare_confirmation() FROM PUBLIC, anon, authenticated;

DROP TRIGGER IF EXISTS trg_booking_fare_confirmation ON public.bookings;
CREATE TRIGGER trg_booking_fare_confirmation
  BEFORE UPDATE ON public.bookings
  FOR EACH ROW EXECUTE FUNCTION public.track_booking_fare_confirmation();

CREATE OR REPLACE FUNCTION public.sanitize_booking_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  is_staff boolean := coalesce(auth.role(), '') = 'service_role'
    OR (auth.uid() IS NOT NULL AND (
         public.has_role(auth.uid(), 'admin'::public.app_role)
      OR public.has_role(auth.uid(), 'manager'::public.app_role)
      OR public.has_role(auth.uid(), 'operator'::public.app_role)));
BEGIN
  -- A fare typed into the public form is only a request: refuse impossible
  -- amounts here; the tariff check happens before payment, email and invoice.
  IF NOT is_staff AND (
       coalesce(NEW.total_fare, 0) < 0 OR coalesce(NEW.total_fare, 0) > 200000
    OR coalesce(NEW.base_fare, 0) < 0 OR coalesce(NEW.base_fare, 0) > 200000
    OR coalesce(NEW.night_surcharge, 0) < 0
    OR coalesce(NEW.extra_baggage_charge, 0) < 0
    OR coalesce(NEW.child_seat_charge, 0) < 0) THEN
    RAISE EXCEPTION 'Invalid fare' USING ERRCODE = '22023';
  END IF;

  IF auth.uid() IS NOT NULL THEN
    NEW.user_id := auth.uid();
  ELSE
    NEW.user_id := NULL;
    -- Force trigger to assign clean CC… reference for anonymous bookings/enquiries
    NEW.booking_reference := NULL;
  END IF;

  NEW.deleted_at := NULL;
  NEW.edited_at := NULL;
  NEW.edited_by := NULL;
  NEW.cancelled_by := NULL;
  NEW.cancellation_remarks := NULL;
  NEW.edit_remarks := NULL;
  NEW.edit_history := '[]'::jsonb;
  NEW.status := 'pending'::booking_status;
  NEW.invoice_sent := false;
  NEW.reminder_sent := false;
  NEW.email_sent_at := NULL;
  NEW.sms_sent_at := NULL;
  NEW.invoice_sent_at := NULL;
  NEW.payment_status := 'pending';
  NEW.fare_confirmed_by := NULL;
  NEW.fare_confirmed_at := NULL;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.log_booking_change()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  actor uuid := auth.uid();
  before_diff jsonb := '{}'::jsonb;
  after_diff jsonb := '{}'::jsonb;
  k text;
  old_j jsonb := to_jsonb(OLD);
  new_j jsonb := to_jsonb(NEW);
  desc_text text;
  act activity_type := 'booking_updated';
BEGIN
  FOR k IN SELECT jsonb_object_keys(new_j) LOOP
    IF k IN ('updated_at','edit_history','fare_confirmed_by','fare_confirmed_at') THEN CONTINUE; END IF;
    IF (old_j->k) IS DISTINCT FROM (new_j->k) THEN
      before_diff := before_diff || jsonb_build_object(k, old_j->k);
      after_diff  := after_diff  || jsonb_build_object(k, new_j->k);
    END IF;
  END LOOP;

  IF after_diff = '{}'::jsonb THEN
    RETURN NEW;
  END IF;

  IF (after_diff ? 'status') THEN
    IF NEW.status = 'cancelled' THEN
      act := 'booking_cancelled';
    ELSE
      act := 'booking_status_changed';
    END IF;
  END IF;

  desc_text := 'Booking ' || coalesce(NEW.booking_reference, NEW.id::text) ||
               ' updated (' || (SELECT count(*) FROM jsonb_object_keys(after_diff)) || ' field(s))';

  IF actor IS NOT NULL THEN
    INSERT INTO public.activity_logs (
      user_id, activity_type, entity_type, entity_id, entity_reference,
      description, old_data, new_data
    ) VALUES (
      actor, act, 'booking', NEW.id, NEW.booking_reference,
      desc_text, before_diff, after_diff
    );
  END IF;

  RETURN NEW;
END;
$function$;