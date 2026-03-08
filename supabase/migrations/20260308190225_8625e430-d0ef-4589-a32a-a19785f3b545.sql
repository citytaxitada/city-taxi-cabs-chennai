
CREATE OR REPLACE FUNCTION public.sanitize_booking_insert()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
BEGIN
  -- Enforce user_id from auth context to prevent impersonation
  IF auth.uid() IS NOT NULL THEN
    NEW.user_id := auth.uid();
  ELSE
    NEW.user_id := NULL;
  END IF;

  -- Force these fields to NULL/defaults on insert to prevent manipulation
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
