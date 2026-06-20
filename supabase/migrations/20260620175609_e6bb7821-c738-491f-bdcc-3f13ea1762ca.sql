
ALTER TABLE public.bookings
  ADD COLUMN IF NOT EXISTS notification_token uuid DEFAULT gen_random_uuid();

DROP FUNCTION IF EXISTS public.create_public_booking(jsonb);

CREATE OR REPLACE FUNCTION public.create_public_booking(payload jsonb)
 RETURNS TABLE(id uuid, booking_reference text, notification_token uuid)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  new_id uuid;
  new_ref text;
  new_token uuid;
BEGIN
  IF payload IS NULL THEN
    RAISE EXCEPTION 'Payload required' USING ERRCODE = '22023';
  END IF;
  IF coalesce(length(payload->>'customer_name'), 0) = 0
     OR length(payload->>'customer_name') > 200 THEN
    RAISE EXCEPTION 'Invalid customer_name' USING ERRCODE = '22023';
  END IF;
  IF coalesce(length(payload->>'customer_phone'), 0) = 0
     OR length(payload->>'customer_phone') > 32 THEN
    RAISE EXCEPTION 'Invalid customer_phone' USING ERRCODE = '22023';
  END IF;
  IF coalesce(length(payload->>'customer_email'), 0) = 0
     OR length(payload->>'customer_email') > 320 THEN
    RAISE EXCEPTION 'Invalid customer_email' USING ERRCODE = '22023';
  END IF;
  IF coalesce(length(payload->>'special_notes'), 0) > 2000 THEN
    RAISE EXCEPTION 'special_notes too long' USING ERRCODE = '22023';
  END IF;
  IF coalesce(length(payload->>'customer_address'), 0) > 1000 THEN
    RAISE EXCEPTION 'customer_address too long' USING ERRCODE = '22023';
  END IF;

  new_token := gen_random_uuid();

  INSERT INTO public.bookings (
    booking_reference, service_type, vehicle_id,
    pickup_locations, dropoff_locations, pickup_date, pickup_time,
    customer_name, customer_phone, customer_email, customer_address,
    adults, kids, bags_23kg, bags_15kg, distance_km,
    base_fare, night_surcharge, extra_baggage_charge, child_seat_charge, total_fare,
    special_notes, user_id, payment_method, status, payment_status, notification_token
  )
  VALUES (
    coalesce(payload->>'booking_reference',
             'CC' || to_char(now() AT TIME ZONE 'Asia/Kolkata', 'YYMMDD')
                  || lpad((floor(random() * 10000))::text, 4, '0')),
    (payload->>'service_type')::public.service_type,
    nullif(payload->>'vehicle_id','')::uuid,
    payload->'pickup_locations',
    payload->'dropoff_locations',
    (payload->>'pickup_date')::date,
    (payload->>'pickup_time')::time,
    payload->>'customer_name',
    payload->>'customer_phone',
    payload->>'customer_email',
    nullif(payload->>'customer_address',''),
    coalesce((payload->>'adults')::int, 1),
    coalesce((payload->>'kids')::int, 0),
    coalesce((payload->>'bags_23kg')::int, 0),
    coalesce((payload->>'bags_15kg')::int, 0),
    nullif(payload->>'distance_km','')::numeric,
    coalesce((payload->>'base_fare')::numeric, 0),
    coalesce((payload->>'night_surcharge')::numeric, 0),
    coalesce((payload->>'extra_baggage_charge')::numeric, 0),
    coalesce((payload->>'child_seat_charge')::numeric, 0),
    coalesce((payload->>'total_fare')::numeric, 0),
    nullif(payload->>'special_notes',''),
    nullif(payload->>'user_id','')::uuid,
    nullif(payload->>'payment_method',''),
    'pending'::public.booking_status,
    'pending',
    new_token
  )
  RETURNING public.bookings.id, public.bookings.booking_reference
  INTO new_id, new_ref;

  id := new_id;
  booking_reference := new_ref;
  notification_token := new_token;
  RETURN NEXT;
END;
$function$;

CREATE OR REPLACE FUNCTION public.consume_booking_notification_token(_booking_id uuid, _token uuid)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  matched boolean := false;
BEGIN
  UPDATE public.bookings
     SET notification_token = NULL
   WHERE id = _booking_id
     AND notification_token IS NOT NULL
     AND notification_token = _token
  RETURNING true INTO matched;

  RETURN coalesce(matched, false);
END;
$$;

REVOKE ALL ON FUNCTION public.consume_booking_notification_token(uuid, uuid) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.consume_booking_notification_token(uuid, uuid) TO service_role;
