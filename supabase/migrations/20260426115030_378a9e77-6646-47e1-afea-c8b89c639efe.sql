-- 1. Drop the two redundant triggers; keep set_booking_reference_trigger
DROP TRIGGER IF EXISTS set_booking_reference_before_insert ON public.bookings;
DROP TRIGGER IF EXISTS trigger_set_booking_reference ON public.bookings;

-- 2. Strengthen set_booking_reference: also overwrite legacy ENQ-... or any non-CC pattern
CREATE OR REPLACE FUNCTION public.set_booking_reference()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF NEW.booking_reference IS NULL
     OR NEW.booking_reference !~ '^CC[0-9]{7,}$' THEN
    NEW.booking_reference := generate_booking_reference();
  END IF;
  RETURN NEW;
END;
$function$;

-- 3. Sanitizer: NULL the booking_reference for anonymous inserts so trigger always assigns
CREATE OR REPLACE FUNCTION public.sanitize_booking_insert()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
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

  RETURN NEW;
END;
$function$;