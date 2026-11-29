-- STAGED ONLY. Do not apply to the shared backend without separate deployment approval.
-- No existing rows are updated, and no policies, grants or booking fields are widened.
BEGIN;
CREATE OR REPLACE FUNCTION public.normalize_contact_phone(value text)
RETURNS text LANGUAGE plpgsql IMMUTABLE SET search_path = public AS $$
DECLARE phone text := btrim(coalesce(value, ''));
BEGIN
  IF phone !~ '^[+0-9[:space:]()-]+$' THEN RETURN ''; END IF;
  phone := regexp_replace(phone, '[[:space:]()-]', '', 'g');
  IF phone ~ '^[6-9][0-9]{9}$' THEN phone := '+91' || phone;
  ELSIF phone ~ '^91[6-9][0-9]{9}$' THEN phone := '+' || phone; END IF;
  IF phone !~ '^\+[1-9][0-9]{6,14}$' THEN RETURN ''; END IF;
  RETURN phone;
END;
$$;
REVOKE ALL ON FUNCTION public.normalize_contact_phone(text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.normalize_contact_phone(text) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.normalize_booking_phone()
RETURNS trigger LANGUAGE plpgsql SET search_path = public AS $$
BEGIN
  NEW.customer_phone := public.normalize_contact_phone(NEW.customer_phone);
  IF NEW.customer_phone = '' THEN RAISE EXCEPTION 'Invalid customer_phone' USING ERRCODE='22023'; END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.normalize_booking_phone() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.normalize_booking_phone() TO anon, authenticated, service_role;
DROP TRIGGER IF EXISTS normalize_booking_phone_trigger ON public.bookings;
CREATE TRIGGER normalize_booking_phone_trigger
BEFORE INSERT OR UPDATE OF customer_phone ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.normalize_booking_phone();
ALTER TABLE public.bookings DROP CONSTRAINT IF EXISTS bookings_customer_phone_format;
ALTER TABLE public.bookings ADD CONSTRAINT bookings_customer_phone_format
CHECK (customer_phone ~ '^\+[1-9][0-9]{6,14}$') NOT VALID;

-- Retain the deployed lead RPC body, ownership, rate limits, duplicate guard and alerts.
-- Abort rather than overwrite a changed RPC with an old copy.
DO $migration$
DECLARE
  body text := pg_get_functiondef('public.create_public_lead(jsonb)'::regprocedure);
  old_init text := 'v_phone text := regexp_replace(coalesce(payload->>''phone'',''''), ''[^0-9+]'', '''', ''g'');';
  old_check text := 'IF length(regexp_replace(v_phone,''[^0-9]'','''',''g'')) < 10 OR length(v_phone) > 16 THEN';
  old_duplicate text := 'WHERE l.phone = v_phone';
BEGIN
  IF position(old_init IN body) = 0 OR position(old_check IN body) = 0 OR position(old_duplicate IN body) = 0 THEN
    RAISE EXCEPTION 'Lead RPC changed; re-review phone-only migration before applying';
  END IF;
  body := replace(body, old_init, 'v_phone text := public.normalize_contact_phone(payload->>''phone'');');
  body := replace(body, old_check, 'IF v_phone = '''' THEN');
  -- Compare legacy display formats without rewriting historical records.
  body := replace(body, old_duplicate, 'WHERE public.normalize_contact_phone(l.phone) = v_phone');
  EXECUTE body;
END;
$migration$;
COMMIT;