CREATE OR REPLACE FUNCTION public.consume_booking_notification_token(_booking_id uuid, _token uuid)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  matched boolean := false;
BEGIN
  UPDATE public.bookings
     SET notification_token = NULL
   WHERE id = _booking_id
     AND notification_token IS NOT NULL
     AND notification_token = _token
     AND deleted_at IS NULL
     AND status IS DISTINCT FROM 'cancelled'::public.booking_status
  RETURNING true INTO matched;
  RETURN coalesce(matched, false);
END;
$function$;