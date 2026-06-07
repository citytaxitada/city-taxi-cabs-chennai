
-- ============================================================================
-- 1) BOOKINGS — replace the 30-second anonymous SELECT window with a tight
--    SECURITY DEFINER RPC that returns only the just-inserted row's id and
--    reference. Eliminates the PII leak flagged by the security scanner
--    (bookings_guest_read_window).
-- ============================================================================

-- Drop the over-permissive window policy.
DROP POLICY IF EXISTS "Guests can read their just-created booking" ON public.bookings;

-- RPC: validates the payload against the same constraints as the existing
-- "Anyone can create bookings" INSERT policy, inserts the row, returns
-- ONLY id + booking_reference. SECURITY DEFINER so it bypasses RLS for the
-- SELECT-after-insert but never exposes other rows.
CREATE OR REPLACE FUNCTION public.create_public_booking(payload jsonb)
RETURNS TABLE (id uuid, booking_reference text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_id uuid;
  new_ref text;
BEGIN
  -- Defensive payload validation. Mirrors the INSERT WITH CHECK on bookings
  -- so a malicious caller can't bypass column-level constraints via the RPC.
  IF payload IS NULL THEN
    RAISE EXCEPTION 'Payload required' USING ERRCODE = '22023';
  END IF;

  -- Required customer fields with sane length caps to prevent abuse.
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

  -- Force-strip any privileged / admin-only fields the client must NOT set.
  -- Mirrors the WITH CHECK on the "Anyone can create bookings" policy.
  INSERT INTO public.bookings (
    booking_reference,
    service_type,
    vehicle_id,
    pickup_locations,
    dropoff_locations,
    pickup_date,
    pickup_time,
    customer_name,
    customer_phone,
    customer_email,
    customer_address,
    adults,
    kids,
    bags_23kg,
    bags_15kg,
    distance_km,
    base_fare,
    night_surcharge,
    extra_baggage_charge,
    child_seat_charge,
    total_fare,
    special_notes,
    user_id,
    payment_method,
    status,
    payment_status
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
    'pending'
  )
  RETURNING public.bookings.id, public.bookings.booking_reference
  INTO new_id, new_ref;

  id := new_id;
  booking_reference := new_ref;
  RETURN NEXT;
END;
$$;

REVOKE ALL ON FUNCTION public.create_public_booking(jsonb) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.create_public_booking(jsonb) TO anon, authenticated;

-- ============================================================================
-- 2) SEO_CANONICAL_MISMATCHES — bound the anon INSERT (length + rate limit).
--    Addresses seo_canonical_mismatches_public_insert.
-- ============================================================================

-- Length caps via CHECK constraints (NOT VALID first to skip historical rows).
ALTER TABLE public.seo_canonical_mismatches
  ADD CONSTRAINT seo_canonical_mismatches_url_len
  CHECK (length(url) > 0 AND length(url) <= 2048) NOT VALID;

ALTER TABLE public.seo_canonical_mismatches
  ADD CONSTRAINT seo_canonical_mismatches_expected_len
  CHECK (expected_canonical IS NULL OR length(expected_canonical) <= 2048) NOT VALID;

ALTER TABLE public.seo_canonical_mismatches
  ADD CONSTRAINT seo_canonical_mismatches_actual_len
  CHECK (actual_canonical IS NULL OR length(actual_canonical) <= 2048) NOT VALID;

ALTER TABLE public.seo_canonical_mismatches
  ADD CONSTRAINT seo_canonical_mismatches_initial_len
  CHECK (initial_canonical IS NULL OR length(initial_canonical) <= 2048) NOT VALID;

ALTER TABLE public.seo_canonical_mismatches
  ADD CONSTRAINT seo_canonical_mismatches_ua_len
  CHECK (user_agent IS NULL OR length(user_agent) <= 1024) NOT VALID;

-- Simple per-URL rate limit: reject duplicate reports for the same URL within 60s.
CREATE OR REPLACE FUNCTION public.seo_canonical_mismatch_rate_limit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF EXISTS (
    SELECT 1
    FROM public.seo_canonical_mismatches
    WHERE url = NEW.url
      AND occurred_at > now() - interval '60 seconds'
  ) THEN
    RAISE EXCEPTION 'rate_limited: duplicate mismatch report for url within 60s'
      USING ERRCODE = 'P0001';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_seo_canonical_mismatch_rate_limit
  ON public.seo_canonical_mismatches;

CREATE TRIGGER trg_seo_canonical_mismatch_rate_limit
  BEFORE INSERT ON public.seo_canonical_mismatches
  FOR EACH ROW EXECUTE FUNCTION public.seo_canonical_mismatch_rate_limit();
