-- Fix: Prevent manipulation of sensitive fields during INSERT on bookings
-- Use a trigger to ensure deleted_at, edited_at, edited_by, cancelled_by are NULL on insert

CREATE OR REPLACE FUNCTION public.sanitize_booking_insert()
RETURNS TRIGGER AS $$
BEGIN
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
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER sanitize_booking_insert_trigger
  BEFORE INSERT ON public.bookings
  FOR EACH ROW
  EXECUTE FUNCTION public.sanitize_booking_insert();