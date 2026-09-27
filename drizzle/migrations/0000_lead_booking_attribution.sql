ALTER TABLE public.bookings ADD COLUMN IF NOT EXISTS attribution jsonb;

CREATE TABLE IF NOT EXISTS public.contact_enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  message text NOT NULL,
  attribution jsonb,
  email_status text NOT NULL DEFAULT 'pending',
  email_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.contact_enquiries TO authenticated;
GRANT ALL ON public.contact_enquiries TO service_role;
ALTER TABLE public.contact_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Staff can read contact enquiries" ON public.contact_enquiries
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(),'admin') OR public.has_role(auth.uid(),'manager') OR public.has_role(auth.uid(),'operator'));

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
  attr jsonb;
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

  attr := NULL;
  IF jsonb_typeof(payload->'attribution') = 'object' AND length((payload->'attribution')::text) <= 4000 THEN
    SELECT jsonb_object_agg(key, left(value #>> '{}', 500)) INTO attr
    FROM jsonb_each(payload->'attribution')
    WHERE key IN ('utm_source','utm_medium','utm_campaign','gclid','fbclid','landing_page','referrer_url','contact_method')
      AND jsonb_typeof(value) = 'string';
  END IF;

  new_token := gen_random_uuid();

  INSERT INTO public.bookings (
    booking_reference, service_type, vehicle_id,
    pickup_locations, dropoff_locations, pickup_date, pickup_time,
    customer_name, customer_phone, customer_email, customer_address,
    adults, kids, bags_23kg, bags_15kg, distance_km,
    base_fare, night_surcharge, extra_baggage_charge, child_seat_charge, total_fare,
    special_notes, user_id, payment_method, status, payment_status, notification_token, attribution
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
    new_token,
    attr
  )
  RETURNING public.bookings.id, public.bookings.booking_reference
  INTO new_id, new_ref;

  id := new_id;
  booking_reference := new_ref;
  notification_token := new_token;
  RETURN NEXT;
END;
$function$;